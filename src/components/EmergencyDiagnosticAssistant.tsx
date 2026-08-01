import React, { useState } from 'react';
import { AlertTriangle, Flame, Droplet, Zap, CheckCircle2, Phone, MessageCircle, ShieldAlert, X } from 'lucide-react';
import { BUSINESS_INFO, SERVICE_AREAS } from '../data/businessData';

interface DiagnosticAssistantProps {
  currentLang: 'en' | 'ar';
}

export const EmergencyDiagnosticAssistant: React.FC<DiagnosticAssistantProps> = ({ currentLang }) => {
  const [issueType, setIssueType] = useState<'leak' | 'electrical' | 'pump' | 'other'>('leak');
  const [severity, setSeverity] = useState<'flooding' | 'sparking' | 'minor'>('flooding');
  const [location, setLocation] = useState<string>('Saadah');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const isAr = currentLang === 'ar';
  const cleanPhone = BUSINESS_INFO.phone.replace(/\s+/g, '');

  const safetyTips = {
    leak: {
      flooding: isAr
        ? '⚠️ إرشادات السلامة الفورية: قم بإغلاق محبس المياه الرئيسي بالسطح أو مدخل المنزل فوراً لحين وصول الفني.'
        : '⚠️ Immediate Safety Action: Locate and turn OFF your main water shutoff valve immediately.',
    },
    electrical: {
      sparking: isAr
        ? '⚠️ إرشادات السلامة الفورية: افصل قاطع الكهرباء الرئيسي من طبلون المنزل ولا تلمس الأسلاك المكشوفة أو المياه القريبة.'
        : '⚠️ Immediate Safety Action: Flip OFF the main DB circuit breaker immediately. Do NOT touch exposed wires or water.',
    },
    pump: {
      flooding: isAr
        ? '⚠️ إرشادات السلامة الفورية: افصل مفتاح كهرباء الدينامو لمنع احتراق المحرك.'
        : '⚠️ Immediate Safety Action: Turn OFF the water pump power switch to prevent motor burnout.',
    },
    other: {
      minor: isAr
        ? 'ℹ️ أرسل تفاصيل المشكلة عبر الواتساب مع صور توضيحية لمعاينتها مجاناً.'
        : 'ℹ️ Take a quick photo or video of the issue and send it on WhatsApp for instant guidance.',
    }
  };

  const currentSafetyMsg = issueType === 'electrical'
    ? safetyTips.electrical.sparking
    : issueType === 'leak'
    ? safetyTips.leak.flooding
    : safetyTips.pump.flooding;

  const waMessage = isAr
    ? `🚨 طوارئ صيانة عاجلة بصلالة:\n• نوع المشكلة: ${issueType === 'leak' ? 'تسرب مياه شديد / كسر أنبوب' : issueType === 'electrical' ? 'شرر كهربائي / التماس وطبلون' : 'تعطل مضخة المياه / خزان'}\n• درجة الخطورة: ${severity}\n• المنطقة بصلالة: ${location}\nيرجى التواصل الفوري والإرسال فني إلى موقعي.`
    : `🚨 EMERGENCY MAINTENANCE DISPATCH SALALAH:\n• Issue: ${issueType === 'leak' ? 'Water Leak / Burst Pipe' : issueType === 'electrical' ? 'Electrical Short / Sparking DB' : 'Water Pump Burnout / Tank'}\n• Severity: ${severity}\n• Neighborhood: ${location}\nPlease dispatch technician Aashir Razzaq immediately.`;

  const waUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(waMessage)}`;

  return (
    <div className="bg-gradient-to-br from-red-950 via-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-red-500/30 shadow-2xl relative overflow-hidden">
      
      {/* Glow */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-red-600/20 rounded-full blur-2xl pointer-events-none"></div>

      <div className="relative z-10 space-y-6">
        
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-red-600/20 text-red-400 border border-red-500/30 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <span className="text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
              {isAr ? 'مساعد الطوارئ والسلامة الفوري' : '24/7 Rapid Emergency Dispatch'}
            </span>
            <h3 className="text-xl sm:text-2xl font-black">
              {isAr ? 'هل تعاني من تسرب مياه أو التماس كهربائي بصلالة؟' : 'Facing an Urgent Leak or Power Cut in Salalah?'}
            </h3>
          </div>
        </div>

        {/* Step 1: Select Issue */}
        <div className="space-y-4">
          <label className="block text-xs font-bold text-slate-300 uppercase">
            {isAr ? 'اختر نوع المشكلة الطارئة:' : 'Select Urgent Emergency Type:'}
          </label>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            <button
              onClick={() => setIssueType('leak')}
              className={`p-3 rounded-2xl border text-xs font-bold flex flex-col items-center justify-center gap-2 transition-all cursor-pointer ${
                issueType === 'leak'
                  ? 'bg-blue-600 text-white border-blue-400 shadow-lg shadow-blue-600/30'
                  : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Droplet className="w-5 h-5" />
              <span>{isAr ? 'تسرب مياه / كسر' : 'Water Leak'}</span>
            </button>

            <button
              onClick={() => setIssueType('electrical')}
              className={`p-3 rounded-2xl border text-xs font-bold flex flex-col items-center justify-center gap-2 transition-all cursor-pointer ${
                issueType === 'electrical'
                  ? 'bg-amber-600 text-white border-amber-400 shadow-lg shadow-amber-600/30'
                  : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Zap className="w-5 h-5" />
              <span>{isAr ? 'انقطاع / شرر كهرباء' : 'Power Outage'}</span>
            </button>

            <button
              onClick={() => setIssueType('pump')}
              className={`p-3 rounded-2xl border text-xs font-bold flex flex-col items-center justify-center gap-2 transition-all cursor-pointer ${
                issueType === 'pump'
                  ? 'bg-emerald-600 text-white border-emerald-400 shadow-lg shadow-emerald-600/30'
                  : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Flame className="w-5 h-5" />
              <span>{isAr ? 'مضخة / سخان مياه' : 'Pump / Heater'}</span>
            </button>
          </div>
        </div>

        {/* Safety Banner Notice */}
        <div className="p-4 bg-red-950/80 border border-red-500/40 rounded-2xl text-xs sm:text-sm text-red-200 leading-relaxed font-semibold">
          {currentSafetyMsg}
        </div>

        {/* Location Dropdown & Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          
          <div className="w-full sm:w-auto flex-1">
            <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">
              {isAr ? 'موقعك في ظفار:' : 'Select Salalah Area:'}
            </label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full p-2.5 bg-slate-800 border border-slate-700 rounded-xl text-xs font-semibold text-white focus:outline-none focus:border-red-500"
            >
              {SERVICE_AREAS.map((a, i) => (
                <option key={i} value={a.name}>
                  {isAr ? a.nameAr : a.name} ({a.avgResponseTime})
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 pt-4 sm:pt-0">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none px-5 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 shadow-lg"
            >
              <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
              <span>{isAr ? 'إرسال نداء طوارئ بالواتساب' : 'Dispatch via WhatsApp'}</span>
            </a>

            <a
              href={`tel:${cleanPhone}`}
              className="flex-1 sm:flex-none px-5 py-3.5 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 shadow-lg"
            >
              <Phone className="w-4 h-4 animate-bounce" />
              <span>{isAr ? 'اتصل الآن' : 'Call Emergency Hotline'}</span>
            </a>
          </div>

        </div>

      </div>
    </div>
  );
};
