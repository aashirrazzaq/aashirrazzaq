import React, { useState } from 'react';
import { Phone, MessageCircle, MapPin, Send, CheckCircle2, Clock, User, ShieldCheck, Mail, Sparkles } from 'lucide-react';
import { BUSINESS_INFO, SERVICE_AREAS, SERVICES_LIST } from '../data/businessData';
import aashirImg from '../assets/images/aashir_original_face_1785592406601.jpg';
import { saveInquiryToSupabase } from '../utils/storage';

interface ContactSectionProps {
  currentLang: 'en' | 'ar';
  profileImage?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ currentLang, profileImage }) => {
  const isAr = currentLang === 'ar';
  const displayImage = profileImage || aashirImg;
  const cleanPhone = BUSINESS_INFO.phone.replace(/\s+/g, '');

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: 'Saadah',
    serviceRequired: 'Water Leak Repair',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMessage(isAr ? 'يرجى إدخال الاسم ورقم الهاتف للمتابعة.' : 'Please enter your name and phone number.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    const res = await saveInquiryToSupabase({
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      location: formData.location || 'Salalah',
      serviceRequired: formData.serviceRequired || 'General Plumbing & Electrical Inspection',
      message: formData.message || '',
      isEmergency: formData.serviceRequired.toLowerCase().includes('emergency')
    });

    setIsSubmitting(false);

    if (!res.success) {
      setIsSubmitted(false);
      setErrorMessage(
        isAr
          ? `عذراً، تعذر حفظ الطلب في قاعدة بيانات Supabase: ${res.error || 'خطأ في الاتصال'}. يرجى المحاولة لاحقاً أو التواصل عبر الواتساب.`
          : `Error saving request to Supabase database: ${res.error || 'Connection failure'}. Please try again or contact via WhatsApp.`
      );
    } else {
      setErrorMessage('');
      setIsSubmitted(true);
    }
  };

  const handleWhatsAppSubmit = async () => {
    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMessage(isAr ? 'يرجى إدخال الاسم ورقم الهاتف للمتابعة.' : 'Please enter your name and phone number.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    const res = await saveInquiryToSupabase({
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      location: formData.location || 'Salalah',
      serviceRequired: formData.serviceRequired || 'WhatsApp Inquiry',
      message: formData.message || '',
      isEmergency: false
    });

    setIsSubmitting(false);

    if (!res.success) {
      setErrorMessage(
        isAr
          ? `تعذر الحفظ في قاعدة البيانات: ${res.error}`
          : `Failed to save in Supabase database: ${res.error}`
      );
    }

    const text = isAr
      ? `طلب صيانة من الموقع الإلكتروني:\n• الاسم: ${formData.name}\n• رقم التواصل: ${formData.phone}\n• المنطقة: ${formData.location}\n• الخدمة المطلوبة: ${formData.serviceRequired}\n• التفاصيل: ${formData.message || 'لا توجد'}`
      : `New Maintenance Request from Website:\n• Name: ${formData.name}\n• Phone: ${formData.phone}\n• Location: ${formData.location} Salalah\n• Service Needed: ${formData.serviceRequired}\n• Details: ${formData.message || 'None'}`;

    window.open(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-[#0B5ED7] text-xs font-bold uppercase tracking-wider">
            <Phone className="w-3.5 h-3.5" />
            <span>{isAr ? 'التواصل المباشر والاستفسار' : 'Get In Touch'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {isAr ? 'تواصل مع الفني المباشر عاشر رزاق بصلالة' : 'Contact Aashir Razzaq Plumbing & Electrical'}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            {isAr
              ? 'احصل على استشارة هاتفية مجانية، معاينة ميدانية، أو نداء طوارئ في أي وقت.'
              : 'Request a free inspection, instant quotation, or emergency technician dispatch across Dhofar.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left Column: Direct Business Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Owner & Business Card */}
            <div className="bg-slate-900 text-white rounded-3xl p-8 border border-slate-800 shadow-xl space-y-6 relative overflow-hidden">
              
              <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>

              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-amber-400/80 shadow-md shrink-0">
                  <img src={displayImage} alt="Aashir Razzaq" className="w-full h-full object-cover object-top" />
                </div>
                <div>
                  <div className="text-xs text-amber-400 font-bold uppercase tracking-wider">{isAr ? 'مالك الشركة والفني الرئيسي' : 'Owner & Master Technician'}</div>
                  <h3 className="text-2xl font-black">{BUSINESS_INFO.owner}</h3>
                  <div className="text-xs text-slate-300">{BUSINESS_INFO.name}</div>
                </div>
              </div>

              <div className="space-y-4 text-xs sm:text-sm pt-2 border-t border-slate-800">
                
                {/* Phone */}
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs">{isAr ? 'الهاتف المباشر / الواتساب:' : 'Direct Call / WhatsApp:'}</div>
                    <a href={`tel:${cleanPhone}`} className="text-lg font-mono font-bold text-amber-400 hover:text-amber-300" dir="ltr">
                      +968 7999 5402
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs">{isAr ? 'الموقع الرئيسي القاعدة:' : 'Base Location:'}</div>
                    <div className="font-semibold text-white">
                      {isAr ? 'صلالة، السعادة، محافظة ظفار، سلطنة عمان' : 'Salalah, Saadah, Dhofar, Sultanate of Oman'}
                    </div>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs">{isAr ? 'ساعات الاستجابة:' : 'Response Hours:'}</div>
                    <div className="font-semibold text-emerald-400">
                      {isAr ? '24 ساعة / 7 أيام طوارئ متواصلة' : '24 Hours / 7 Days On-Call'}
                    </div>
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-800">
                <a
                  href={`tel:${cleanPhone}`}
                  className="py-3 px-4 bg-[#0B5ED7] hover:bg-[#084298] text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 shadow-md"
                >
                  <Phone className="w-4 h-4" />
                  <span>{isAr ? 'اتصل الآن' : 'Call Now'}</span>
                </a>

                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                    isAr ? 'سلام عليكم أخ عاشر، أرغب في استفسار صيانة.' : 'Hello Aashir, I need assistance.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 shadow-md"
                >
                  <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
                  <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
                </a>
              </div>

            </div>

            {/* Guarantees Callout */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <span>{isAr ? 'التزاماتنا تجاه عملائنا بصلالة:' : 'Our Service Commitments:'}</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{isAr ? 'وصول سريع خلال 20-35 دقيقة لجميع الأحياء' : 'Fast 20-35 min arrival across Salalah'}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{isAr ? 'أسعار واضحة بدون تكاليف خفية' : 'Upfront quotes before work starts'}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{isAr ? 'ضمان صيانة 90 يوماً متواصلة' : '90-day comprehensive service guarantee'}</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Right Column: Interactive Quotation Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl space-y-6">
              
              <div className="space-y-1">
                <div className="text-xs font-bold text-[#0B5ED7] uppercase tracking-wider">
                  {isAr ? 'نموذج المعاينة وطلب الأسعار' : 'Request Inspection & Quotation'}
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">
                  {isAr ? 'أرسل تفاصيل طلبك مباشرة' : 'Send Service Request'}
                </h3>
              </div>

              {isSubmitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-4 animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-600/20">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-emerald-900">
                    {isAr ? 'تم استلام طلبك بنجاح!' : 'Request Received Successfully!'}
                  </h4>
                  <p className="text-xs sm:text-sm text-emerald-700 max-w-md mx-auto">
                    {isAr
                      ? 'شكراً لك. سيتواصل معك الفني عاشر رزاق فوراً على رقم هاتفك لمراجعة التفاصيل وتأكيد الوصول.'
                      : 'Thank you. Master technician Aashir Razzaq will call your phone shortly to confirm arrival.'}
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold"
                  >
                    {isAr ? 'إرسال طلب آخر' : 'Send Another Request'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {errorMessage && (
                    <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-semibold">
                      {errorMessage}
                    </div>
                  )}

                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        {isAr ? 'الاسم الكامل *' : 'Your Name *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={isAr ? 'مثال: سالم الكثيري' : 'e.g. Salem Al-Kathiri'}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#0B5ED7] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        {isAr ? 'رقم الهاتف / الواتساب *' : 'Phone / WhatsApp *'}
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+968 9XXXXXXX"
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#0B5ED7] focus:bg-white"
                        dir="ltr"
                      />
                    </div>
                  </div>

                  {/* Location & Service Required */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        {isAr ? 'المنطقة بصلالة' : 'Location in Salalah'}
                      </label>
                      <select
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#0B5ED7]"
                      >
                        {SERVICE_AREAS.map((a, i) => (
                          <option key={i} value={a.name}>
                            {isAr ? a.nameAr : a.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        {isAr ? 'الخدمة المطلوبة' : 'Service Required'}
                      </label>
                      <select
                        value={formData.serviceRequired}
                        onChange={(e) => setFormData({ ...formData, serviceRequired: e.target.value })}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#0B5ED7]"
                      >
                        {SERVICES_LIST.map((s) => (
                          <option key={s.id} value={s.title}>
                            {isAr ? s.titleAr : s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      {isAr ? 'تفاصيل العطل أو ملاحظات إضافية' : 'Message / Issue Details'}
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={isAr ? 'اكتب وصفاً مختصراً للمشكلة أو اسم الموعد المناسب...' : 'Describe the leak or electrical issue...'}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#0B5ED7] focus:bg-white"
                    ></textarea>
                  </div>

                  {/* Submit buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="py-3.5 px-6 bg-[#0B5ED7] hover:bg-[#084298] disabled:bg-slate-400 text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 shadow-lg hover:scale-[1.01] transition-all cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Clock className="w-4 h-4 animate-spin" />
                          <span>{isAr ? 'جاري الحفظ في قاعدة البيانات...' : 'Saving to Supabase...'}</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>{isAr ? 'إرسال طلب المعاينة' : 'Submit Inspection Request'}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={handleWhatsAppSubmit}
                      className="py-3.5 px-6 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-400 text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 shadow-lg hover:scale-[1.01] transition-all cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
                      <span>{isAr ? 'إرسال عبر الواتساب' : 'Send via WhatsApp'}</span>
                    </button>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
