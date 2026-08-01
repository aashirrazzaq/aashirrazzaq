import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, ShieldCheck, Lock, Calculator, ChevronRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

interface NavbarProps {
  currentLang: 'en' | 'ar';
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenEstimator: () => void;
  onOpenAdmin: () => void;
  profileImage: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentLang,
  activeSection,
  onNavigate,
  onOpenEstimator,
  onOpenAdmin,
  profileImage
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isAr = currentLang === 'ar';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: isAr ? 'الرئيسية' : 'Home' },
    { id: 'services', label: isAr ? 'الخدمات' : 'Services' },
    { id: 'why-us', label: isAr ? 'لماذا نحن' : 'Why Choose Us' },
    { id: 'about', label: isAr ? 'عن الشركة' : 'About Us' },
    { id: 'gallery', label: isAr ? 'معرض الأعمال' : 'Gallery' },
    { id: 'testimonials', label: isAr ? 'آراء العملاء' : 'Testimonials' },
    { id: 'areas', label: isAr ? 'مناطق الخدمة' : 'Service Areas' },
    { id: 'faqs', label: isAr ? 'الأسئلة الشائعة' : 'FAQs' },
    { id: 'contact', label: isAr ? 'اتصل بنا' : 'Contact' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  const cleanPhone = BUSINESS_INFO.phone.replace(/\s+/g, '');
  const waUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    isAr
      ? 'مرحباً أخ عاشر، أرغب في الاستفسار عن خدمات السباكة والكهرباء بصلالة.'
      : 'Hello Aashir, I need professional plumbing or electrical service in Salalah.'
  )}`;

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-slate-100'
          : 'bg-white py-4 border-b border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand Logo with Aashir's Photo */}
        <button
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-3 text-left cursor-pointer group"
        >
          <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-[#0B5ED7] shadow-md group-hover:scale-105 transition-transform shrink-0">
            <img src={profileImage} alt="Aashir Razzaq" className="w-full h-full object-cover object-top" />
          </div>
          <div>
            <div className="font-extrabold text-slate-900 text-base sm:text-lg tracking-tight leading-tight group-hover:text-[#0B5ED7] transition-colors">
              Aashir Razzaq
            </div>
            <div className="text-xs font-semibold text-[#0B5ED7] flex items-center gap-1">
              <span>{isAr ? 'خدمات السباكة والكهرباء صلالة' : 'Plumbing & Electrical Salalah'}</span>
            </div>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-1 bg-slate-50/80 p-1 rounded-full border border-slate-200/60">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleLinkClick(item.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0B5ED7] text-white shadow-sm'
                    : 'text-slate-700 hover:text-[#0B5ED7] hover:bg-slate-200/50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-2">
          {/* Cost Estimator Button */}
          <button
            onClick={onOpenEstimator}
            className="flex items-center gap-1.5 text-xs font-bold px-3 py-2 bg-amber-50 text-amber-900 hover:bg-amber-100 border border-amber-200 rounded-xl transition-colors cursor-pointer"
          >
            <Calculator className="w-4 h-4 text-amber-600" />
            <span>{isAr ? 'حاسبة السعر' : 'Get Estimate'}</span>
          </button>

          {/* WhatsApp Action */}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm hover:shadow-emerald-600/20 transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
            <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
          </a>

          {/* Call Action */}
          <a
            href={`tel:${cleanPhone}`}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#0B5ED7] hover:bg-[#084298] text-white rounded-xl text-xs font-bold shadow-md shadow-blue-600/20 hover:shadow-blue-600/30 transition-all"
          >
            <Phone className="w-4 h-4 animate-pulse" />
            <span>{isAr ? 'اتصل الآن' : 'Call Now'}</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex xl:hidden items-center gap-2">
          <a
            href={`tel:${cleanPhone}`}
            className="p-2.5 bg-[#0B5ED7] text-white rounded-xl shadow-sm"
            aria-label="Call Now"
          >
            <Phone className="w-4 h-4" />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 shadow-xl animate-in fade-in duration-200">
          <div className="grid grid-cols-2 gap-2 mb-4">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEstimator();
              }}
              className="flex items-center justify-center gap-2 py-2.5 bg-amber-50 text-amber-900 border border-amber-200 rounded-xl text-xs font-bold"
            >
              <Calculator className="w-4 h-4 text-amber-600" />
              <span>{isAr ? 'حاسبة التكلفة' : 'Cost Calculator'}</span>
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold"
            >
              <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
              <span>{isAr ? 'واتساب مباشر' : 'WhatsApp Us'}</span>
            </a>
          </div>

          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleLinkClick(item.id)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors text-left ${
                    isActive
                      ? 'bg-blue-50 text-[#0B5ED7]'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              );
            })}
          </nav>

          <div className="mt-4 pt-4 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-500 mb-2">
              {isAr ? 'اتصل المباشر بأخينا عاشر رزاق بصلالة:' : 'Direct Contact with Aashir Razzaq in Salalah:'}
            </p>
            <a
              href={`tel:${cleanPhone}`}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#0B5ED7] text-white rounded-xl text-sm font-bold shadow-md w-full justify-center"
            >
              <Phone className="w-4 h-4" />
              <span dir="ltr">{BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
