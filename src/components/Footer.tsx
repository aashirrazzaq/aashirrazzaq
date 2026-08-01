import React from 'react';
import { Phone, MessageCircle, MapPin, Wrench, Zap, Heart, Shield, ChevronUp } from 'lucide-react';
import { BUSINESS_INFO, SERVICES_LIST } from '../data/businessData';

interface FooterProps {
  currentLang: 'en' | 'ar';
  onNavigate: (sectionId: string) => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  onOpenAdmin: () => void;
  onScrollTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  currentLang,
  onNavigate,
  onOpenPrivacy,
  onOpenTerms,
  onOpenAdmin,
  onScrollTop
}) => {
  const isAr = currentLang === 'ar';
  const cleanPhone = BUSINESS_INFO.phone.replace(/\s+/g, '');

  const waUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    isAr ? 'سلام عليكم أخ عاشر، تواصل معك من الموقع الإلكتروني.' : 'Hello Aashir, contacting you from your website.'
  )}`;

  const keywords = [
    'Plumber in Salalah', 'Electrician in Salalah', 'Emergency Plumber Oman',
    'Emergency Electrician Oman', 'Pipe Repair Salalah', 'Electrical Repair Salalah',
    'Bathroom Plumbing Salalah', 'Home Maintenance Salalah', 'Water Leak Repair Oman',
    'Electrician Near Me', 'Plumber Near Me', 'Water Pump Salalah'
  ];

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs pt-16 pb-12 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0B5ED7] to-[#0D6EFD] text-white flex items-center justify-center font-extrabold text-base">
                AR
              </div>
              <div>
                <div className="text-white font-extrabold text-base tracking-tight">
                  Aashir Razzaq
                </div>
                <div className="text-[11px] text-[#0B5ED7] font-semibold">
                  {isAr ? 'خدمات السباكة والكهرباء صلالة' : 'Plumbing & Electrical Services'}
                </div>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed">
              {isAr
                ? 'مؤسسة صيانة متخصصة في خدمات السباكة والكهرباء بالمنازل والفلل والمباني التجارية بصلالة، ظفار. استجابة طوارئ على مدار 24 ساعة وضمان 90 يوماً.'
                : 'Licensed plumbing and electrical maintenance services across Salalah, Dhofar, Oman. Fast 20-35 min emergency response, transparent pricing, and 90-day warranty.'}
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600 hover:text-white border border-emerald-500/30 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              <a
                href={`tel:${cleanPhone}`}
                className="w-9 h-9 rounded-xl bg-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white border border-blue-500/30 flex items-center justify-center transition-colors"
                aria-label="Call Now"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">
              {isAr ? 'روابط سريعة' : 'Quick Links'}
            </h4>
            <ul className="space-y-2 font-medium">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-blue-400 transition-colors cursor-pointer">
                  {isAr ? 'الرئيسية' : 'Home'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-blue-400 transition-colors cursor-pointer">
                  {isAr ? 'جميع الخدمات' : 'Services'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('why-us')} className="hover:text-blue-400 transition-colors cursor-pointer">
                  {isAr ? 'لماذا تختارنا' : 'Why Choose Us'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-blue-400 transition-colors cursor-pointer">
                  {isAr ? 'عن الشركة' : 'About Us'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('gallery')} className="hover:text-blue-400 transition-colors cursor-pointer">
                  {isAr ? 'معرض الصور' : 'Gallery'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('faqs')} className="hover:text-blue-400 transition-colors cursor-pointer">
                  {isAr ? 'الأسئلة الشائعة' : 'FAQs'}
                </button>
              </li>
              <li>
                <button onClick={onOpenAdmin} className="text-amber-400 hover:text-amber-300 font-bold transition-colors cursor-pointer flex items-center gap-1">
                  <span>🔒 {isAr ? 'لوحة التحكم' : 'Admin Portal'}</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Major Services (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">
              {isAr ? 'أبرز الخدمات' : 'Featured Services'}
            </h4>
            <ul className="space-y-2 font-medium">
              {SERVICES_LIST.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <button onClick={() => onNavigate('services')} className="hover:text-blue-400 transition-colors cursor-pointer flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    <span>{isAr ? s.titleAr : s.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Direct Info (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">
              {isAr ? 'التواصل بصلالة' : 'Contact Salalah'}
            </h4>
            <div className="space-y-2 text-xs">
              <div className="text-slate-300 font-semibold">{BUSINESS_INFO.owner}</div>
              <div>
                <a href={`tel:${cleanPhone}`} className="text-amber-400 font-mono font-bold text-sm hover:underline" dir="ltr">
                  +968 7999 5402
                </a>
              </div>
              <div className="text-slate-400 leading-relaxed">
                {isAr ? 'صلالة، السعادة، محافظة ظفار، سلطنة عمان' : 'Salalah, Saadah, Dhofar, Sultanate of Oman'}
              </div>
              <div className="text-emerald-400 font-bold">
                {isAr ? 'طوارئ 24/7 متوفر' : '24/7 Emergency Response'}
              </div>
            </div>
          </div>

        </div>

        {/* SEO Keywords Tag Cloud */}
        <div className="pt-8 border-t border-slate-900 space-y-2">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            {isAr ? 'كلمات البحث المفتاحية:' : 'Popular Search Topics:'}
          </div>
          <div className="flex flex-wrap gap-1.5 text-[11px] text-slate-400">
            {keywords.map((kw, i) => (
              <span key={i} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                {kw}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <div>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. All Rights Reserved. Salalah, Oman.
          </div>

          <div className="flex items-center gap-4 font-semibold">
            <button onClick={onOpenPrivacy} className="hover:text-white transition-colors cursor-pointer">
              {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
            </button>
            <span>•</span>
            <button onClick={onOpenTerms} className="hover:text-white transition-colors cursor-pointer">
              {isAr ? 'الشروط والأحكام' : 'Terms & Conditions'}
            </button>
            <span>•</span>
            <button onClick={onOpenAdmin} className="text-slate-400 hover:text-amber-400 transition-colors cursor-pointer flex items-center gap-1">
              <span>{isAr ? 'دخول الإدارة' : 'Admin'}</span>
            </button>
            <span>•</span>
            <button
              onClick={onScrollTop}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white transition-colors cursor-pointer flex items-center gap-1"
              title="Back to Top"
            >
              <ChevronUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
