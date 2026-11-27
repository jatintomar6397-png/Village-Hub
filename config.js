/**
 * Village Hub - Frontend Environment Configuration
 * 
 * When deploying on Vercel:
 * Set window.API_BASE_URL to your deployed Render Web Service URL:
 * e.g., window.API_BASE_URL = 'https://village-hub-api.onrender.com';
 * 
 * When running locally (or same-origin):
 * Leave window.API_BASE_URL as '' (empty string), and requests will default
 * to window.location.origin.
 */
// Local development serves frontend & backend from the same origin (localhost / LAN IP).
// Hosted deployments (e.g. Vercel) target the Render backend service unless overridden.
(function() {
    if (window.API_BASE_URL) return;
    var host = (window.location && window.location.hostname) || '';
    var isLocal = !host || host === 'localhost' || host === '127.0.0.1' || host === '0.0.0.0' ||
        /^192\.168\./.test(host) || /^10\./.test(host) || /^172\.(1[6-9]|2\d|3[01])\./.test(host);
    window.API_BASE_URL = isLocal ? '' : 'https://villahe-hub-api.onrender.com';
})();

