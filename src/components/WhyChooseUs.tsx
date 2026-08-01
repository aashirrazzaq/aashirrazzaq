import React from 'react';
import { Award, DollarSign, Clock, PhoneCall, Sparkles, CheckCircle2, ShieldCheck, Shield, MapPin, ThumbsUp } from 'lucide-react';
import { WHY_CHOOSE_US, BUSINESS_INFO } from '../data/businessData';

interface WhyChooseUsProps {
  currentLang: 'en' | 'ar';
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ currentLang }) => {
  const isAr = currentLang === 'ar';

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award': return <Award className="w-6 h-6 text-[#0B5ED7]" />;
      case 'DollarSign': return <DollarSign className="w-6 h-6 text-emerald-600" />;
      case 'Clock': return <Clock className="w-6 h-6 text-amber-500" />;
      case 'PhoneCall': return <PhoneCall className="w-6 h-6 text-red-500" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-sky-500" />;
      case 'CheckCircle2': return <CheckCircle2 className="w-6 h-6 text-indigo-600" />;
      default: return <ShieldCheck className="w-6 h-6 text-[#0B5ED7]" />;
    }
  };

  const extraCards = [
    {
      title: 'Quality Materials Only',
      titleAr: 'مواد وقطع غيار أصلية',
      desc: 'We only use original Oman-approved PPR pipes, copper cables, and Schneider/ABB circuit breakers.',
      icon: <Shield className="w-6 h-6 text-blue-600" />,
      metric: 'Original Parts'
    },
    {
      title: 'Clean Workmanship',
      titleAr: 'نظافة كاملة بعد الانتهاء',
      desc: 'No messy debris or water puddles left behind. We respect your clean home environment.',
      icon: <Sparkles className="w-6 h-6 text-teal-600" />,
      metric: 'Clean Finish'
    },
    {
      title: 'Available Across Salalah & Dhofar',
      titleAr: 'تغطية شاملة لجميع أحياء صلالة',
      desc: 'From Saadah and Awqad to Al Dahariz, Hafa, and New Salalah — we come to your exact location.',
      icon: <MapPin className="w-6 h-6 text-purple-600" />,
      metric: 'All Dhofar'
    }
  ];

  return (
    <section id="why-us" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-[#0B5ED7] text-xs font-bold uppercase tracking-wider">
            <ThumbsUp className="w-3.5 h-3.5" />
            <span>{isAr ? 'لماذا تختارنا بصلالة؟' : 'Why Choose Us'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {isAr
              ? 'الخيارات الأفضل لصيانة السباكة والكهرباء في ظفار'
              : 'The Trusted Maintenance Partner in Salalah'}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            {isAr
              ? 'نلتزم بالاحترافية العالية، السرعة في الاستجابة، والأسعار المناسبة للجميع دون أي تكاليف خفية.'
              : 'Built on 12+ years of honest craft, rapid response times, and total customer satisfaction across Salalah.'}
          </p>
        </div>

        {/* 9 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.id}
              className="bg-slate-50 rounded-2xl p-7 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-13 h-13 rounded-2xl bg-white shadow-md flex items-center justify-center border border-slate-100 group-hover:scale-110 transition-transform">
                    {renderIcon(item.icon)}
                  </div>
                  <span className="text-[11px] font-extrabold px-3 py-1 rounded-full bg-blue-100 text-[#0B5ED7]">
                    {item.metric}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-slate-900 mb-2 group-hover:text-[#0B5ED7] transition-colors">
                  {isAr ? item.titleAr : item.title}
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {isAr ? item.desc : item.desc}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-slate-200/60 flex items-center gap-2 text-xs font-semibold text-emerald-600">
                <CheckCircle2 className="w-4 h-4" />
                <span>{isAr ? 'خدمة مضمونة 100%' : 'Guaranteed Quality'}</span>
              </div>
            </div>
          ))}

          {/* Extra 3 Cards for Quality, Cleanliness & Location */}
          {extraCards.map((ec, idx) => (
            <div
              key={idx}
              className="bg-slate-50 rounded-2xl p-7 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-13 h-13 rounded-2xl bg-white shadow-md flex items-center justify-center border border-slate-100 group-hover:scale-110 transition-transform">
                    {ec.icon}
                  </div>
                  <span className="text-[11px] font-extrabold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
                    {ec.metric}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-slate-900 mb-2 group-hover:text-[#0B5ED7] transition-colors">
                  {isAr ? ec.titleAr : ec.title}
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {ec.desc}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-slate-200/60 flex items-center gap-2 text-xs font-semibold text-emerald-600">
                <CheckCircle2 className="w-4 h-4" />
                <span>{isAr ? 'معايير جودة عالية' : 'Verified Standard'}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
