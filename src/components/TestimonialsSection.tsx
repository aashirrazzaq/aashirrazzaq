import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2, MapPin, ThumbsUp } from 'lucide-react';
import { REVIEWS_LIST } from '../data/businessData';

interface TestimonialsSectionProps {
  currentLang: 'en' | 'ar';
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ currentLang }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const isAr = currentLang === 'ar';

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % REVIEWS_LIST.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + REVIEWS_LIST.length) % REVIEWS_LIST.length);
  };

  const activeReview = REVIEWS_LIST[currentIndex];

  return (
    <section id="testimonials" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800 text-amber-400 border border-slate-700 text-xs font-bold uppercase tracking-wider">
            <ThumbsUp className="w-3.5 h-3.5" />
            <span>{isAr ? 'آراء ورضا العملاء بصلالة' : 'Customer Reviews'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {isAr ? 'ماذا يقول منازل وأصحاب الفلل بصلالة عن خدماتنا؟' : 'What Our Clients in Salalah Say'}
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            {isAr
              ? 'تقييمات حقيقية من مواطنين ومقيمين وإدارات الفنادق والمطاعم في مختلف مناطق ظفار.'
              : 'Real feedback from homeowners, villa residents, and business managers across Dhofar.'}
          </p>
        </div>

        {/* Featured Slider Card */}
        <div className="max-w-4xl mx-auto bg-slate-800/90 border border-slate-700 p-8 sm:p-12 rounded-3xl shadow-2xl relative">
          
          <Quote className="w-16 h-16 text-blue-500/20 absolute top-6 right-6" />

          <div className="space-y-6">
            
            {/* Rating Stars */}
            <div className="flex items-center gap-1.5 text-amber-400">
              {[...Array(activeReview.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400" />
              ))}
              <span className="text-xs font-bold text-slate-300 ml-2">Verified Review</span>
            </div>

            {/* Comment */}
            <p className="text-lg sm:text-xl text-slate-100 font-medium leading-relaxed italic">
              "{isAr && activeReview.commentAr ? activeReview.commentAr : activeReview.comment}"
            </p>

            {/* Author Info */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-slate-700">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-lg font-bold text-white">{activeReview.name}</h4>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" title="Verified Customer" />
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-400 mt-0.5">
                  <span className="flex items-center gap-1 font-semibold text-blue-400">
                    <MapPin className="w-3.5 h-3.5" />
                    {activeReview.location}
                  </span>
                  <span>•</span>
                  <span>{activeReview.serviceType}</span>
                </div>
              </div>

              {/* Slider Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={prevReview}
                  className="p-3 rounded-full bg-slate-700 hover:bg-slate-600 text-white transition-colors cursor-pointer"
                  aria-label="Previous review"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-xs text-slate-400 font-mono">
                  {currentIndex + 1} / {REVIEWS_LIST.length}
                </span>
                <button
                  onClick={nextReview}
                  className="p-3 rounded-full bg-slate-700 hover:bg-slate-600 text-white transition-colors cursor-pointer"
                  aria-label="Next review"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* Reviews Grid Cards Below */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {REVIEWS_LIST.slice(0, 3).map((rev) => (
            <div key={rev.id} className="bg-slate-800/60 border border-slate-700/60 p-6 rounded-2xl space-y-3">
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(rev.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                "{isAr && rev.commentAr ? rev.commentAr : rev.comment}"
              </p>
              <div className="pt-2 border-t border-slate-700/50 flex items-center justify-between text-[11px] text-slate-400">
                <span className="font-bold text-white">{rev.name}</span>
                <span className="text-blue-400">{rev.location}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
