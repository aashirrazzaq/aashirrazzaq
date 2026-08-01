import { Inquiry, AdminCredentials } from '../types';
import defaultAashirImg from '../assets/images/aashir_original_face_1785592406601.jpg';
import { supabase, formatSupabaseError, logSupabaseError, SUPABASE_URL, isAiStudioPreview } from '../lib/supabase';

const CREDENTIALS_KEY = 'aashir_admin_creds_v1';
const PROFILE_IMAGE_KEY = 'aashir_custom_profile_img_v1';

// Default initial credentials if none set
const DEFAULT_CREDS: AdminCredentials = {
  username: 'admin',
  passwordHash: 'aashir123'
};

// --- AUTH CREDENTIALS STORAGE ---
export const getAdminCredentials = (): AdminCredentials => {
  try {
    const data = localStorage.getItem(CREDENTIALS_KEY);
    if (!data) {
      localStorage.setItem(CREDENTIALS_KEY, JSON.stringify(DEFAULT_CREDS));
      return DEFAULT_CREDS;
    }
    return JSON.parse(data);
  } catch (err) {
    console.error('Failed to load admin creds:', err);
    return DEFAULT_CREDS;
  }
};

export const updateAdminCredentials = (newUsername: string, newPassword: string): boolean => {
  try {
    const updated: AdminCredentials = {
      username: newUsername.trim(),
      passwordHash: newPassword.trim()
    };
    localStorage.setItem(CREDENTIALS_KEY, JSON.stringify(updated));
    return true;
  } catch (err) {
    console.error('Failed to save admin creds:', err);
    return false;
  }
};

// --- DATABASE-ONLY SUPABASE INQUIRIES ---
export interface InquiryInput {
  name: string;
  phone: string;
  location: string;
  serviceRequired: string;
  message: string;
  isEmergency?: boolean;
}

export const fetchInquiriesFromSupabase = async (): Promise<{ inquiries: Inquiry[]; error?: string }> => {
  try {
    // Primary query: SELECT * FROM public.inquiries ORDER BY created_at DESC
    let { data, error, status } = await supabase
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false });

    // Fallback if ordering failed (e.g. created_at column missing or named differently)
    if (error && (error.code === 'PGRST204' || error.message?.includes('created_at'))) {
      const fallback = await supabase.from('inquiries').select('*');
      data = fallback.data;
      error = fallback.error;
      status = fallback.status;
    }

    if (error) {
      logSupabaseError('SELECT * FROM public.inquiries', error);
      const formatted = isAiStudioPreview()
        ? 'Supabase operations are disabled in AI Studio Preview.'
        : formatSupabaseError(error);
      return { inquiries: [], error: formatted };
    }

    console.log(`✅ Supabase SELECT successful (${data?.length || 0} items retrieved) [HTTP ${status}]`);
    const rawData = data || [];
    const mapped: Inquiry[] = rawData.map((item: any) => ({
      id: String(item.id || ''),
      name: String(item.name || ''),
      phone: String(item.phone || ''),
      location: String(item.location || ''),
      serviceRequired: String(item.service_required || item.serviceRequired || ''),
      message: String(item.message || ''),
      createdAt: String(item.created_at || item.createdAt || new Date().toISOString()),
      status: (item.status === 'contacted' || item.status === 'completed') ? item.status : 'new',
      isEmergency: !!(item.is_emergency ?? item.isEmergency)
    }));

    return { inquiries: mapped };
  } catch (err: any) {
    const errMsg = isAiStudioPreview()
      ? 'Supabase operations are disabled in AI Studio Preview.'
      : (err.message || 'Failed to fetch inquiries from database.');
    return { inquiries: [], error: errMsg };
  }
};

export const saveInquiryToSupabase = async (
  inquiryInput: InquiryInput
): Promise<{ success: boolean; error?: string; inquiry?: Inquiry }> => {
  if (isAiStudioPreview()) {
    // If running in sandbox preview where cross-origin fetch is disabled
    try {
      let res = await supabase.from('inquiries').select('id').limit(1);
      if (res.error) {
        return {
          success: false,
          error: 'Supabase operations are disabled in AI Studio Preview.'
        };
      }
    } catch (e) {
      return {
        success: false,
        error: 'Supabase operations are disabled in AI Studio Preview.'
      };
    }
  }
  const generatedId = 'inq-' + Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
  const now = new Date().toISOString();

  const payloadSnake = {
    id: generatedId,
    name: inquiryInput.name,
    phone: inquiryInput.phone,
    location: inquiryInput.location,
    service_required: inquiryInput.serviceRequired,
    message: inquiryInput.message,
    created_at: now,
    status: 'new',
    is_emergency: !!inquiryInput.isEmergency
  };

  const payloadCamel = {
    id: generatedId,
    name: inquiryInput.name,
    phone: inquiryInput.phone,
    location: inquiryInput.location,
    serviceRequired: inquiryInput.serviceRequired,
    message: inquiryInput.message,
    createdAt: now,
    status: 'new',
    isEmergency: !!inquiryInput.isEmergency
  };

  // Attempt 1: snake_case
  let res = await supabase.from('inquiries').insert([payloadSnake]);

  // Attempt 2: if UUID error, try snake_case without text ID (allowing DB default uuid)
  if (res.error && (res.error.message.includes('uuid') || res.error.code === '22P02')) {
    const { id, ...noIdSnake } = payloadSnake;
    res = await supabase.from('inquiries').insert([noIdSnake]);
  }

  // Attempt 3: if column error (PGRST204), try camelCase
  if (res.error && (res.error.code === 'PGRST204' || res.error.message.includes('column'))) {
    res = await supabase.from('inquiries').insert([payloadCamel]);
    if (res.error && (res.error.message.includes('uuid') || res.error.code === '22P02')) {
      const { id, ...noIdCamel } = payloadCamel;
      res = await supabase.from('inquiries').insert([noIdCamel]);
    }
  }

  if (res.error) {
    logSupabaseError('INSERT into public.inquiries', res.error);
    return {
      success: false,
      error: formatSupabaseError(res.error)
    };
  }

  console.log('✅ Data successfully inserted into Supabase inquiries table!');
  
  // Dispatch event so AdminPanel auto-refreshes
  window.dispatchEvent(new Event('aashir_inquiries_updated'));

  const newInquiry: Inquiry = {
    id: generatedId,
    name: inquiryInput.name,
    phone: inquiryInput.phone,
    location: inquiryInput.location,
    serviceRequired: inquiryInput.serviceRequired,
    message: inquiryInput.message,
    createdAt: now,
    status: 'new',
    isEmergency: !!inquiryInput.isEmergency
  };

  return { success: true, inquiry: newInquiry };
};

export const updateInquiryStatusInSupabase = async (
  id: string,
  status: 'new' | 'contacted' | 'completed'
): Promise<{ success: boolean; error?: string }> => {
  try {
    const { error } = await supabase
      .from('inquiries')
      .update({ status })
      .eq('id', id);

    if (error) {
      logSupabaseError(`UPDATE public.inquiries id=${id}`, error);
      return { success: false, error: formatSupabaseError(error) };
    }
    console.log(`✅ Successfully updated status for inquiry id=${id}`);
    window.dispatchEvent(new Event('aashir_inquiries_updated'));
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message || 'Update failed' };
  }
};

export const deleteInquiryFromSupabase = async (
  id: string
): Promise<{ success: boolean; error?: string }> => {
  try {
    const { error } = await supabase
      .from('inquiries')
      .delete()
      .eq('id', id);

    if (error) {
      logSupabaseError(`DELETE public.inquiries id=${id}`, error);
      return { success: false, error: formatSupabaseError(error) };
    }
    console.log(`✅ Successfully deleted inquiry id=${id}`);
    window.dispatchEvent(new Event('aashir_inquiries_updated'));
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message || 'Delete failed' };
  }
};

// --- AUTOMATIC DIAGNOSTICS TEST RUNNER ---
export const runSupabaseDiagnostics = async () => {
  if (isAiStudioPreview()) {
    console.log('ℹ️ Supabase operations are disabled in AI Studio Preview.');
    return {
      selectOk: false,
      selectError: 'Supabase operations are disabled in AI Studio Preview.'
    };
  }

  console.log('====================================================');
  console.log('🔍 RUNNING SUPABASE AUTOMATED HEALTH DIAGNOSTICS');
  console.log('Target URL:', SUPABASE_URL);
  console.log('Target Table: public.inquiries');
  console.log('====================================================');

  // 1. Connection & SELECT Test
  let selectRes = await supabase.from('inquiries').select('*').limit(1);
  if (selectRes.error && (selectRes.error.code === 'PGRST204' || selectRes.error.message?.includes('created_at'))) {
    selectRes = await supabase.from('inquiries').select('*').limit(1);
  }

  if (selectRes.error) {
    console.warn('⚠️ 1. SELECT Test Note:', formatSupabaseError(selectRes.error));
  } else {
    console.log('✓ 1. SELECT Test Passed (Limit 1 count):', selectRes.data?.length);
  }

  // 2. INSERT Test
  const testId = 'diag-' + Math.random().toString(36).substring(2, 7);
  const testPayload = {
    id: testId,
    name: 'Diagnostic Tester',
    phone: '+968 9000 0000',
    location: 'Salalah Test',
    service_required: 'Health Check',
    message: 'System test entry',
    created_at: new Date().toISOString(),
    status: 'new',
    is_emergency: false
  };

  let insertRes = await supabase.from('inquiries').insert([testPayload]);
  if (insertRes.error && (insertRes.error.message?.includes('uuid') || insertRes.error.code === '22P02')) {
    const { id, ...testNoId } = testPayload;
    insertRes = await supabase.from('inquiries').insert([testNoId]);
  }

  if (insertRes.error) {
    console.warn('⚠️ 2. INSERT Test Note:', formatSupabaseError(insertRes.error));
  } else {
    console.log('✓ 2. INSERT Test Passed');

    // 3. UPDATE Test
    const updateRes = await supabase.from('inquiries').update({ status: 'contacted' }).eq('id', testId);
    if (updateRes.error) {
      console.warn('⚠️ 3. UPDATE Test Note:', formatSupabaseError(updateRes.error));
    } else {
      console.log('✓ 3. UPDATE Test Passed');
    }

    // 4. DELETE Test
    const deleteRes = await supabase.from('inquiries').delete().eq('id', testId);
    if (deleteRes.error) {
      console.warn('⚠️ 4. DELETE Test Note:', formatSupabaseError(deleteRes.error));
    } else {
      console.log('✓ 4. DELETE Test Passed');
    }
  }

  console.log('====================================================');
  return {
    selectOk: !selectRes.error,
    selectError: selectRes.error ? formatSupabaseError(selectRes.error) : null
  };
};

// --- PROFILE PICTURE STORAGE ---
export const getProfileImage = (): string => {
  try {
    const customImg = localStorage.getItem(PROFILE_IMAGE_KEY);
    if (customImg && customImg.trim().length > 0) {
      return customImg;
    }
  } catch (e) {
    console.error('Error fetching custom profile image:', e);
  }
  return defaultAashirImg;
};

export const setProfileImage = (imageUrlOrBase64: string): void => {
  try {
    localStorage.setItem(PROFILE_IMAGE_KEY, imageUrlOrBase64);
    window.dispatchEvent(new Event('aashir_profile_img_updated'));
  } catch (err) {
    console.error('Failed to set profile image:', err);
  }
};

export const resetProfileImage = (): void => {
  try {
    localStorage.removeItem(PROFILE_IMAGE_KEY);
    window.dispatchEvent(new Event('aashir_profile_img_updated'));
  } catch (err) {
    console.error('Failed to reset profile image:', err);
  }
};
