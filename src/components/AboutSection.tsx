import React from 'react';
import { ShieldCheck, Award, Users, CheckCircle2, HeartHandshake, Phone, MessageCircle, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';
import aashirImg from '../assets/images/aashir_original_face_1785592406601.jpg';

interface AboutSectionProps {
  currentLang: 'en' | 'ar';
  profileImage?: string;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ currentLang, profileImage }) => {
  const isAr = currentLang === 'ar';
  const displayImage = profileImage || aashirImg;
  const cleanPhone = BUSINESS_INFO.phone.replace(/\s+/g, '');

  const waUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    isAr ? 'مرحباً أخ عاشر رزاق، أود الاستفسار عن خدماتك.' : 'Hello Aashir Razzaq, I would like to inquire about your services.'
  )}`;

  const values = [
    { title: 'Professional Craftsmanship', titleAr: 'احترافية عالية', desc: 'Precision diagnostics and clean execution matching international safety codes.' },
    { title: 'Reliable 24/7 Response', titleAr: 'اعتمادية على مدار الساعة', desc: 'Always on call when emergencies strike in Salalah, day or night.' },
    { title: 'Honest & Fair Pricing', titleAr: 'أمانة وأسعار عادلة', desc: 'No false upsells or hidden costs. We present clear quotes before work begins.' },
    { title: 'Safe Work Protocol', titleAr: 'معايير أمان عالية', desc: 'Strict electrical safety, circuit isolation, and leak pressure testing.' }
  ];

  return (
    <section id="about" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Story & Highlights */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-[#0B5ED7] text-xs font-bold uppercase tracking-wider">
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>{isAr ? 'من نحن' : 'About Aashir Razzaq'}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug">
              {isAr ? (
                <>
                  شريكك الموثوق في <span className="text-[#0B5ED7]">السباكة والكهرباء</span> بصلالة وجميع مناطق ظفار
                </>
              ) : (
                <>
                  Your Trusted Partner for <span className="text-[#0B5ED7]">Plumbing & Electrical Maintenance</span> in Salalah
                </>
              )}
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {isAr
                ? 'يقود مؤسستنا الفني المباشر عاشر رزاق، بخبرة تمتد لأكثر من 12 عاماً في خدمة المنازل، الفلل، الشقق، والمؤسسات التجارية في صصلالة ومحافظة ظفار. نحن نؤمن بأن الخدمة الجيدة تبدأ بالأمانة والسرعة والاحترافية.'
                : 'Led by master technician Aashir Razzaq, our service is built on over 12 years of hands-on expertise serving homeowners, villa owners, hotels, and businesses across Salalah, Oman.'}
            </p>

            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              {isAr
                ? 'سواء كنت بحاجة إلى إصلاح تسرب مياه مفاجئ، تمديد كابلات كهربائية، تركيب سخانات أو مضخات، أو عقود صيانة للمطاعم والفنادق، فإننا نضمن لك عملاً نظيفاً وآمناً مع ضمان 90 يوماً.'
                : 'Whether you face an urgent pipe burst at 2 AM, need a full DB breaker box installation, water heater setup, or commercial maintenance retainers for your restaurant, we provide safe, clean, guaranteed workmanship.'}
            </p>

            {/* Core Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {values.map((v, i) => (
                <div key={i} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-1">
                  <div className="flex items-center gap-2 font-extrabold text-slate-900 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{isAr ? v.titleAr : v.title}</span>
                  </div>
                  <p className="text-slate-500 text-xs leading-normal pl-6">
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Contact Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href={`tel:${cleanPhone}`}
                className="px-6 py-3.5 bg-[#0B5ED7] hover:bg-[#084298] text-white rounded-2xl font-extrabold text-xs sm:text-sm shadow-md flex items-center gap-2 transition-transform hover:scale-105"
              >
                <Phone className="w-4 h-4" />
                <span>{isAr ? 'اتصل بأخينا عاشر: +968 7999 5402' : 'Call Aashir: +968 7999 5402'}</span>
              </a>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-extrabold text-xs sm:text-sm shadow-md flex items-center gap-2 transition-transform hover:scale-105"
              >
                <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
                <span>{isAr ? 'محادثة الواتساب' : 'WhatsApp Chat'}</span>
              </a>
            </div>

          </div>

          {/* Right Column: Visual Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6">
              
              <div className="relative rounded-2xl overflow-hidden shadow-md">
                <img
                  src={displayImage}
                  alt="Aashir Razzaq Master Plumber and Electrician Service in Salalah"
                  className="w-full h-80 object-cover object-top hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent flex items-end p-4">
                  <div className="text-white">
                    <div className="text-xs font-bold text-amber-400">{isAr ? 'صلالة، ظفار، سلطنة عمان' : 'Salalah, Dhofar, Oman'}</div>
                    <div className="text-lg font-black">{BUSINESS_INFO.owner} - {BUSINESS_INFO.name}</div>
                  </div>
                </div>
              </div>

              {/* Business Specs */}
              <div className="space-y-3 divide-y divide-slate-100 text-xs sm:text-sm">
                <div className="flex items-center justify-between pt-1 text-slate-700 font-semibold">
                  <span>{isAr ? 'صاحب العمل والفني:' : 'Lead Master Technician:'}</span>
                  <span className="font-extrabold text-[#0B5ED7]">{BUSINESS_INFO.owner}</span>
                </div>

                <div className="flex items-center justify-between pt-3 text-slate-700 font-semibold">
                  <span>{isAr ? 'تغطية المناطق:' : 'Service Coverage:'}</span>
                  <span className="font-extrabold text-slate-900">{isAr ? 'جميع مناطق صلالة وظفار' : 'All Salalah & Dhofar'}</span>
                </div>

                <div className="flex items-center justify-between pt-3 text-slate-700 font-semibold">
                  <span>{isAr ? 'ساعات العمل:' : 'Working Hours:'}</span>
                  <span className="font-extrabold text-emerald-600">{isAr ? '24 ساعة / 7 أيام طوارئ' : '24/7 Emergency On-Call'}</span>
                </div>

                <div className="flex items-center justify-between pt-3 text-slate-700 font-semibold">
                  <span>{isAr ? 'ضمان الخدمة:' : 'Service Warranty:'}</span>
                  <span className="font-extrabold text-amber-600">{isAr ? '90 يوماً ضمان صيانة' : '90 Days Guarantee'}</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
