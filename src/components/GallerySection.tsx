import React, { useState } from 'react';
import { Image as ImageIcon, Maximize2, X, MapPin, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { GALLERY_ITEMS, BUSINESS_INFO } from '../data/businessData';
import { GalleryItem } from '../types';

interface GallerySectionProps {
  currentLang: 'en' | 'ar';
}

export const GallerySection: React.FC<GallerySectionProps> = ({ currentLang }) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const isAr = currentLang === 'ar';
  const cleanPhone = BUSINESS_INFO.phone.replace(/\s+/g, '');

  const categories = [
    { id: 'all', label: isAr ? 'الكل' : 'All Projects' },
    { id: 'bathroom', label: isAr ? 'سباكة الحمامات' : 'Bathroom' },
    { id: 'kitchen', label: isAr ? 'المطابخ' : 'Kitchen' },
    { id: 'electrical_panel', label: isAr ? 'طبلون الكهرباء' : 'Electrical Panel' },
    { id: 'lighting', label: isAr ? 'تركيب الإضاءة' : 'Lighting' },
    { id: 'pipe_repair', label: isAr ? 'إصلاح التسربات' : 'Pipe Repair' },
    { id: 'water_heater', label: isAr ? 'المضخات والسخانات' : 'Water Heater & Pump' },
    { id: 'commercial', label: isAr ? 'أعمال تجارية' : 'Commercial' },
    { id: 'residential', label: isAr ? 'سكني وفيلا' : 'Residential' },
  ];

  const filteredItems = selectedFilter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedFilter);

  return (
    <section id="gallery" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-[#0B5ED7] text-xs font-bold uppercase tracking-wider">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>{isAr ? 'معرض الصور والمشاريع' : 'Project Gallery'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {isAr ? 'معرض أعمالنا بصلالة ومحافظة ظفار' : 'Our Real Maintenance Work in Salalah'}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            {isAr
              ? 'تصفح عينات حقيقية من مشاريع تركيب السباكة، تمديدات الكهرباء، لوحات المفاتيح، والإضاءات في الفلل والمنازل.'
              : 'Explore our portfolio of recent plumbing, electrical panel reorganization, and commercial installations in Dhofar.'}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedFilter(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedFilter === cat.id
                  ? 'bg-[#0B5ED7] text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry / Grid Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="group relative rounded-2xl overflow-hidden bg-slate-900 shadow-md cursor-pointer border border-slate-200 hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity flex flex-col justify-end p-5">
                <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-blue-600 text-white w-fit mb-2">
                  {item.categoryLabel}
                </span>

                <h3 className="text-sm font-bold text-white leading-tight line-clamp-2 mb-1">
                  {item.title}
                </h3>

                <div className="flex items-center justify-between text-[11px] text-slate-300">
                  <span className="flex items-center gap-1 text-slate-300 font-medium">
                    <MapPin className="w-3 h-3 text-amber-400" />
                    {item.location}
                  </span>
                  <span className="p-1 rounded-lg bg-white/20 text-white backdrop-blur-md">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative text-white">
            
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-20 p-2.5 bg-slate-800/80 hover:bg-slate-700 text-white rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-7 bg-black">
                <img
                  src={lightboxItem.imageUrl}
                  alt={lightboxItem.title}
                  className="w-full h-72 md:h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="md:col-span-5 p-6 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-blue-600/30 text-blue-400 border border-blue-500/30">
                    {lightboxItem.categoryLabel}
                  </span>

                  <h3 className="text-xl font-extrabold leading-snug">
                    {lightboxItem.title}
                  </h3>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {lightboxItem.description}
                  </p>

                  <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
                    <MapPin className="w-4 h-4" />
                    <span>{lightboxItem.location}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 space-y-2">
                  <a
                    href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                      `Hello Aashir, I saw your project (${lightboxItem.title}) and would like similar work in Salalah.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
                    <span>{isAr ? 'طلب نفس هذا العمل على الواتساب' : 'Request Similar Work on WhatsApp'}</span>
                  </a>

                  <a
                    href={`tel:${cleanPhone}`}
                    className="w-full py-2.5 px-4 bg-[#0B5ED7] hover:bg-[#084298] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{isAr ? 'اتصل المباشر' : 'Call +968 7999 5402'}</span>
                  </a>
                </div>

              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
