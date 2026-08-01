import React from 'react';
import { MessageSquare, ClipboardCheck, Wrench, ShieldCheck, ArrowRight, Phone } from 'lucide-react';
import { WORKFLOW_STEPS, BUSINESS_INFO } from '../data/businessData';

interface HowItWorksProps {
  currentLang: 'en' | 'ar';
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ currentLang }) => {
  const isAr = currentLang === 'ar';
  const cleanPhone = BUSINESS_INFO.phone.replace(/\s+/g, '');

  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageSquarePhone':
      case 'MessageSquare': return <MessageSquare className="w-7 h-7 text-white" />;
      case 'ClipboardCheck': return <ClipboardCheck className="w-7 h-7 text-white" />;
      case 'Wrench': return <Wrench className="w-7 h-7 text-white" />;
      case 'ShieldCheck': return <ShieldCheck className="w-7 h-7 text-white" />;
      default: return <Wrench className="w-7 h-7 text-white" />;
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800 text-blue-400 border border-slate-700 text-xs font-bold uppercase tracking-wider">
            <span>{isAr ? 'خطوات الخدمة الميسرة' : 'Simple 4-Step Process'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {isAr ? 'كيف نعمل لإنجاز صيانة منزلك بصلالة؟' : 'How It Works'}
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            {isAr
              ? 'أربع خطوات سريعة وواضحة من اللحظة التي تتصل بنا فيها حتى تسليم صيانة مضمونة ونظيفة.'
              : 'From your initial message to completed, leak-free, safe electrical execution.'}
          </p>
        </div>

        {/* 4 Steps Visual Workflow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {WORKFLOW_STEPS.map((item, index) => (
            <div key={item.step} className="relative group">
              
              {/* Card */}
              <div className="bg-slate-800/80 border border-slate-700/80 p-8 rounded-3xl backdrop-blur-md hover:border-blue-500/50 transition-all duration-300 h-full flex flex-col justify-between space-y-6">
                
                <div className="space-y-4">
                  {/* Step Number Badge & Icon */}
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0B5ED7] to-[#0D6EFD] flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
                      {getStepIcon(item.icon)}
                    </div>
                    <span className="text-3xl font-black text-slate-700 font-mono tracking-tighter">
                      STEP {item.step}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-extrabold text-white group-hover:text-blue-400 transition-colors">
                    {isAr ? item.titleAr : item.title}
                  </h3>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {isAr ? item.desc : item.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-700/60 text-xs text-amber-400 font-semibold flex items-center gap-1">
                  <span>{isAr ? 'استجابة سريعة' : 'Fast Turnaround'}</span>
                </div>

              </div>

              {/* Connecting Arrow for Desktop */}
              {index < WORKFLOW_STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 -translate-y-1/2 z-20 text-slate-600">
                  <ArrowRight className="w-6 h-6 text-blue-500" />
                </div>
              )}

            </div>
          ))}

        </div>

        {/* Call to action bar */}
        <div className="mt-14 text-center">
          <a
            href={`tel:${cleanPhone}`}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#0B5ED7] to-[#0D6EFD] hover:from-[#084298] hover:to-[#0B5ED7] text-white rounded-2xl font-bold text-base shadow-xl hover:scale-105 transition-all"
          >
            <Phone className="w-5 h-5 animate-bounce" />
            <span>{isAr ? 'ابدأ بالاتصال الآن +968 9363 4799' : 'Start Now — Call +968 9363 4799'}</span>
          </a>
        </div>

      </div>
    </section>
  );
};
