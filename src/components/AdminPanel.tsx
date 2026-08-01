import React, { useState, useEffect } from 'react';
import {
  X,
  Lock,
  User,
  Key,
  Inbox,
  Settings,
  Image as ImageIcon,
  CheckCircle2,
  AlertTriangle,
  Phone,
  MessageCircle,
  Trash2,
  Clock,
  Upload,
  RefreshCw,
  LogOut,
  ShieldCheck,
  Search,
  Filter,
  Eye,
  Check,
  Sparkles
} from 'lucide-react';
import { Inquiry, AdminCredentials } from '../types';
import {
  getAdminCredentials,
  updateAdminCredentials,
  fetchInquiriesFromSupabase,
  updateInquiryStatusInSupabase,
  deleteInquiryFromSupabase,
  fetchProfileImageFromSupabase,
  uploadProfileFileToSupabase,
  resetProfileImageInSupabase
} from '../utils/storage';

interface AdminPanelProps {
  currentLang: 'en' | 'ar';
  isOpen: boolean;
  onClose: () => void;
  onProfilePictureChanged?: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  currentLang,
  isOpen,
  onClose,
  onProfilePictureChanged
}) => {
  const isAr = currentLang === 'ar';

  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [usernameInput, setUsernameInput] = useState<string>('admin');
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [loginError, setLoginError] = useState<string>('');

  // Active Tab: 'inquiries' | 'profile' | 'credentials'
  const [activeTab, setActiveTab] = useState<'inquiries' | 'profile' | 'credentials'>('inquiries');

  // Inquiries State
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [isLoadingInquiries, setIsLoadingInquiries] = useState<boolean>(false);
  const [fetchError, setFetchError] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);

  // Profile Picture Settings state
  const [currentProfilePic, setCurrentProfilePic] = useState<string>('');
  const [previewPic, setPreviewPic] = useState<string>('');
  const [imageUrlInput, setImageUrlInput] = useState<string>('');
  const [profileSuccessMsg, setProfileSuccessMsg] = useState<string>('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // Credentials Settings state
  const [newUsername, setNewUsername] = useState<string>('');
  const [newPassword, setNewPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [credErrorMsg, setCredErrorMsg] = useState<string>('');
  const [credSuccessMsg, setCredSuccessMsg] = useState<string>('');

  // Load inquiries from Supabase and profile pic on open/update
  useEffect(() => {

  if (isOpen) {

    refreshInquiries();

    const loadProfilePic = async () => {
      const pic = await fetchProfileImageFromSupabase();

      setCurrentProfilePic(pic);
      setPreviewPic(pic);
    };

    loadProfilePic();

    const creds = getAdminCredentials();

    setNewUsername(creds.username);

  }

}, [isOpen]);

  // Listen for live inquiry updates from contact form submissions
  useEffect(() => {
    const handleUpdate = () => {
      refreshInquiries();
    };
    window.addEventListener('aashir_inquiries_updated', handleUpdate);
    return () => window.removeEventListener('aashir_inquiries_updated', handleUpdate);
  }, []);

  const refreshInquiries = async () => {
    setIsLoadingInquiries(true);
    setFetchError('');
    const res = await fetchInquiriesFromSupabase();
    setIsLoadingInquiries(false);
    setInquiries(res.inquiries);
    if (res.error) {
      setFetchError(res.error);
    }
  };

  const handleStatusUpdate = async (id: string, newStatus: 'new' | 'contacted' | 'completed') => {
    const res = await updateInquiryStatusInSupabase(id, newStatus);
    if (!res.success) {
      alert(isAr ? `خطأ في التحديث: ${res.error}` : `Failed to update status: ${res.error}`);
    }
    refreshInquiries();
  };

  const handleDeleteInquiry = async (id: string) => {
    if (window.confirm(isAr ? 'هل أنت تأكد من حذف هذا الاستفسار من قاعدة البيانات؟' : 'Are you sure you want to delete this inquiry from Supabase?')) {
      const res = await deleteInquiryFromSupabase(id);
      if (!res.success) {
        alert(isAr ? `خطأ في الحذف: ${res.error}` : `Failed to delete inquiry: ${res.error}`);
      }
      refreshInquiries();
    }
  };

  if (!isOpen) return null;

  // Handle Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const storedCreds = getAdminCredentials();
    if (
      usernameInput.trim() === storedCreds.username &&
      passwordInput.trim() === storedCreds.passwordHash
    ) {
      setIsAuthenticated(true);
      setLoginError('');
      setPasswordInput('');
    } else {
      setLoginError(
        isAr
          ? 'اسم المستخدم أو كلمة المرور غير صحيحة.'
          : 'Invalid username or password.'
      );
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPasswordInput('');
  };

  // Profile Photo Upload Handlers
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];

  if (!file) return;

  if (file.size > 5 * 1024 * 1024) {
    alert(
      isAr
        ? "حجم الصورة كبير جداً (الأقصى 5 ميجابايت)"
        : "Image size is too large (max 5MB)"
    );
    return;
  }

  // اصل File محفوظ کریں
  setSelectedFile(file);

  const reader = new FileReader();

  reader.onloadend = () => {
    setPreviewPic(reader.result as string);
  };

  reader.readAsDataURL(file);
};

 const handleSaveProfilePic = async () => {

  // اگر User نے File منتخب کی ہے
  if (selectedFile) {

    const result = await uploadProfileFileToSupabase(selectedFile);

    if (!result.success) {
      alert(result.error || "Failed to upload image");
      return;
    }

    if (result.url) {
      setCurrentProfilePic(result.url);
      setPreviewPic(result.url);
    }

    setSelectedFile(null);
  }

  // اگر User نے URL دیا ہے
  else if (imageUrlInput.trim()) {

    const result = await saveProfileUrlToSupabase(imageUrlInput.trim());

    if (!result.success) {
      alert(result.error || "Failed to save image URL");
      return;
    }

    setCurrentProfilePic(imageUrlInput.trim());
  }

  else {
    alert("Please select an image or enter an image URL.");
    return;
  }

  setProfileSuccessMsg(
    isAr
      ? "تم تحديث الصورة الشخصية للموقع بنجاح!"
      : "Website profile picture updated successfully!"
  );

  if (onProfilePictureChanged) {
    onProfilePictureChanged();
  }

  setTimeout(() => setProfileSuccessMsg(""), 3000);
};

const handleResetProfilePic = async () => {
    await resetProfileImageInSupabase();
    const pic = getProfileImage();
    setCurrentProfilePic(pic);
    setPreviewPic(pic);
    setImageUrlInput('');
    setProfileSuccessMsg(isAr ? 'تمت استعادة الصورة الأصلية!' : 'Reset to original portrait image!');
    if (onProfilePictureChanged) {
      onProfilePictureChanged();
    }
    setTimeout(() => setProfileSuccessMsg(''), 3000);
  };

  // Credentials Update Handler
  const handleUpdateCredentials = (e: React.FormEvent) => {
    e.preventDefault();
    setCredErrorMsg('');
    setCredSuccessMsg('');

    if (!newUsername.trim()) {
      setCredErrorMsg(isAr ? 'يرجى إدخال اسم المستخدم.' : 'Please enter a username.');
      return;
    }
    if (!newPassword.trim()) {
      setCredErrorMsg(isAr ? 'يرجى إدخال كلمة المرور الجديدة.' : 'Please enter a new password.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setCredErrorMsg(isAr ? 'كلمتا المرور غير متطابقتين.' : 'Passwords do not match.');
      return;
    }

    const success = updateAdminCredentials(newUsername, newPassword);
    if (success) {
      setCredSuccessMsg(
        isAr
          ? 'تم تحديث اسم المستخدم وكلمة المرور بنجاح! استخدم البيانات الجديدة لتسجيل الدخول مستقبلاً.'
          : 'Credentials updated successfully! Use your new details for future logins.'
      );
      setNewPassword('');
      setConfirmPassword('');
    } else {
      setCredErrorMsg(isAr ? 'حدث خطأ أثناء حفظ البيانات.' : 'Error saving credentials.');
    }
  };

  // Filtered inquiries
  const filteredInquiries = inquiries.filter((inq) => {
    const matchesStatus =
      statusFilter === 'all'
        ? true
        : statusFilter === 'emergency'
        ? inq.isEmergency
        : inq.status === statusFilter;

    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      inq.name.toLowerCase().includes(q) ||
      inq.phone.includes(q) ||
      inq.location.toLowerCase().includes(q) ||
      inq.serviceRequired.toLowerCase().includes(q);

    return matchesStatus && matchesSearch;
  });

  const countNew = inquiries.filter((i) => i.status === 'new').length;
  const countEmergency = inquiries.filter((i) => i.isEmergency).length;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-5xl w-full border border-slate-200 shadow-2xl overflow-hidden my-6 flex flex-col max-h-[92vh]">
        
        {/* Top Header Bar */}
        <div className="bg-slate-900 text-white p-5 sm:p-6 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0B5ED7] text-white flex items-center justify-center font-bold shadow-md">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-extrabold text-white">
                  {isAr ? 'لوحة تحكم عاشر رزاق' : 'Aashir Razzaq Admin Portal'}
                </h2>
                {isAuthenticated && (
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold uppercase tracking-wider">
                    {isAr ? 'نشط' : 'Logged In'}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400">
                {isAr ? 'إدارة استفسارات العملاء وصورة الفني وإعدادات الحساب' : 'Manage Client Inquiries, Website Profile Image & Credentials'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <button
                onClick={handleLogout}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Logout"
              >
                <LogOut className="w-4 h-4 text-amber-400" />
                <span className="hidden sm:inline">{isAr ? 'خروج' : 'Logout'}</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        {!isAuthenticated ? (
          /* LOGIN FORM SCREEN */
          <div className="p-8 sm:p-12 flex-1 flex items-center justify-center bg-slate-50">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl max-w-md w-full space-y-6">
              
              <div className="text-center space-y-2">
                <div className="w-14 h-14 bg-blue-100 text-[#0B5ED7] rounded-2xl flex items-center justify-center mx-auto shadow-md">
                  <Lock className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-black text-slate-900">
                  {isAr ? 'تسجيل دخول لوحة التحكم' : 'Admin Portal Login'}
                </h3>
                <p className="text-xs text-slate-500">
                  {isAr ? 'أدخل اسم المستخدم وكلمة المرور الخاصة بالإدارة' : 'Enter your credentials to access inquiries & settings'}
                </p>
              </div>

              {loginError && (
                <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-semibold flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    {isAr ? 'اسم المستخدم' : 'Username'}
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={usernameInput}
                      onChange={(e) => setUsernameInput(e.target.value)}
                      placeholder="admin"
                      className="w-full pl-9 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#0B5ED7] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    {isAr ? 'كلمة المرور' : 'Password'}
                  </label>
                  <div className="relative">
                    <Key className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#0B5ED7] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#0B5ED7] hover:bg-[#084298] text-white rounded-xl text-xs font-black shadow-lg shadow-blue-500/20 transition-all cursor-pointer"
                  >
                    {isAr ? 'دخول لوحة التحكم' : 'Login to Admin Portal'}
                  </button>
                </div>
              </form>

            </div>
          </div>
        ) : (
          /* AUTHENTICATED DASHBOARD */
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden bg-slate-50">
            
            {/* Sidebar Navigation */}
            <div className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-slate-200 p-4 space-y-2 shrink-0">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 pt-2">
                {isAr ? 'القائمة الرئيسية' : 'Dashboard Menu'}
              </div>

              <button
                onClick={() => setActiveTab('inquiries')}
                className={`w-full p-3 rounded-2xl text-xs font-bold flex items-center justify-between transition-all cursor-pointer ${
                  activeTab === 'inquiries'
                    ? 'bg-[#0B5ED7] text-white shadow-md shadow-blue-500/20'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Inbox className="w-4 h-4" />
                  <span>{isAr ? 'طلبات الصيانة والاستفسارات' : 'Inquiries & Leads'}</span>
                </div>
                {countNew > 0 && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                    activeTab === 'inquiries' ? 'bg-amber-400 text-slate-950' : 'bg-red-600 text-white'
                  }`}>
                    {countNew}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full p-3 rounded-2xl text-xs font-bold flex items-center justify-between transition-all cursor-pointer ${
                  activeTab === 'profile'
                    ? 'bg-[#0B5ED7] text-white shadow-md shadow-blue-500/20'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <ImageIcon className="w-4 h-4" />
                  <span>{isAr ? 'صورة الشخصية للموقع' : 'Profile Picture'}</span>
                </div>
              </button>

              <button
                onClick={() => setActiveTab('credentials')}
                className={`w-full p-3 rounded-2xl text-xs font-bold flex items-center justify-between transition-all cursor-pointer ${
                  activeTab === 'credentials'
                    ? 'bg-[#0B5ED7] text-white shadow-md shadow-blue-500/20'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Settings className="w-4 h-4" />
                  <span>{isAr ? 'تغيير الحساب وكلمة السر' : 'Account & Security'}</span>
                </div>
              </button>

              {/* Admin Profile Mini Card */}
              <div className="pt-6 border-t border-slate-100 mt-auto hidden md:block">
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl overflow-hidden border border-slate-300 shrink-0">
                    <img src={currentProfilePic} alt="Aashir" className="w-full h-full object-cover object-top" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900 truncate">Aashir Razzaq</div>
                    <div className="text-[10px] text-slate-500 truncate">Master Technician</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Panel Content */}
            <div className="flex-1 p-6 overflow-y-auto">
              
              {/* TAB 1: CUSTOMER INQUIRIES */}
              {activeTab === 'inquiries' && (
                <div className="space-y-6">
                  
                  {/* Top Stats Banner */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                      <div className="text-xs text-slate-500 font-medium">{isAr ? 'إجمالي الاستفسارات' : 'Total Inquiries'}</div>
                      <div className="text-2xl font-black text-slate-900 mt-1">{inquiries.length}</div>
                    </div>

                    <div className="bg-white p-4 rounded-2xl border border-blue-200 shadow-sm">
                      <div className="text-xs text-[#0B5ED7] font-bold">{isAr ? 'طلبات جديدة' : 'New Leads'}</div>
                      <div className="text-2xl font-black text-[#0B5ED7] mt-1">{countNew}</div>
                    </div>

                    <div className="bg-white p-4 rounded-2xl border border-red-200 shadow-sm">
                      <div className="text-xs text-red-600 font-bold">{isAr ? 'نداءات طوارئ' : 'Emergency Dispatches'}</div>
                      <div className="text-2xl font-black text-red-600 mt-1">{countEmergency}</div>
                    </div>

                    <div className="bg-white p-4 rounded-2xl border border-emerald-200 shadow-sm">
                      <div className="text-xs text-emerald-600 font-bold">{isAr ? 'مكتملة' : 'Completed'}</div>
                      <div className="text-2xl font-black text-emerald-600 mt-1">
                        {inquiries.filter((i) => i.status === 'completed').length}
                      </div>
                    </div>
                  </div>

                  {/* Search and Filters & Refresh */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-3 rounded-2xl border border-slate-200">
                    <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
                      <button
                        onClick={() => setStatusFilter('all')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          statusFilter === 'all'
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {isAr ? 'الكل' : 'All'} ({inquiries.length})
                      </button>
                      <button
                        onClick={() => setStatusFilter('new')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          statusFilter === 'new'
                            ? 'bg-[#0B5ED7] text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {isAr ? 'جديد' : 'New'} ({countNew})
                      </button>
                      <button
                        onClick={() => setStatusFilter('emergency')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          statusFilter === 'emergency'
                            ? 'bg-red-600 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {isAr ? 'طوارئ' : 'Emergency'} ({countEmergency})
                      </button>
                      <button
                        onClick={() => setStatusFilter('completed')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          statusFilter === 'completed'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {isAr ? 'مكتمل' : 'Completed'}
                      </button>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <div className="relative w-full sm:w-64">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder={isAr ? 'بحث بالاسم أو الهاتف...' : 'Search name, phone, area...'}
                          className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-[#0B5ED7]"
                        />
                      </div>

                      <button
                        onClick={refreshInquiries}
                        disabled={isLoadingInquiries}
                        className="px-3 py-2 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 shadow-sm cursor-pointer"
                        title="Reload directly from Supabase DB"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${isLoadingInquiries ? 'animate-spin' : ''}`} />
                        <span className="hidden sm:inline">{isAr ? 'تحديث' : 'Sync'}</span>
                      </button>
                    </div>
                  </div>

                  {fetchError && (
                    <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-semibold flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0 text-red-600" />
                      <span>{isAr ? `تنبيه من قاعدة البيانات (Supabase): ${fetchError}` : `Supabase Database Notice: ${fetchError}`}</span>
                    </div>
                  )}

                  {/* Inquiries Cards List */}
                  {isLoadingInquiries ? (
                    <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-3">
                      <Clock className="w-8 h-8 text-[#0B5ED7] animate-spin mx-auto" />
                      <h4 className="text-sm font-bold text-slate-700">
                        {isAr ? 'جاري تحميل البيانات مباشرة من Supabase...' : 'Fetching live inquiries directly from Supabase database...'}
                      </h4>
                    </div>
                  ) : filteredInquiries.length === 0 ? (
                    <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-3">
                      <Inbox className="w-12 h-12 text-slate-300 mx-auto" />
                      <h4 className="text-lg font-bold text-slate-700">
                        {isAr ? 'لا توجد استفسارات في قاعدة البيانات' : 'No Inquiries Found in Database'}
                      </h4>
                      <p className="text-xs text-slate-400">
                        {isAr ? 'جدول inquiries في قاعدة البيانات فارغ حالياً. عند تقديم أي طلب من الموقع سيظهر هنا فوراً.' : 'The inquiries table in Supabase is currently empty. Submissions from the website will appear here live.'}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredInquiries.map((inq) => {
                        const cleanPhone = inq.phone.replace(/\s+/g, '');
                        const waUrl = `https://wa.me/${cleanPhone.replace('+', '')}?text=${encodeURIComponent(
                          isAr ? `مرحباً ${inq.name}، بخصوص طلب الصيانة الخاص بك: ${inq.serviceRequired}` : `Hello ${inq.name}, following up regarding your maintenance request: ${inq.serviceRequired}`
                        )}`;

                        return (
                          <div
                            key={inq.id}
                            className={`bg-white rounded-2xl p-5 border transition-all shadow-sm hover:shadow-md space-y-4 ${
                              inq.isEmergency
                                ? 'border-red-300 bg-red-50/20'
                                : inq.status === 'new'
                                ? 'border-blue-300'
                                : 'border-slate-200'
                            }`}
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-800 font-extrabold flex items-center justify-center shrink-0">
                                  {inq.name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <h4 className="font-extrabold text-slate-900 text-base">{inq.name}</h4>
                                    {inq.isEmergency && (
                                      <span className="px-2 py-0.5 rounded-md bg-red-600 text-white text-[10px] font-black uppercase flex items-center gap-1 animate-pulse">
                                        <AlertTriangle className="w-3 h-3" />
                                        <span>EMERGENCY</span>
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-xs text-slate-500 font-medium">
                                    {inq.location} • <span className="text-slate-400">{new Date(inq.createdAt).toLocaleString()}</span>
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-2">
                                <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                                  inq.status === 'new'
                                    ? 'bg-blue-100 text-[#0B5ED7]'
                                    : inq.status === 'contacted'
                                    ? 'bg-amber-100 text-amber-800'
                                    : 'bg-emerald-100 text-emerald-800'
                                }`}>
                                  {inq.status === 'new' ? (isAr ? 'جديد' : 'New') : inq.status === 'contacted' ? (isAr ? 'تم التواصل' : 'Contacted') : (isAr ? 'مكتمل' : 'Completed')}
                                </span>

                                <button
                                  onClick={() => handleDeleteInquiry(inq.id)}
                                  className="p-2 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                                  title="Delete inquiry from database"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>

                            {/* Service and Message */}
                            <div className="space-y-2">
                              <div className="text-xs font-bold text-slate-900 bg-slate-100 px-3 py-1.5 rounded-lg inline-block">
                                🔧 {inq.serviceRequired}
                              </div>
                              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                                "{inq.message || (isAr ? 'لا يوجد نص محدد' : 'No message body provided')}"
                              </p>
                            </div>

                            {/* Actions & Phone / WhatsApp buttons */}
                            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                              <div className="flex items-center gap-2 w-full sm:w-auto">
                                <a
                                  href={`tel:${cleanPhone}`}
                                  className="px-4 py-2 bg-[#0B5ED7] hover:bg-[#084298] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm"
                                >
                                  <Phone className="w-3.5 h-3.5" />
                                  <span>{inq.phone}</span>
                                </a>
                                <a
                                  href={waUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm"
                                >
                                  <MessageCircle className="w-3.5 h-3.5 fill-white text-emerald-600" />
                                  <span>WhatsApp</span>
                                </a>
                              </div>

                              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                                <span>{isAr ? 'تغيير الحالة:' : 'Update Status:'}</span>
                                <select
                                  value={inq.status}
                                  onChange={(e) => handleStatusUpdate(inq.id, e.target.value as any)}
                                  className="p-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-800"
                                >
                                  <option value="new">{isAr ? 'جديد (New)' : 'New'}</option>
                                  <option value="contacted">{isAr ? 'تم التواصل (Contacted)' : 'Contacted'}</option>
                                  <option value="completed">{isAr ? 'مكتمل (Completed)' : 'Completed'}</option>
                                </select>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                </div>
              )}

              {/* TAB 2: PROFILE PICTURE SETTINGS */}
              {activeTab === 'profile' && (
                <div className="space-y-6 max-w-2xl mx-auto bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
                  
                  <div className="space-y-1">
                    <h3 className="text-xl font-black text-slate-900">
                      {isAr ? 'إعدادات الصورة الشخصية للموقع' : 'Website Profile Picture Settings'}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {isAr
                        ? 'قم برفع صورة جديدة للفني عاشر رزاق ليتم تحديثها تلقائياً على كامل أقسام الموقع.'
                        : 'Upload a custom profile photo for Master Technician Aashir Razzaq. It will update live across all website headers & cards.'}
                    </p>
                  </div>

                  {profileSuccessMsg && (
                    <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{profileSuccessMsg}</span>
                    </div>
                  )}

                  {/* Profile Pic Preview Card */}
                  <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-slate-50 rounded-2xl border border-slate-200">
                    <div className="w-32 h-32 rounded-2xl overflow-hidden border-4 border-amber-400 shadow-lg shrink-0">
                      <img
                        src={previewPic || currentProfilePic}
                        alt="Profile Preview"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    <div className="space-y-3 text-center sm:text-left">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        {isAr ? 'المعاينة الحالية للصورة:' : 'Active Profile Photo Preview'}
                      </div>
                      <h4 className="text-lg font-black text-slate-900">Aashir Razzaq</h4>
                      <p className="text-xs text-slate-500">
                        {isAr
                          ? 'تظهر هذه الصورة في الهيدر، قسم حول الشركة، وبطاقة التواصل المباشر.'
                          : 'Visible in Navbar logo, Hero section badge, About card, and Contact section.'}
                      </p>
                    </div>
                  </div>

                  {/* Upload Options */}
                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                        {isAr ? '1. رفع صورة جديدة من جهازك:' : '1. Upload Photo from Device:'}
                      </label>
                      <label className="flex items-center justify-center gap-2 p-4 bg-slate-50 hover:bg-slate-100 border-2 border-dashed border-slate-300 rounded-2xl cursor-pointer transition-colors text-xs font-bold text-slate-700">
                        <Upload className="w-4 h-4 text-[#0B5ED7]" />
                        <span>{isAr ? 'اختر ملف الصورة من الكمبيوتر أو الجوال' : 'Choose image file (JPG, PNG)'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        {isAr ? 'أو 2. إدخال رابط صورة مباشرة (URL):' : 'Or 2. Enter Image Direct URL:'}
                      </label>
                      <input
                        type="url"
                        value={imageUrlInput}
                        onChange={(e) => {
                          setImageUrlInput(e.target.value);
                          if (e.target.value.trim()) {
                            setPreviewPic(e.target.value.trim());
                          }
                        }}
                        placeholder="https://example.com/my-photo.jpg"
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#0B5ED7]"
                      />
                    </div>

                    {/* Save / Reset Actions */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4">
                      <button
                        onClick={handleSaveProfilePic}
                        className="w-full sm:w-auto px-6 py-3 bg-[#0B5ED7] hover:bg-[#084298] text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 shadow-md cursor-pointer"
                      >
                        <Check className="w-4 h-4" />
                        <span>{isAr ? 'حفظ الصورة الجديدة للموقع' : 'Apply & Save Profile Picture'}</span>
                      </button>

                      <button
                        onClick={handleResetProfilePic}
                        className="w-full sm:w-auto px-4 py-3 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-slate-600" />
                        <span>{isAr ? 'استعادة الصورة الأصلية' : 'Reset to Default Portrait'}</span>
                      </button>
                    </div>

                  </div>

                </div>
              )}

              {/* TAB 3: CREDENTIALS SETTINGS */}
              {activeTab === 'credentials' && (
                <div className="space-y-6 max-w-xl mx-auto bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
                  
                  <div className="space-y-1">
                    <h3 className="text-xl font-black text-slate-900">
                      {isAr ? 'تغيير اسم المستخدم وكلمة المرور' : 'Account Security & Credentials'}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {isAr
                        ? 'قم بتغيير كلمة المرور واسم المستخدم لمرة واحدة لحماية لوحة التحكم.'
                        : 'Customize your admin login credentials for single-user management access.'}
                    </p>
                  </div>

                  {credErrorMsg && (
                    <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-semibold flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>{credErrorMsg}</span>
                    </div>
                  )}

                  {credSuccessMsg && (
                    <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{credSuccessMsg}</span>
                    </div>
                  )}

                  <form onSubmit={handleUpdateCredentials} className="space-y-4 pt-2">
                    
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        {isAr ? 'اسم المستخدم الجديد *' : 'New Username *'}
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={newUsername}
                          onChange={(e) => setNewUsername(e.target.value)}
                          placeholder="e.g. admin"
                          className="w-full pl-9 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#0B5ED7]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        {isAr ? 'كلمة المرور الجديدة *' : 'New Password *'}
                      </label>
                      <div className="relative">
                        <Key className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="password"
                          required
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full pl-9 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#0B5ED7]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        {isAr ? 'تأكيد كلمة المرور الجديدة *' : 'Confirm New Password *'}
                      </label>
                      <div className="relative">
                        <Key className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="password"
                          required
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full pl-9 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#0B5ED7]"
                        />
                      </div>
                    </div>

                    <div className="pt-3">
                      <button
                        type="submit"
                        className="w-full py-3.5 bg-[#0B5ED7] hover:bg-[#084298] text-white rounded-xl text-xs font-black shadow-lg shadow-blue-500/20 transition-all cursor-pointer"
                      >
                        {isAr ? 'حفظ البيانات الجديدة' : 'Save New Credentials'}
                      </button>
                    </div>

                  </form>

                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
