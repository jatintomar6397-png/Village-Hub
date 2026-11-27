require('dotenv').config({ path: require('path').join(__dirname, '..', '..', '.env') });
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = (process.env.SUPABASE_URL || '').trim();
const supabaseServiceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY || '').trim();
const supabaseAnonKey = (process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_PUBLISHABLE_KEY || '').trim();

let supabaseAdmin = null;
let supabaseClient = null;

const isConfigured = Boolean(supabaseUrl && (supabaseServiceKey || supabaseAnonKey));

if (isConfigured) {
  try {
    if (supabaseServiceKey) {
      supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      });
    }

    if (supabaseAnonKey) {
      supabaseClient = createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      });
    } else if (supabaseAdmin) {
      supabaseClient = supabaseAdmin;
    }
  } catch (err) {
    console.error('Failed to initialize Supabase client:', err.message);
  }
}

let isAdminOnline = false;
let isAnonOnline = false;

const isAvailable = () => Boolean(isConfigured && (isAdminOnline || isAnonOnline) && (supabaseAdmin || supabaseClient));
const isAdminAvailable = () => Boolean(isConfigured && isAdminOnline && supabaseAdmin);
const getReadClient = () => {
  if (!isConfigured) return null;
  if (isAdminOnline && supabaseAdmin) return supabaseAdmin;
  if (isAnonOnline && supabaseClient) return supabaseClient;
  return null;
};

const isFallbackError = (err) => {
  if (!err) return false;
  const code = String(err.code || '');
  const msg = String(err.message || '');
  return (
    code === 'PGRST205' ||
    code === '42501' ||
    /schema cache|unregistered api key|invalid api key|permission denied|jwt|fetch failed/i.test(msg)
  );
};

const testConnection = async () => {
  if (!supabaseAdmin && !supabaseClient) {
    isAdminOnline = false;
    isAnonOnline = false;
    return { connected: false, adminConnected: false, anonConnected: false, message: 'Supabase credentials not configured' };
  }

  let adminErr = null;
  let anonErr = null;

  if (supabaseAdmin) {
    try {
      const { error } = await supabaseAdmin.from('villages').select('id').limit(1);
      isAdminOnline = !error;
      adminErr = error || null;
      if (adminErr) {
        console.warn(`[Supabase] Service-role check failed (${adminErr.message}); admin writes will stay guarded.`);
      }
    } catch (err) {
      isAdminOnline = false;
      adminErr = err;
      console.warn(`[Supabase] Service-role check error (${err.message}).`);
    }
  } else {
    isAdminOnline = false;
  }

  if (supabaseClient && supabaseClient !== supabaseAdmin) {
    try {
      const { error } = await supabaseClient.from('villages').select('id').limit(1);
      isAnonOnline = !error;
      anonErr = error || null;
    } catch (err) {
      isAnonOnline = false;
      anonErr = err;
    }
  } else {
    isAnonOnline = isAdminOnline;
  }

  const connected = Boolean(isAdminOnline || isAnonOnline);
  const message = isAdminOnline
    ? 'Supabase connected (admin + public)'
    : (isAnonOnline
      ? `Supabase public read connected (admin key unavailable: ${(adminErr && adminErr.message) || 'not configured'})`
      : ((adminErr && adminErr.message) || (anonErr && anonErr.message) || 'Supabase connection failed'));

  return {
    connected,
    adminConnected: isAdminOnline,
    anonConnected: isAnonOnline,
    message
  };
};

module.exports = {
  supabaseAdmin,
  supabaseClient,
  isConfigured,
  isAvailable,
  isAdminAvailable,
  getReadClient,
  isFallbackError,
  testConnection
};
