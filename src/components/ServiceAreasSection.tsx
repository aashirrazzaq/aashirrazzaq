import React from 'react';
import { MapPin, Clock, Phone, CheckCircle2, ShieldCheck, Navigation } from 'lucide-react';
import { SERVICE_AREAS, BUSINESS_INFO } from '../data/businessData';

interface ServiceAreasSectionProps {
  currentLang: 'en' | 'ar';
}

export const ServiceAreasSection: React.FC<ServiceAreasSectionProps> = ({ currentLang }) => {
  const isAr = currentLang === 'ar';
  const cleanPhone = BUSINESS_INFO.phone.replace(/\s+/g, '');

  return (
    <section id="areas" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-[#0B5ED7] text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5" />
            <span>{isAr ? 'تغطية مناطق صلالة وظفار' : 'Dhofar Service Coverage'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {isAr ? 'نخدم جميع أحياء صلالة والمناطق المجاورة' : 'Available Across Salalah & Surrounding Neighborhoods'}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            {isAr
              ? 'وحدات صيانة متنقلة ومجهزة بالكامل بقطع الغيار والمعدات الرقمية للوصول السريع إلى موقعك.'
              : 'Our mobile maintenance vans are strategically stationed across Dhofar for sub-30 minute emergency dispatch.'}
          </p>
        </div>

        {/* Neighborhood Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_AREAS.map((area, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#0B5ED7] flex items-center justify-center font-bold">
                      <Navigation className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-[#0B5ED7] transition-colors">
                      {isAr ? area.nameAr : area.name}
                    </h3>
                  </div>

                  <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                    <Clock className="w-3 h-3 text-emerald-600" />
                    <span>{area.avgResponseTime}</span>
                  </span>
                </div>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {area.description}
                </p>

                {/* Popular Services Tags */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    {isAr ? 'أبرز الخدمات المطلوبة بالمنطقة:' : 'Frequently Requested:'}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {area.popularServices.map((ps, i) => (
                      <span
                        key={i}
                        className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700"
                      >
                        {ps}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Direct Dispatch CTA */}
              <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-emerald-600 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {isAr ? 'فني جاهز للتحرك' : 'Technician Ready'}
                </span>
                <a
                  href={`tel:${cleanPhone}`}
                  className="font-extrabold text-[#0B5ED7] hover:underline flex items-center gap-1"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{isAr ? 'طلب الفني' : 'Dispatch Now'}</span>
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Map Banner Mockup */}
        <div className="mt-12 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0B5ED7] to-[#0D6EFD] text-white flex items-center justify-center shrink-0 shadow-md">
              <MapPin className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-lg font-extrabold text-slate-900">
                {isAr ? 'هل موقعك في منطقة أخرى بظفار؟' : 'Located outside central Salalah?'}
              </h4>
              <p className="text-slate-600 text-xs sm:text-sm">
                {isAr
                  ? 'نحن نصل إلى طاقة، مرباط، ورزات، وطوي أعتير، وكافة مزارع وعقارات محافظة ظفار.'
                  : 'We also provide scheduled and emergency visits to Mirbat, Taqah, Razat, and surrounding farms.'}
              </p>
            </div>
          </div>
          <a
            href={`tel:${cleanPhone}`}
            className="px-6 py-3.5 bg-[#0B5ED7] hover:bg-[#084298] text-white rounded-2xl font-bold text-xs sm:text-sm shrink-0 shadow-md"
          >
            {isAr ? 'استفسر عن الوصول لموقعك' : 'Inquire Location Access'}
          </a>
        </div>

      </div>
    </section>
  );
};
