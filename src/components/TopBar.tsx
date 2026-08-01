import React from 'react';
import { Phone, Clock, MapPin, Globe, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

interface TopBarProps {
  currentLang: 'en' | 'ar';
  onToggleLang: () => void;
  onOpenEstimator: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ currentLang, onToggleLang, onOpenEstimator }) => {
  const isAr = currentLang === 'ar';

  return (
    <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
        {/* Left Side: Emergency Status & Coverage */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
          <div className="flex items-center gap-1.5 font-medium text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-800/40">
            <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-badge"></span>
            <span>{isAr ? 'متوفر الآن بصلالة 24/7' : '24/7 Available in Salalah'}</span>
          </div>

          <div className="hidden sm:flex items-center gap-1 text-slate-400">
            <MapPin className="w-3.5 h-3.5 text-[#0B5ED7]" />
            <span>{isAr ? 'صلالة، السعادة، عوقد، الدهاريز ومحافظة ظفار' : 'Salalah, Saadah, Awqad, Dahariz & Dhofar'}</span>
          </div>

          <div className="hidden lg:flex items-center gap-1 text-slate-400">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>{isAr ? 'متوسط الوصول: 20-35 دقيقة' : 'Avg Arrival: 20-35 Mins'}</span>
          </div>
        </div>

        {/* Right Side: Quick Contact, Estimator & Language Switcher */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenEstimator}
            className="hidden sm:inline-flex items-center gap-1 text-[#FFC107] hover:text-amber-300 font-semibold transition-colors cursor-pointer"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{isAr ? 'حاسبة التكلفة الفورية' : 'Instant Cost Calculator'}</span>
          </button>

          <span className="hidden sm:inline text-slate-700">|</span>

          <a
            href={`tel:${BUSINESS_INFO.phone.replace(/\s+/g, '')}`}
            className="flex items-center gap-1.5 font-bold text-white hover:text-[#0D6EFD] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#0B5ED7]" />
            <span dir="ltr">{BUSINESS_INFO.phone}</span>
          </a>

          <span className="text-slate-700">|</span>

          {/* Language Toggle Button */}
          <button
            onClick={onToggleLang}
            className="flex items-center gap-1.5 px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-xs transition-colors cursor-pointer border border-slate-700"
            title={isAr ? 'Switch to English' : 'التحويل إلى العربية'}
          >
            <Globe className="w-3.5 h-3.5 text-sky-400" />
            <span className="font-semibold">{isAr ? 'English' : 'عربي'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
