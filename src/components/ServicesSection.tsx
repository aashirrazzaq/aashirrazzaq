import React, { useState } from 'react';
import {
  Droplet, Wrench, Bath, Utensils, Activity, Container, Flame, Zap,
  Cpu, Plug, ShieldAlert, Lightbulb, Wind, Search, ZapOff, Building2, Store,
  CheckCircle2, Clock, MessageCircle, Phone, ArrowUpRight, X, Filter
} from 'lucide-react';
import { SERVICES_LIST, BUSINESS_INFO } from '../data/businessData';
import { ServiceItem, ServiceCategory } from '../types';

interface ServicesSectionProps {
  currentLang: 'en' | 'ar';
  onOpenEstimator: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ currentLang, onOpenEstimator }) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const isAr = currentLang === 'ar';
  const cleanPhone = BUSINESS_INFO.phone.replace(/\s+/g, '');

  // Dynamic Lucide Icon Mapper
  const renderIcon = (iconName: string, className = "w-6 h-6") => {
    switch (iconName) {
      case 'Droplet': return <Droplet className={className} />;
      case 'Wrench': return <Wrench className={className} />;
      case 'Bath': return <Bath className={className} />;
      case 'Utensils': return <Utensils className={className} />;
      case 'Activity': return <Activity className={className} />;
      case 'Container': return <Container className={className} />;
      case 'Flame': return <Flame className={className} />;
      case 'Zap': return <Zap className={className} />;
      case 'Cpu': return <Cpu className={className} />;
      case 'Plug': return <Plug className={className} />;
      case 'ShieldAlert': return <ShieldAlert className={className} />;
      case 'Lightbulb': return <Lightbulb className={className} />;
      case 'Wind': return <Wind className={className} />;
      case 'Search': return <Search className={className} />;
      case 'ZapOff': return <ZapOff className={className} />;
      case 'Building2': return <Building2 className={className} />;
      case 'Store': return <Store className={className} />;
      default: return <Wrench className={className} />;
    }
  };

  const filteredServices = SERVICES_LIST.filter(service => {
    const matchesCategory = activeCategory === 'all' || service.category === activeCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = !q ||
      service.title.toLowerCase().includes(q) ||
      service.titleAr.includes(q) ||
      service.description.toLowerCase().includes(q) ||
      service.highlights.some(h => h.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  const getWaLinkForService = (service: ServiceItem) => {
    const text = isAr
      ? `مرحباً أخ عاشر، أحتاج خدمة (${service.titleAr}) بصلالة. يرجى التواصل معي.`
      : `Hello Aashir, I need assistance with (${service.title}) in Salalah.`;
    return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="services" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-[#0B5ED7] text-xs font-bold uppercase tracking-wider">
            <Wrench className="w-3.5 h-3.5" />
            <span>{isAr ? 'الخدمات الشاملة' : 'Professional Services'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {isAr ? 'خدمات السباكة والكهرباء في صلالة' : 'Plumbing & Electrical Services in Salalah'}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            {isAr
              ? 'حلول صيانة متكاملة للمنازل، الفلل، الشقق، الفنادق، والمطاعم بأسعار مناسبة وضمان 90 يوماً.'
              : 'Complete plumbing, electrical, and commercial maintenance solutions tailored for Salalah homes, villas, and businesses.'}
          </p>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#0B5ED7] text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {isAr ? 'الكل' : 'All Services'} ({SERVICES_LIST.length})
            </button>
            <button
              onClick={() => setActiveCategory('plumbing')}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeCategory === 'plumbing'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-blue-50 text-blue-800 hover:bg-blue-100'
              }`}
            >
              <Droplet className="w-4 h-4 text-sky-500" />
              <span>{isAr ? 'سباكة' : 'Plumbing'}</span>
            </button>
            <button
              onClick={() => setActiveCategory('electrical')}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeCategory === 'electrical'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
              }`}
            >
              <Zap className="w-4 h-4 text-amber-500" />
              <span>{isAr ? 'كهرباء' : 'Electrical'}</span>
            </button>
            <button
              onClick={() => setActiveCategory('commercial')}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeCategory === 'commercial'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
              }`}
            >
              <Building2 className="w-4 h-4 text-indigo-400" />
              <span>{isAr ? 'تجارية وسنوية' : 'Commercial & AMC'}</span>
            </button>
          </div>

          {/* Search Bar Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isAr ? 'ابحث عن خدمة...' : 'Search service...'}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-[#0B5ED7] focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>

        {/* Services Cards Grid */}
        {filteredServices.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-3">
            <Filter className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800">
              {isAr ? 'لم نجد خدمات تطابق بحثك' : 'No services match your search'}
            </h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              {isAr
                ? 'اتصل بالأخ عاشر رزاق مباشر للحصول على مساعدة فورية لأي مشكلة سباكة أو كهرباء.'
                : 'Contact Aashir Razzaq directly for any custom plumbing or electrical work.'}
            </p>
            <a
              href={`tel:${cleanPhone}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B5ED7] text-white rounded-xl text-xs font-bold"
            >
              <Phone className="w-4 h-4" />
              <span>{isAr ? 'اتصل بنا مباشرة' : 'Call Directly'}</span>
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => {
              const isPlumbing = service.category === 'plumbing';
              const isElectrical = service.category === 'electrical';

              return (
                <div
                  key={service.id}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
                >
                  {/* Category Accent Stripe */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-1.5 ${
                      isPlumbing ? 'bg-blue-600' : isElectrical ? 'bg-amber-500' : 'bg-slate-900'
                    }`}
                  ></div>

                  <div>
                    {/* Top Row: Icon & Badges */}
                    <div className="flex items-start justify-between gap-3 mb-4 pt-1">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${
                          isPlumbing
                            ? 'bg-blue-50 text-blue-600'
                            : isElectrical
                            ? 'bg-amber-50 text-amber-600'
                            : 'bg-slate-100 text-slate-800'
                        }`}
                      >
                        {renderIcon(service.iconName, 'w-6 h-6')}
                      </div>

                      <div className="flex flex-wrap items-center justify-end gap-1.5">
                        {service.popular && (
                          <span className="px-2.5 py-1 bg-amber-100 text-amber-800 text-[10px] font-extrabold rounded-full">
                            {isAr ? 'شائع جداً' : 'Popular'}
                          </span>
                        )}
                        {service.emergencyAvailable && (
                          <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded-full flex items-center gap-1">
                            <Zap className="w-3 h-3 fill-emerald-600" />
                            <span>{isAr ? 'طوارئ 24/7' : '24/7 Emergency'}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-[#0B5ED7] transition-colors mb-2">
                      {isAr ? service.titleAr : service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-slate-600 text-xs sm:text-sm line-clamp-3 mb-4 leading-relaxed">
                      {isAr ? service.descriptionAr : service.description}
                    </p>

                    {/* Highlights List */}
                    <ul className="space-y-1.5 mb-6">
                      {service.highlights.slice(0, 3).map((hl, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Bottom CTA Actions */}
                  <div className="pt-4 border-t border-slate-100 space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                      <span className="flex items-center gap-1 font-medium">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {service.estimatedTime}
                      </span>
                      <button
                        onClick={() => setSelectedService(service)}
                        className="text-[#0B5ED7] font-bold hover:underline flex items-center gap-0.5 cursor-pointer"
                      >
                        <span>{isAr ? 'التفاصيل' : 'Details'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={getWaLinkForService(service)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
                        <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
                      </a>
                      <a
                        href={`tel:${cleanPhone}`}
                        className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#0B5ED7] hover:bg-[#084298] text-white rounded-xl text-xs font-bold transition-colors"
                      >
                        <Phone className="w-4 h-4" />
                        <span>{isAr ? 'اتصل الآن' : 'Call'}</span>
                      </a>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

        {/* Bottom Callout Banner */}
        <div className="mt-14 bg-gradient-to-r from-slate-900 to-slate-800 text-white p-8 sm:p-10 rounded-3xl border border-slate-700 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center lg:text-left">
            <h3 className="text-xl sm:text-2xl font-black">
              {isAr ? 'هل تحتاج خدمة خاصة أو استشارة مجانية بصلالة؟' : 'Need a custom service or instant free inspection?'}
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl">
              {isAr
                ? 'تواصل مع الفني الرئيسي عاشر رزاق للحصول على استشارة فورية على الواتساب أو اتصال مباشر.'
                : 'Contact master technician Aashir Razzaq directly for immediate phone guidance, free quote, or site visit.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              onClick={onOpenEstimator}
              className="px-6 py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm rounded-2xl shadow-lg transition-transform hover:scale-105 cursor-pointer"
            >
              {isAr ? 'احسب التكلفة الفورية' : 'Calculate Instant Cost'}
            </button>
            <a
              href={`tel:${cleanPhone}`}
              className="px-6 py-3.5 bg-[#0B5ED7] hover:bg-[#084298] text-white font-extrabold text-xs sm:text-sm rounded-2xl shadow-lg transition-transform hover:scale-105"
            >
              +968 7999 5402
            </a>
          </div>
        </div>

      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 relative shadow-2xl border border-slate-200">
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-[#0B5ED7] flex items-center justify-center">
                {renderIcon(selectedService.iconName, 'w-6 h-6')}
              </div>
              <div>
                <span className="text-xs font-bold text-[#0B5ED7] uppercase tracking-wider">
                  {selectedService.category} Service
                </span>
                <h3 className="text-xl font-black text-slate-900">
                  {isAr ? selectedService.titleAr : selectedService.title}
                </h3>
              </div>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed">
              {isAr ? selectedService.descriptionAr : selectedService.description}
            </p>

            <div className="space-y-2">
              <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
                {isAr ? 'مميزات وركائز الخدمة:' : 'Key Service Highlights:'}
              </h4>
              <div className="grid grid-cols-1 gap-2">
                {selectedService.highlights.map((hl, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 bg-blue-50/60 p-3 rounded-xl border border-blue-100">
              <span className="font-semibold">{isAr ? 'وقت الإنجاز المتوقع:' : 'Estimated Time:'}</span>
              <span className="font-extrabold text-[#0B5ED7]">{selectedService.estimatedTime}</span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href={getWaLinkForService(selectedService)}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
                <span>{isAr ? 'طلب عبر واتساب' : 'Request via WhatsApp'}</span>
              </a>
              <a
                href={`tel:${cleanPhone}`}
                className="py-3 px-4 bg-[#0B5ED7] hover:bg-[#084298] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{isAr ? 'اتصل الآن' : 'Call +968 7999 5402'}</span>
              </a>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
