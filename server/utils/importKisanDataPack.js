/**
 * Secure, idempotent CLI importer for Kisan Corner JSON packs.
 * Authenticates via POST /api/auth/login (standard admin JWT auth; no service-role keys exposed)
 * and imports mapped records through POST /api/kisan/import, respecting metadata.sections_to_import.
 */
require('dotenv').config({ path: require('path').join(__dirname, '..', '..', '.env') });
const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');
const { mapDataPack } = require('./kisanDataPackMapper');

const DEFAULT_PACK_PATH = path.join(__dirname, '..', 'data', 'kisan_corner_data_pack.json');

function waitForHealth(baseUrl, retries = 30, delay = 400) {
    return new Promise((resolve, reject) => {
        const attempt = () => {
            http.get(`${baseUrl}/api/health`, (res) => {
                res.resume();
                if (res.statusCode === 200) return resolve();
                retry();
            }).on('error', retry);
        };
        const retry = () => {
            if (retries-- <= 0) return reject(new Error('Server health check timed out'));
            setTimeout(attempt, delay);
        };
        attempt();
    });
}

async function isServerRunning(baseUrl) {
    try {
        const r = await fetch(`${baseUrl}/api/health`, { signal: AbortSignal.timeout(1500) });
        return r.ok;
    } catch (_) {
        return false;
    }
}

async function runImport(options = {}) {
    const port = options.port || process.env.PORT || 5000;
    const baseUrl = options.baseUrl || `http://localhost:${port}`;
    const packPath = options.packPath || DEFAULT_PACK_PATH;

    if (!fs.existsSync(packPath)) {
        throw new Error(`Data pack not found: ${packPath}`);
    }

    const rawPack = JSON.parse(fs.readFileSync(packPath, 'utf8'));
    const { sections, allowedSections } = mapDataPack(rawPack);

    let spawnedServer = null;
    if (!(await isServerRunning(baseUrl))) {
        spawnedServer = spawn('node', [path.join(__dirname, '..', 'server.js')], {
            cwd: path.join(__dirname, '..', '..'),
            env: { ...process.env, PORT: String(port) },
            stdio: 'ignore'
        });
        await waitForHealth(baseUrl);
    }

    try {
        const adminEmail = process.env.ADMIN_EMAIL || 'admin@villagehub.in';
        const adminPassword = process.env.ADMIN_PASSWORD;
        if (!adminPassword) {
            throw new Error('ADMIN_PASSWORD is not configured in environment');
        }

        const loginResp = await fetch(`${baseUrl}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: adminEmail, password: adminPassword })
        });
        const loginJson = await loginResp.json();
        const token = loginJson && loginJson.data && loginJson.data.token;
        if (!loginResp.ok || !token) {
            throw new Error(`Admin login failed (${loginResp.status}): ${loginJson.message || 'Unknown error'}`);
        }

        const importPlan = [
            { label: 'cropCalendar', dbSection: 'crop_calendar', mapped: sections.crop_calendar },
            { label: 'mandiPrices', dbSection: 'mandi_prices', mapped: sections.mandi_prices },
            { label: 'weatherAdvisories', dbSection: 'weather_advisories', mapped: sections.weather_advisories },
            { label: 'productionStats', dbSection: 'crop_production_stats', mapped: sections.production_stats_general },
            { label: 'stateProductionOnly2025_26SecondAdvanceEstimates', dbSection: 'crop_production_stats', mapped: sections.production_stats_state_2025_26 }
        ];

        const report = {};
        for (const item of importPlan) {
            if (item.mapped.skippedSection) {
                report[item.label] = {
                    sourceCount: 0,
                    imported: 0,
                    skippedDuplicates: 0,
                    skippedSection: true,
                    rejected: []
                };
                continue;
            }

            const resp = await fetch(`${baseUrl}/api/kisan/import`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    section: item.dbSection,
                    records: item.mapped.records
                })
            });
            const body = await resp.json();
            if (!resp.ok || !body.success) {
                throw new Error(`Import failed for ${item.label}: ${body.message || resp.status}`);
            }

            report[item.label] = {
                sourceCount: item.mapped.records.length + item.mapped.rejected.length,
                imported: body.imported,
                skippedDuplicates: body.skipped,
                skippedSection: false,
                rejected: [...item.mapped.rejected, ...(body.rejected || [])]
            };
        }

        // Read back persisted counts via public GET routes
        const verifyEndpoints = {
            crop_calendar: '/api/kisan/crop-calendar',
            mandi_prices: '/api/kisan/mandi-prices',
            weather_advisories: '/api/kisan/weather',
            crop_production_stats: '/api/kisan/production-stats'
        };
        const persisted = {};
        for (const [key, endpoint] of Object.entries(verifyEndpoints)) {
            const r = await fetch(`${baseUrl}${endpoint}`);
            const j = await r.json();
            persisted[key] = {
                count: Array.isArray(j.data) ? j.data.length : 0,
                records: j.data || []
            };
        }

        return { packPath, allowedSections, report, persisted };
    } finally {
        if (spawnedServer) {
            spawnedServer.kill('SIGTERM');
        }
    }
}

function parseCliArgs(argv) {
    const out = {};
    for (let i = 0; i < argv.length; i++) {
        if ((argv[i] === '--file' || argv[i] === '-f') && argv[i + 1]) {
            out.packPath = path.resolve(argv[++i]);
        } else if (!argv[i].startsWith('-') && !out.packPath) {
            out.packPath = path.resolve(argv[i]);
        }
    }
    return out;
}

if (require.main === module) {
    const cliOpts = parseCliArgs(process.argv.slice(2));
    runImport(cliOpts)
        .then(({ packPath, allowedSections, report, persisted }) => {
            console.log(`\n=== Kisan Corner Import Report (${path.basename(packPath)}) ===`);
            if (allowedSections) {
                console.log('sections_to_import:', allowedSections.join(', '));
            }
            for (const [section, stats] of Object.entries(report)) {
                if (stats.skippedSection) {
                    console.log(`- ${section}: SKIPPED (excluded by metadata.sections_to_import)`);
                    continue;
                }
                console.log(
                    `- ${section}: source=${stats.sourceCount}, imported=${stats.imported}, skippedDuplicates=${stats.skippedDuplicates}, rejected=${stats.rejected.length}`
                );
                if (stats.rejected.length > 0) {
                    console.log('  Rejected details:', JSON.stringify(stats.rejected));
                }
            }
            console.log('\n=== Persisted Record Counts (Read Back from API) ===');
            for (const [table, info] of Object.entries(persisted)) {
                console.log(`- ${table}: ${info.count}`);
            }
            process.exit(0);
        })
        .catch((err) => {
            console.error('Import failed:', err.message);
            process.exit(1);
        });
}

module.exports = { runImport };
