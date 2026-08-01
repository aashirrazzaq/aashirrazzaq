import React from 'react';
import { AlertCircle, Home, Phone, Wrench } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

interface NotFoundViewProps {
  currentLang: 'en' | 'ar';
  onGoHome: () => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({ currentLang, onGoHome }) => {
  const isAr = currentLang === 'ar';
  const cleanPhone = BUSINESS_INFO.phone.replace(/\s+/g, '');

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6 bg-slate-50">
      <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-xl max-w-lg w-full text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto shadow-md">
          <AlertCircle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold text-[#0B5ED7] uppercase tracking-wider font-mono">
            404 ERROR
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            {isAr ? 'الصفحة غير موجودة' : 'Page Not Found'}
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm">
            {isAr
              ? 'يبدو أن الرابط الذي حاولت الوصول إليه غير متوفر. يمكنك العودة إلى الصفحة الرئيسية أو الاتصال المباشر بنا.'
              : 'The page you are looking for does not exist or has been moved. You can return to home or call us directly.'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={onGoHome}
            className="w-full sm:w-auto px-6 py-3 bg-[#0B5ED7] hover:bg-[#084298] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-md"
          >
            <Home className="w-4 h-4" />
            <span>{isAr ? 'العودة للرئيسية' : 'Back to Home'}</span>
          </button>

          <a
            href={`tel:${cleanPhone}`}
            className="w-full sm:w-auto px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-md"
          >
            <Phone className="w-4 h-4 text-amber-400" />
            <span>+968 9363 4799</span>
          </a>
        </div>
      </div>
    </div>
  );
};
