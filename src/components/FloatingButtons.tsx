import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, ChevronUp, Calculator } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

interface FloatingButtonsProps {
  currentLang: 'en' | 'ar';
  onOpenEstimator: () => void;
}

export const FloatingButtons: React.FC<FloatingButtonsProps> = ({ currentLang, onOpenEstimator }) => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const isAr = currentLang === 'ar';

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cleanPhone = BUSINESS_INFO.phone.replace(/\s+/g, '');
  const waUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    isAr
      ? 'مرحباً أخ عاشر، أرغب في الاستفسار عن خدمة سباكة أو كهرباء بصلالة.'
      : 'Hello Aashir, I need plumbing or electrical assistance in Salalah.'
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
      
      {/* Back to Top */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="pointer-events-auto p-3.5 rounded-2xl bg-slate-900 text-white shadow-xl hover:bg-slate-800 transition-all hover:scale-110 border border-slate-700 cursor-pointer"
          aria-label="Back to top"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      {/* Floating Cost Calculator Trigger */}
      <button
        onClick={onOpenEstimator}
        className="pointer-events-auto flex items-center gap-2 px-4 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-2xl font-black text-xs shadow-xl border border-amber-300 transition-all hover:scale-105 cursor-pointer"
      >
        <Calculator className="w-4 h-4" />
        <span className="hidden sm:inline">{isAr ? 'حاسبة التكلفة' : 'Cost Estimator'}</span>
      </button>

      {/* Click-to-Call Float Button */}
      <a
        href={`tel:${cleanPhone}`}
        className="pointer-events-auto p-3.5 bg-[#0B5ED7] hover:bg-[#084298] text-white rounded-2xl shadow-xl transition-all hover:scale-110 flex items-center justify-center border border-blue-400/40"
        aria-label="Call Now"
        title={isAr ? 'اتصل بنا الآن +968 9363 4799' : 'Call +968 9363 4799'}
      >
        <Phone className="w-6 h-6 animate-pulse" />
      </a>

      {/* Floating WhatsApp Button with Pulsing Badge */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto relative p-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl transition-all hover:scale-110 flex items-center justify-center pulse-badge cursor-pointer"
        aria-label="WhatsApp"
        title={isAr ? 'محادثة الواتساب المباشرة' : 'Instant WhatsApp Chat'}
      >
        <MessageCircle className="w-7 h-7 fill-white text-emerald-600" />
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-white"></span>
      </a>

    </div>
  );
};
