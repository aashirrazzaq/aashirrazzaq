import React, { useState } from 'react';
import { Calculator, CheckCircle2, Phone, MessageCircle, X, Info, Sparkles, MapPin, AlertTriangle } from 'lucide-react';
import { BUSINESS_INFO, SERVICE_AREAS } from '../data/businessData';

interface CostCalculatorProps {
  currentLang: 'en' | 'ar';
  isOpen: boolean;
  onClose: () => void;
}

export const CostCalculator: React.FC<CostCalculatorProps> = ({ currentLang, isOpen, onClose }) => {
  const isAr = currentLang === 'ar';

  const [category, setCategory] = useState<'plumbing' | 'electrical' | 'commercial'>('plumbing');
  const [selectedTask, setSelectedTask] = useState<string>('leak_repair');
  const [propertyType, setPropertyType] = useState<string>('villa');
  const [location, setLocation] = useState<string>('Saadah');
  const [urgency, setUrgency] = useState<'standard' | 'emergency'>('standard');

  if (!isOpen) return null;

  const tasksList = {
    plumbing: [
      { id: 'leak_repair', nameEn: 'Water Leak Repair', nameAr: 'إصلاح تسربات المياه', baseMin: 8, baseMax: 18 },
      { id: 'drain_unblock', nameEn: 'Blocked Drain Clearance', nameAr: 'تسليك انسداد بالوعة / مجاري', baseMin: 10, baseMax: 20 },
      { id: 'water_pump', nameEn: 'Water Pump / Booster Setup', nameAr: 'تركيب / صيانة دينامو مضخة المياه', baseMin: 12, baseMax: 30 },
      { id: 'water_heater', nameEn: 'Water Heater Replacement', nameAr: 'تركيب أو صيانة سخان المياه', baseMin: 10, baseMax: 22 },
      { id: 'bathroom_fit', nameEn: 'Bathroom Tap / Toilet Repair', nameAr: 'صيانة أدوات الحمام والمرحاض', baseMin: 7, baseMax: 15 },
      { id: 'tank_install', nameEn: 'Rooftop Tank Installation', nameAr: 'تركيب وتثبيت خزان المياه', baseMin: 25, baseMax: 50 },
    ],
    electrical: [
      { id: 'db_panel', nameEn: 'Circuit Breaker / DB Panel Fix', nameAr: 'إصلاح قواطع وطبلون الكهرباء', baseMin: 10, baseMax: 25 },
      { id: 'wiring', nameEn: 'Wiring / Short Circuit Diagnostic', nameAr: 'فحص أسلاك التماس الكهرباء', baseMin: 12, baseMax: 35 },
      { id: 'socket_switch', nameEn: 'Socket & Switch Replacement', nameAr: 'تركيب فيش ومفاتيح جديدة', baseMin: 5, baseMax: 12 },
      { id: 'lighting', nameEn: 'Indoor / Outdoor Lighting Setup', nameAr: 'تركيب كشافات أو ثريات وإضاءة', baseMin: 8, baseMax: 22 },
      { id: 'fan_exhaust', nameEn: 'Ceiling Fan / Exhaust Fan', nameAr: 'تركيب مروحة سقف أو شفاط', baseMin: 7, baseMax: 15 },
    ],
    commercial: [
      { id: 'restaurant_maint', nameEn: 'Restaurant Kitchen Drainage & Wiring', nameAr: 'صيانة مطابخ المطاعم والبالوعات', baseMin: 25, baseMax: 60 },
      { id: 'shop_setup', nameEn: 'Shop / Office Electrical Maintenance', nameAr: 'صيانة وإصلاح المحلات والمكاتب', baseMin: 20, baseMax: 45 },
      { id: 'hotel_amc', nameEn: 'Hotel / Building Maintenance Audit', nameAr: 'فحص وعقد صيانة المباني والفنادق', baseMin: 50, baseMax: 120 },
    ]
  };

  const currentTaskObj = tasksList[category].find(t => t.id === selectedTask) || tasksList[category][0];

  let minPrice = currentTaskObj.baseMin;
  let maxPrice = currentTaskObj.baseMax;

  // Modifiers
  if (propertyType === 'villa' || propertyType === 'restaurant') {
    minPrice += 3;
    maxPrice += 6;
  }
  if (urgency === 'emergency') {
    minPrice += 4;
    maxPrice += 8;
  }

  const cleanPhone = BUSINESS_INFO.phone.replace(/\s+/g, '');

  const waMessage = isAr
    ? `مرحباً أخ عاشر، قمت بحساب تكلفة تقريبية عبر موقعك للخدمة التالية:\n• نوع الخدمة: ${currentTaskObj.nameAr}\n• العقار: ${propertyType}\n• المنطقة: ${location}\n• الحالة: ${urgency === 'emergency' ? 'طوارئ عاجلة' : 'صيانة عادية'}\n• التقدير الأول: ${minPrice} - ${maxPrice} ريال عماني.\nأرغب في تأكيد الموعد والمعاينة.`
    : `Hello Aashir, I calculated an estimated quote on your website:\n• Service: ${currentTaskObj.nameEn}\n• Property: ${propertyType}\n• Location: ${location} Salalah\n• Priority: ${urgency === 'emergency' ? '24/7 Immediate Emergency' : 'Standard'}\n• Estimated Range: ${minPrice} - ${maxPrice} OMR.\nI would like to confirm inspection.`;

  const waUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(waMessage)}`;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative shadow-2xl border border-slate-200 my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2.5 text-slate-400 hover:text-slate-800 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0B5ED7] to-[#0D6EFD] text-white flex items-center justify-center shadow-md shadow-blue-500/20">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#0B5ED7] uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isAr ? 'حاسبة التكلفة الفورية بصلالة' : 'Instant Salalah Quote Calculator'}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              {isAr ? 'احسب تكلفة السباكة أو الكهرباء' : 'Estimate Your Service Cost'}
            </h3>
          </div>
        </div>

        {/* Form Inputs */}
        <div className="space-y-5 text-left">
          
          {/* 1. Category Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
              1. {isAr ? 'اختر مجال الخدمة' : 'Select Service Category'}
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => {
                  setCategory('plumbing');
                  setSelectedTask('leak_repair');
                }}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  category === 'plumbing'
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {isAr ? 'سباكة' : 'Plumbing'}
              </button>
              <button
                onClick={() => {
                  setCategory('electrical');
                  setSelectedTask('db_panel');
                }}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  category === 'electrical'
                    ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {isAr ? 'كهرباء' : 'Electrical'}
              </button>
              <button
                onClick={() => {
                  setCategory('commercial');
                  setSelectedTask('restaurant_maint');
                }}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  category === 'commercial'
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {isAr ? 'تجارية' : 'Commercial'}
              </button>
            </div>
          </div>

          {/* 2. Specific Task Dropdown */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
              2. {isAr ? 'اختر المشكلة أو العمل المطلوبة' : 'Select Specific Task / Issue'}
            </label>
            <select
              value={selectedTask}
              onChange={(e) => setSelectedTask(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:border-[#0B5ED7]"
            >
              {tasksList[category].map((t) => (
                <option key={t.id} value={t.id}>
                  {isAr ? t.nameAr : t.nameEn}
                </option>
              ))}
            </select>
          </div>

          {/* 3. Property Type & Location Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                {isAr ? 'نوع العقار' : 'Property Type'}
              </label>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800"
              >
                <option value="apartment">{isAr ? 'شقة ممتلكة / إيجار' : 'Apartment'}</option>
                <option value="villa">{isAr ? 'فيلا / بيت مستقل' : 'Villa / House'}</option>
                <option value="shop">{isAr ? 'محل تجاري / مكتب' : 'Shop / Office'}</option>
                <option value="restaurant">{isAr ? 'مطعم / كافيه / فندق' : 'Restaurant / Hotel'}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                {isAr ? 'المنطقة بصلالة' : 'Location in Salalah'}
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800"
              >
                {SERVICE_AREAS.map((a, i) => (
                  <option key={i} value={a.name}>
                    {isAr ? a.nameAr : a.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 4. Urgency Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
              {isAr ? 'درجة الأهمية والاستجابة' : 'Service Urgency'}
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setUrgency('standard')}
                className={`p-3 rounded-xl text-xs font-bold border text-left transition-all cursor-pointer ${
                  urgency === 'standard'
                    ? 'bg-blue-50 border-[#0B5ED7] text-[#0B5ED7]'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                <div>{isAr ? 'موعد صيانة عادي' : 'Standard Appointment'}</div>
                <div className="text-[10px] font-normal text-slate-500">{isAr ? 'زيارة خلال اليوم' : 'Same-day visit'}</div>
              </button>

              <button
                type="button"
                onClick={() => setUrgency('emergency')}
                className={`p-3 rounded-xl text-xs font-bold border text-left transition-all cursor-pointer ${
                  urgency === 'emergency'
                    ? 'bg-red-50 border-red-500 text-red-700'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                <div className="flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
                  <span>{isAr ? 'طوارئ فوري 24/7' : '24/7 Emergency'}</span>
                </div>
                <div className="text-[10px] font-normal text-slate-500">{isAr ? 'وصول خلال 20-35 دقيقة' : 'Arrival in 20-35 mins'}</div>
              </button>
            </div>
          </div>

        </div>

        {/* Output Estimation Box */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 rounded-2xl shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-xs text-slate-300 font-medium">
                {isAr ? 'التكلفة التقديرية (شاملة الفحص والعمالة):' : 'Estimated Cost (Labor & Inspection):'}
              </div>
              <div className="text-3xl sm:text-4xl font-black text-amber-400 font-mono tracking-tight">
                {minPrice} - {maxPrice} <span className="text-xl text-white font-sans">{isAr ? 'ر.ع' : 'OMR'}</span>
              </div>
            </div>

            <div className="text-xs text-slate-300 space-y-1 text-center sm:text-right">
              <div className="flex items-center gap-1.5 justify-center sm:justify-end text-emerald-400 font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{isAr ? 'معاينة واستشارة هاتفية مجاناً' : 'Free Phone Inspection'}</span>
              </div>
              <div className="flex items-center gap-1.5 justify-center sm:justify-end text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                <span>{isAr ? 'ضمان 90 يوماً على الصيانة' : '90-Day Warranty Included'}</span>
              </div>
            </div>
          </div>

          {/* WhatsApp / Call Booking Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-[1.02]"
            >
              <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
              <span>{isAr ? 'إرسال التقدير للواتساب' : 'Send Estimate on WhatsApp'}</span>
            </a>
            <a
              href={`tel:${cleanPhone}`}
              className="py-3 px-4 bg-[#0B5ED7] hover:bg-[#084298] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-[1.02]"
            >
              <Phone className="w-4 h-4" />
              <span>{isAr ? 'تأكيد بالاتصال المباشر' : 'Confirm via Direct Call'}</span>
            </a>
          </div>

          <p className="text-[10px] text-slate-400 text-center">
            * {isAr ? 'التسعير النهائي الدقيق يعتمد على المعاينة الميدانية وسعر قطع الغيار المطلوبة.' : 'Final price is confirmed after site inspection based on required materials and spare parts.'}
          </p>
        </div>

      </div>
    </div>
  );
};
