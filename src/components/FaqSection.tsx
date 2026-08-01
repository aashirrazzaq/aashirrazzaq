import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Search, X, MessageCircle, Phone } from 'lucide-react';
import { FAQ_LIST, BUSINESS_INFO } from '../data/businessData';

interface FaqSectionProps {
  currentLang: 'en' | 'ar';
}

export const FaqSection: React.FC<FaqSectionProps> = ({ currentLang }) => {
  const [openId, setOpenId] = useState<string>('faq-1');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const isAr = currentLang === 'ar';
  const cleanPhone = BUSINESS_INFO.phone.replace(/\s+/g, '');

  const filteredFaqs = FAQ_LIST.filter((faq) => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = !q ||
      faq.question.toLowerCase().includes(q) ||
      faq.questionAr.includes(q) ||
      faq.answer.toLowerCase().includes(q) ||
      faq.answerAr.includes(q);
    return matchesCategory && matchesSearch;
  });

  const waUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    isAr ? 'سلام عليكم أخ عاشر، عندي سؤال لم يذكر في الأسئلة الشائعة.' : 'Hello Aashir, I have a question regarding plumbing/electrical in Salalah.'
  )}`;

  return (
    <section id="faqs" className="py-20 bg-white relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-[#0B5ED7] text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{isAr ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {isAr ? 'إجابات على أسئلتكم حول خدماتنا بصلالة' : '10 Essential FAQs for Salalah Residents'}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            {isAr
              ? 'كل ما تود معرفته عن خدمات الطوارئ، الأسعار، سرعة الوصول، وضمان الصيانة.'
              : 'Everything you need to know about our response times, emergency plumbing, electrical repairs, and transparent pricing in Oman.'}
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-slate-50 p-3 rounded-2xl border border-slate-200">
          
          <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#0B5ED7] text-white'
                  : 'bg-white text-slate-700 border border-slate-200'
              }`}
            >
              {isAr ? 'جميع الأسئلة' : 'All FAQs'}
            </button>
            <button
              onClick={() => setActiveCategory('plumbing')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeCategory === 'plumbing'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-slate-700 border border-slate-200'
              }`}
            >
              {isAr ? 'السباكة' : 'Plumbing'}
            </button>
            <button
              onClick={() => setActiveCategory('electrical')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeCategory === 'electrical'
                  ? 'bg-amber-600 text-white'
                  : 'bg-white text-slate-700 border border-slate-200'
              }`}
            >
              {isAr ? 'الكهرباء' : 'Electrical'}
            </button>
            <button
              onClick={() => setActiveCategory('pricing')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeCategory === 'pricing'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white text-slate-700 border border-slate-200'
              }`}
            >
              {isAr ? 'الأسعار والضمان' : 'Pricing & Warranty'}
            </button>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isAr ? 'ابحث في الأسئلة...' : 'Search FAQs...'}
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-[#0B5ED7]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-blue-50/40 border-blue-200 shadow-sm'
                    : 'bg-slate-50/70 border-slate-200 hover:bg-slate-100/70'
                }`}
              >
                <button
                  onClick={() => setOpenId(isOpen ? '' : faq.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-extrabold text-slate-900 text-sm sm:text-base leading-snug">
                    {isAr ? faq.questionAr : faq.question}
                  </span>
                  <div className={`p-1.5 rounded-full transition-transform duration-200 ${isOpen ? 'rotate-180 bg-blue-100 text-[#0B5ED7]' : 'text-slate-400'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-blue-100/50 mt-1">
                    <p className="pt-3">
                      {isAr ? faq.answerAr : faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions CTA */}
        <div className="mt-12 text-center bg-slate-900 text-white p-8 rounded-3xl space-y-3">
          <h3 className="text-xl font-bold">
            {isAr ? 'لديك سؤال آخر أو تريد استشارة فورية؟' : 'Have another question? Ask Aashir Directly'}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
            {isAr
              ? 'تواصل مباشرة عبر الواتساب أو اتصل بنا هاتفياً في أي وقت بصلالة.'
              : 'Feel free to send a WhatsApp audio or text message for instant answers.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
              <span>{isAr ? 'اسأل عبر الواتساب' : 'Ask on WhatsApp'}</span>
            </a>
            <a
              href={`tel:${cleanPhone}`}
              className="px-5 py-2.5 bg-[#0B5ED7] hover:bg-[#084298] text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <Phone className="w-4 h-4" />
              <span>+968 7999 5402</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
