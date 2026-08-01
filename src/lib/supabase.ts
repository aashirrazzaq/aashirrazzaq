import { createClient } from '@supabase/supabase-js';

const getValidUrl = (val: string | undefined, defaultVal: string): string => {
  let url = (val || '').trim().replace(/^["']|["']$/g, '');
  if (!url || url === 'undefined' || url === 'null') {
    url = defaultVal;
  }
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = `https://${url}`;
  }
  try {
    const parsed = new URL(url);
    return parsed.toString().replace(/\/$/, ''); // strip trailing slash if any
  } catch (e) {
    return defaultVal;
  }
};

const getValidKey = (val: string | undefined, defaultVal: string): string => {
  const key = (val || '').trim().replace(/^["']|["']$/g, '');
  if (!key || key === 'undefined' || key === 'null') {
    return defaultVal;
  }
  return key;
};

export const SUPABASE_URL = getValidUrl(
  import.meta.env.VITE_SUPABASE_URL,
  'https://wplydxtaqiibtimomqdr.supabase.co'
);

export const SUPABASE_ANON_KEY = getValidKey(
  import.meta.env.VITE_SUPABASE_ANON_KEY,
  'sb_publishable_DhdptclrQQVb4DcRfT4cyw_CETxH5Ua'
);

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const isAiStudioPreview = (): boolean => {
  if (typeof window === 'undefined') return false;
  try {
    const host = window.location.hostname;
    const isIframe = window.self !== window.top;
    return isIframe || host.includes('run.app') || host.includes('ai.studio');
  } catch (e) {
    return true;
  }
};

// Helper to format detailed Supabase errors
export const formatSupabaseError = (error: any): string => {
  if (!error) return 'Unknown database error';
  const parts = [];
  if (error.message) parts.push(error.message);
  if (error.code) parts.push(`(Code: ${error.code})`);
  if (error.details) parts.push(`Details: ${error.details}`);
  if (error.hint) parts.push(`Hint: ${error.hint}`);
  return parts.join(' ');
};

// Console logger helper for detailed debugging
export const logSupabaseError = (context: string, error: any) => {
  console.error(`❌ [Supabase Error - ${context}]:`, {
    message: error?.message,
    code: error?.code,
    details: error?.details,
    hint: error?.hint,
    status: error?.status,
    raw: error
  });
};


