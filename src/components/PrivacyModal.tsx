import React from 'react';
import { X, ShieldCheck, FileText } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

interface PrivacyModalProps {
  currentLang: 'en' | 'ar';
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ currentLang, type, onClose }) => {
  if (!type) return null;
  const isAr = currentLang === 'ar';
  const isPrivacy = type === 'privacy';

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative shadow-2xl border border-slate-200 my-8 max-h-[85vh] overflow-y-auto">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-800 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-100 text-[#0B5ED7] flex items-center justify-center shrink-0">
            {isPrivacy ? <ShieldCheck className="w-6 h-6" /> : <FileText className="w-6 h-6" />}
          </div>
          <div>
            <span className="text-xs font-bold text-[#0B5ED7] uppercase tracking-wider">
              {BUSINESS_INFO.name}
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              {isPrivacy
                ? (isAr ? 'سياسة الخصوصية' : 'Privacy Policy')
                : (isAr ? 'الشروط والأحكام' : 'Terms & Conditions')}
            </h3>
          </div>
        </div>

        <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4 pt-2 border-t border-slate-100">
          {isPrivacy ? (
            <>
              <p>
                At <strong>Aashir Razzaq Plumbing & Electrical Services</strong>, we value your privacy and trust. This policy describes how we handle any information collected through your interactions with our website and phone/WhatsApp communications in Salalah, Oman.
              </p>
              <h4 className="font-bold text-slate-900 text-sm">1. Information We Collect</h4>
              <p>
                When you request a quotation or contact us via phone/WhatsApp (+968 9363 4799), we collect basic contact details (such as your name, phone number, location neighborhood in Salalah, and service request details) solely to provide maintenance services.
              </p>
              <h4 className="font-bold text-slate-900 text-sm">2. Use of Information</h4>
              <p>
                Your details are strictly used to schedule inspections, send estimates, dispatch technicians, and follow up on completed 90-day warranty claims. We never sell, rent, or share your details with third parties.
              </p>
              <h4 className="font-bold text-slate-900 text-sm">3. Contact Us</h4>
              <p>
                For any questions regarding your personal details, contact Aashir Razzaq directly at +968 9363 4799.
              </p>
            </>
          ) : (
            <>
              <p>
                Welcome to <strong>Aashir Razzaq Plumbing & Electrical Services</strong>. By utilizing our plumbing, electrical, and commercial maintenance services in Salalah, Oman, you agree to the following standard terms:
              </p>
              <h4 className="font-bold text-slate-900 text-sm">1. Service Quotations & Approvals</h4>
              <p>
                Initial phone estimates are non-binding approximations. Final binding pricing is confirmed on-site after visual inspection before work commences.
              </p>
              <h4 className="font-bold text-slate-900 text-sm">2. 90-Day Warranty</h4>
              <p>
                All completed installations and repairs performed by Aashir Razzaq are covered by a 90-day workmanship warranty. If a defect reoccurs due to normal usage, it will be rectified at no extra labor charge.
              </p>
              <h4 className="font-bold text-slate-900 text-sm">3. Payment Terms</h4>
              <p>
                Payment is due upon completion and inspection of the work via cash or bank transfer in OMR.
              </p>
            </>
          )}
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-[#0B5ED7] text-white rounded-xl text-xs font-bold"
          >
            {isAr ? 'إغلاق' : 'Close'}
          </button>
        </div>

      </div>
    </div>
  );
};
