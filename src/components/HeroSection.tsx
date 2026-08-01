import React from 'react';
import { Phone, MessageCircle, ShieldCheck, Clock, Award, Star, ArrowRight, CheckCircle2, Zap, Droplet } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';
import aashirImg from '../assets/images/aashir_original_face_1785592406601.jpg';

interface HeroSectionProps {
  currentLang: 'en' | 'ar';
  onOpenEstimator: () => void;
  onNavigateContact: () => void;
  profileImage?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  currentLang,
  onOpenEstimator,
  onNavigateContact,
  profileImage
}) => {
  const isAr = currentLang === 'ar';
  const displayImage = profileImage || aashirImg;
  const cleanPhone = BUSINESS_INFO.phone.replace(/\s+/g, '');

  const waUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    isAr
      ? 'سلام عليكم أخ عاشر رزاق، أحتاج خدمة سباكة/كهرباء عاجلة بصلالة.'
      : 'Hello Aashir Razzaq, I need immediate plumbing or electrical service in Salalah.'
  )}`;

  return (
    <section id="home" className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white overflow-hidden pt-8 pb-16 lg:py-24">
      {/* Subtle Background Pattern & Glow */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#0B5ED7]/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 -right-32 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text & Calls to Action */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Live Availability Badge */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 bg-slate-800/90 border border-slate-700/80 rounded-full px-4 py-1.5 text-xs text-slate-200 shadow-xl backdrop-blur-md">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="font-semibold">
                {isAr ? 'فني سباكة وكهرباء متوفر الآن بصلالة' : 'Licensed Plumber & Electrician On-Call in Salalah'}
              </span>
              <span className="hidden sm:inline text-slate-500">|</span>
              <span className="hidden sm:inline text-amber-400 font-bold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 inline" /> 20-35 Min Arrival
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
              {isAr ? (
                <>
                  خدمات السباكة والكهرباء <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-amber-300">الاحترافية بصلالة</span>
                </>
              ) : (
                <>
                  Professional Plumbing & Electrical Services in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-amber-300">Salalah</span>
                </>
              )}
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              {isAr
                ? 'خدمات صيانة منازل وفلل ومطاعم سريعة وموثوقة وبأسعار مناسبة في جميع مناطق صيانة صلالة ومحافظة ظفار. إصلاح التسربات، الكهرباء، والمضخات.'
                : 'Fast, Reliable & Affordable Home Maintenance Services Across Salalah, Oman. Water leaks, electrical wiring, water tanks, pumps, and emergency repairs.'}
            </p>

            {/* Prominent Phone Number Display */}
            <div className="inline-flex flex-col sm:flex-row items-center gap-3 p-3.5 bg-slate-800/80 border border-blue-500/30 rounded-2xl max-w-xl mx-auto lg:mx-0 backdrop-blur-md">
              <div className="flex items-center gap-2 text-slate-300 text-xs sm:text-sm font-semibold">
                <Phone className="w-4 h-4 text-[#0B5ED7]" />
                <span>{isAr ? 'خط الطوارئ والاستفسار المباشر:' : 'Direct Emergency Hotline:'}</span>
              </div>
              <a
                href={`tel:${cleanPhone}`}
                className="text-xl sm:text-2xl font-black text-amber-400 hover:text-amber-300 tracking-wider font-mono transition-colors"
                dir="ltr"
              >
                +968 7999 5402
              </a>
            </div>

            {/* CTA Buttons Grid */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              {/* Call Now */}
              <a
                href={`tel:${cleanPhone}`}
                className="w-full sm:w-auto px-7 py-4 bg-gradient-to-r from-[#0B5ED7] to-[#0D6EFD] hover:from-[#084298] hover:to-[#0B5ED7] text-white rounded-2xl font-bold text-sm sm:text-base shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
              >
                <Phone className="w-5 h-5" />
                <span>{isAr ? 'اتصل الآن' : 'Call Now'}</span>
              </a>

              {/* WhatsApp Now */}
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold text-sm sm:text-base shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
              >
                <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
                <span>{isAr ? 'واتساب مباشر' : 'WhatsApp Now'}</span>
              </a>

              {/* Get Free Quote / Calculator */}
              <button
                onClick={onOpenEstimator}
                className="w-full sm:w-auto px-6 py-4 bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 rounded-2xl font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <ShieldCheck className="w-5 h-5 text-amber-400" />
                <span>{isAr ? 'احسب التكلفة مجاناً' : 'Get Free Quote'}</span>
              </button>
            </div>

            {/* Trust Badges Bar */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-semibold text-slate-300 border-t border-slate-800/80">
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{isAr ? 'أسعار مناسبة ومعلنة' : 'Affordable Prices'}</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{isAr ? 'استجابة سريعة' : 'Fast Response'}</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{isAr ? 'ضمان 90 يوماً' : '90-Day Warranty'}</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{isAr ? 'تغطية صلالة وظفار' : 'Dhofar Coverage'}</span>
              </div>
            </div>

          </div>

          {/* Right Column: High Impact Professional Working Visual */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-800 bg-slate-800">
              {/* Main Image */}
              <img
                src={displayImage}
                alt="Aashir Razzaq - Master Plumber and Electrician in Salalah Oman"
                className="w-full h-[420px] sm:h-[480px] object-cover object-top hover:scale-105 transition-transform duration-700"
              />

              {/* Overlay Glass Badge 1: Owner Profile */}
              <div className="absolute top-4 left-4 right-4 sm:right-auto glass-dark p-3 rounded-2xl flex items-center gap-3 border border-white/10 shadow-lg">
                <div className="w-11 h-11 rounded-xl overflow-hidden border border-amber-400/50 shadow-md shrink-0">
                  <img src={displayImage} alt="Aashir Razzaq" className="w-full h-full object-cover object-top" />
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-400">{isAr ? 'صاحب العمل والفني الرئيسي' : 'Master Technician & Owner'}</div>
                  <div className="text-sm font-bold text-white">Aashir Razzaq</div>
                </div>
              </div>

              {/* Overlay Glass Badge 2: Floating Rating & Emergency */}
              <div className="absolute bottom-4 right-4 left-4 sm:left-auto glass-dark p-3.5 rounded-2xl border border-white/10 shadow-xl space-y-1">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                  <span className="text-xs font-bold text-white ml-1">4.9 / 5.0</span>
                </div>
                <div className="text-xs text-slate-300 font-medium">
                  {isAr ? 'أكثر من 3,500 عميل راضٍ في صلالة' : '3,500+ Satisfied Customers in Salalah'}
                </div>
              </div>
            </div>

            {/* Visual Decorative Accent Floating Cards */}
            <div className="hidden sm:flex absolute -bottom-6 -left-6 bg-slate-900 border border-slate-700 p-3.5 rounded-2xl shadow-2xl items-center gap-3 text-white">
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center">
                <Droplet className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-400">{isAr ? 'سباكة وتكثيف' : 'Plumbing Mastery'}</div>
                <div className="text-xs font-bold text-white">{isAr ? 'كشف تسربات ودينامو' : 'Leak Detection & Pumps'}</div>
              </div>
            </div>

            <div className="hidden sm:flex absolute -top-6 -right-6 bg-slate-900 border border-slate-700 p-3.5 rounded-2xl shadow-2xl items-center gap-3 text-white">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-400">{isAr ? 'كهرباء آمنة' : 'Electrical Safety'}</div>
                <div className="text-xs font-bold text-white">{isAr ? 'أسلاك وطبلون وقواطع' : 'Wiring & DB Breakers'}</div>
              </div>
            </div>

          </div>

        </div>

        {/* Counter Stats Grid */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-8 border-t border-slate-800">
          <div className="bg-slate-800/60 border border-slate-700/60 p-5 rounded-2xl text-center">
            <div className="text-2xl sm:text-3xl font-extrabold text-blue-400">12+</div>
            <div className="text-xs font-medium text-slate-300 mt-1">{isAr ? 'سنوات خبرة في عمان' : 'Years Experience in Oman'}</div>
          </div>
          <div className="bg-slate-800/60 border border-slate-700/60 p-5 rounded-2xl text-center">
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-400">3,500+</div>
            <div className="text-xs font-medium text-slate-300 mt-1">{isAr ? 'مهمة صيانة مكتملة' : 'Completed Maintenance Jobs'}</div>
          </div>
          <div className="bg-slate-800/60 border border-slate-700/60 p-5 rounded-2xl text-center">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">20-35</div>
            <div className="text-xs font-medium text-slate-300 mt-1">{isAr ? 'دقيقة متوسط الاستجابة' : 'Mins Avg Response Time'}</div>
          </div>
          <div className="bg-slate-800/60 border border-slate-700/60 p-5 rounded-2xl text-center">
            <div className="text-2xl sm:text-3xl font-extrabold text-sky-400">100%</div>
            <div className="text-xs font-medium text-slate-300 mt-1">{isAr ? 'ضمان رضا ورضا العملاء' : 'Satisfaction Guarantee'}</div>
          </div>
        </div>

      </div>
    </section>
  );
};
