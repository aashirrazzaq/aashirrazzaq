import { ServiceItem, GalleryItem, Review, FAQItem, ServiceArea } from '../types';

export const BUSINESS_INFO = {
  name: "Aashir Razzaq Plumbing & Electrical Services",
  nameAr: "خدمات عاشر رزاق للسباكة والكهرباء",
  owner: "Aashir Razzaq",
  ownerAr: "عاشر رزاق",
  phone: "+968 7999 5402",
  whatsappNumber: "96879995402",
  email: "contact@aashirrazzaq-salalah.com",
  location: "Salalah, Dhofar, Sultanate of Oman",
  locationAr: "صلالة، محافظة ظفار، سلطنة عمان",
  workingHours: "24 Hours / 7 Days a Week (Emergency Response)",
  experienceYears: "12+",
  completedJobs: "3,500+",
  satisfactionRate: "99.4%",
  avgArrival: "20-35 Mins"
};

export const SERVICES_LIST: ServiceItem[] = [
  // Plumbing Services
  {
    id: 'p-1',
    title: 'Water Leak Repair',
    titleAr: 'إصلاح تسربات المياه',
    category: 'plumbing',
    description: 'Advanced ultrasonic leak detection and instant pipe patch or replacement for concealed and exposed leaks.',
    descriptionAr: 'كشف تسربات المياه بأحدث الأجهزة وإصلاحها فوراً بدون تكسير غير ضروري.',
    iconName: 'Droplet',
    popular: true,
    emergencyAvailable: true,
    estimatedTime: '30 - 60 Mins',
    highlights: ['Non-destructive detection', 'Pressure testing', 'Same-day completion', 'Dhofar climate resistant fittings']
  },
  {
    id: 'p-2',
    title: 'Pipe Installation & Replacement',
    titleAr: 'تركيب واستبدال الأنابيب',
    category: 'plumbing',
    description: 'High-grade PPR, PVC, and copper pipe layout for new constructions, renovations, and leak prevention.',
    descriptionAr: 'تمديد وتركيب أنابيب المياه والصرف الصحي بمواد عالية الجودة.',
    iconName: 'Wrench',
    popular: false,
    emergencyAvailable: false,
    estimatedTime: '2 - 6 Hours',
    highlights: ['Anti-scaling materials', 'Pressure certified', 'Thermal fusion welding', 'Long warranty']
  },
  {
    id: 'p-3',
    title: 'Bathroom Plumbing',
    titleAr: 'سباكة الحمامات الشاملة',
    category: 'plumbing',
    description: 'Complete sanitary fitting installations, concealed flush valves, shower mixer repair, and Jacuzzi plumbing.',
    descriptionAr: 'تركيب صيانة الأدوات الصحية، الخلاطات، الشاور، والمراحيض بصلالة.',
    iconName: 'Bath',
    popular: true,
    emergencyAvailable: true,
    estimatedTime: '1 - 3 Hours',
    highlights: ['Concealed cistern specialists', 'Mixer tap calibration', 'Leak-proof seals', 'Modern sanitary fixtures']
  },
  {
    id: 'p-4',
    title: 'Kitchen Plumbing',
    titleAr: 'سباكة المطابخ',
    category: 'plumbing',
    description: 'Sink installations, grease trap cleaning, dishwasher water inlet piping, and water filter connections.',
    descriptionAr: 'تركيب مغاسل المطابخ، فلتر المياه، غسالة الصحون وإصلاح الانسدادات.',
    iconName: 'Utensils',
    popular: false,
    emergencyAvailable: true,
    estimatedTime: '1 - 2 Hours',
    highlights: ['Grease barrier optimization', 'Double sink plumbing', 'Water purifier hookup', 'Food waste disposal setup']
  },
  {
    id: 'p-5',
    title: 'Drain Cleaning & Blocked Drains',
    titleAr: 'تسليك المجاري والبالوعات',
    category: 'plumbing',
    description: 'High-pressure water jetting and motorized snake auger clearing for severe blockages in homes and restaurants.',
    descriptionAr: 'تسليك انسداد بالوعات الصرف الصحي ومواسير المطبخ والحمام.',
    iconName: 'Activity',
    popular: true,
    emergencyAvailable: true,
    estimatedTime: '30 - 90 Mins',
    highlights: ['Motorized drain snake', 'Odorous gas prevention', 'Sanitary chemical treatment', 'No mess cleanup']
  },
  {
    id: 'p-6',
    title: 'Water Tank & Pump Installation',
    titleAr: 'تركيب خزان وتطوير مضخات المياه',
    category: 'plumbing',
    description: 'Rooftop water storage tank mounting, booster pump wiring/piping, pressure switch tuning, and tank cleaning.',
    descriptionAr: 'تركيب وصيانة دينامو ومضخات المياه وتثبيت خزانات المياه العلوي والسفلي.',
    iconName: 'Container',
    popular: true,
    emergencyAvailable: true,
    estimatedTime: '2 - 4 Hours',
    highlights: ['Automatic pressure controllers', 'Automatic shut-off float valves', 'High-head submersible pumps', 'Food-grade tanks']
  },
  {
    id: 'p-7',
    title: 'Water Heater Installation & Repair',
    titleAr: 'تركيب وصيانة سخانات المياه',
    category: 'plumbing',
    description: 'Safety-first electric water heater mounting, thermostat replacement, heating element repair, and safety valve checks.',
    descriptionAr: 'صيانة سخانات المياه، تغيير الشمعات، والترموستات مع صمام الأمان.',
    iconName: 'Flame',
    popular: true,
    emergencyAvailable: true,
    estimatedTime: '1 - 2 Hours',
    highlights: ['Anti-explosion pressure valves', 'Energy efficient thermostats', 'Leak isolation', 'All major brands serviced']
  },
  {
    id: 'p-8',
    title: 'Emergency Plumbing 24/7',
    titleAr: 'سباك طوارئ على مدار 24 ساعة',
    category: 'plumbing',
    description: 'Rapid dispatch across Salalah for burst pipes, flooding, main line failure, or water pump burnouts.',
    descriptionAr: 'خدمة سباكة طارئة فورية في صيانة انفجار المواسير أو انقطاع المياه.',
    iconName: 'Zap',
    popular: true,
    emergencyAvailable: true,
    estimatedTime: 'Immediate Dispatch',
    highlights: ['Sub-30 min arrival goal', 'Mobile repair unit', 'Night & weekend availability', 'Immediate water shutoff']
  },

  // Electrical Services
  {
    id: 'e-1',
    title: 'Electrical Wiring & Rewiring',
    titleAr: 'تمديد وإعادة تمديد الأسلاك الكهربائية',
    category: 'electrical',
    description: 'Full house rewiring, high-capacity conduit running, heat-resistant cable laying compliant with Oman safety standards.',
    descriptionAr: 'تمديدات كهربائية كاملة للمباني والفلل والشقق وفق أعلى معايير الأمان.',
    iconName: 'Cpu',
    popular: true,
    emergencyAvailable: false,
    estimatedTime: '1 - 3 Days',
    highlights: ['Oman National Grid Standard', 'Flame-retardant wiring', 'Load balance calculation', 'Certified safe grounding']
  },
  {
    id: 'e-2',
    title: 'Power Socket & Switch Installation',
    titleAr: 'تركيب واستبدال المفاتيح والمقابس',
    category: 'electrical',
    description: 'Modern decorative switches, USB wall outlets, waterproof outdoor sockets, and kitchen high-power appliances points.',
    descriptionAr: 'تركيب فيش ومفاتيح كهرباء حديثة ومقابس مضادة للمياه.',
    iconName: 'Plug',
    popular: false,
    emergencyAvailable: true,
    estimatedTime: '30 - 90 Mins',
    highlights: ['Child-safe shutter sockets', 'Smart switch integration', 'AC dedicated switches', 'Heavy-duty 13A/15A sockets']
  },
  {
    id: 'e-3',
    title: 'Circuit Breaker & DB Panel Repair',
    titleAr: 'إصلاح لوحة توزيع الكهرباء والقواطع',
    category: 'electrical',
    description: 'Troubleshooting short circuits, replacing burnt MCBs/ELCBs, upgrading main Distribution Boards for heavy AC loads.',
    descriptionAr: 'حل مشاكل انقطاع الكهرباء وإصلاح طبلون الكهرباء والقواطع الرئيسية.',
    iconName: 'ShieldAlert',
    popular: true,
    emergencyAvailable: true,
    estimatedTime: '1 - 2 Hours',
    highlights: ['Earth leakage protection', 'Load shedding balance', 'Thermal scan inspection', 'Schneider/ABB high-grade breakers']
  },
  {
    id: 'e-4',
    title: 'Indoor & Outdoor Light Installation',
    titleAr: 'تركيب الإضاءة الداخلية والخارجية',
    category: 'electrical',
    description: 'Chandelier hanging, LED strip concealed lighting, garden spotlights, floodlights, and commercial office troffers.',
    descriptionAr: 'تركيب الثريات والإضاءة المخفية وكشافات الحدائق والمباني.',
    iconName: 'Lightbulb',
    popular: true,
    emergencyAvailable: false,
    estimatedTime: '1 - 3 Hours',
    highlights: ['Chandelier weight anchoring', 'Weatherproof IP67 garden lights', 'Dimmer switch tuning', 'Energy saving LED setups']
  },
  {
    id: 'e-5',
    title: 'Ceiling Fan & Exhaust Fan Setup',
    titleAr: 'تركيب مراوح السقف الشفاطات',
    category: 'electrical',
    description: 'Vibration-free ceiling fan mounting, high-flow kitchen exhaust ducting hookup, and quiet bathroom vent fans.',
    descriptionAr: 'تركيب مراوح السقف الشفاطات بالمطابخ والحمامات.',
    iconName: 'Wind',
    popular: false,
    emergencyAvailable: false,
    estimatedTime: '45 - 90 Mins',
    highlights: ['Reinforced hook bracing', 'Low-noise exhaust seals', 'Speed regulator connection', 'Proper air duct sealing']
  },
  {
    id: 'e-6',
    title: 'Electrical Fault Finding & Diagnostics',
    titleAr: 'فحص فحص الأعطال الكهربائية والشرر',
    category: 'electrical',
    description: 'Precision digital multimeter diagnostics for hidden neutral faults, voltage drops, flickering lights, and burning smells.',
    descriptionAr: 'كشف وفحص التماس الكهرباء والروائح الغريبة والجهد المنخفض.',
    iconName: 'Search',
    popular: true,
    emergencyAvailable: true,
    estimatedTime: '30 - 60 Mins',
    highlights: ['Voltage & amp testing', 'Short-circuit tracer', 'Zero-risk safety protocol', 'Detailed diagnostic report']
  },
  {
    id: 'e-7',
    title: 'Emergency Electrical Repairs 24/7',
    titleAr: 'كهربائي طوارئ 24 ساعة بصلالة',
    category: 'electrical',
    description: 'Immediate technician arrival for sudden blackout, sparking outlets, main breaker trips, or burning wire odors.',
    descriptionAr: 'خدمة كهرباء طارئة لإصلاح انقطاع التيار والشرر الكهربائي.',
    iconName: 'ZapOff',
    popular: true,
    emergencyAvailable: true,
    estimatedTime: 'Immediate Dispatch',
    highlights: ['24/7 Night shift ready', 'Emergency power bypass', 'Safety isolated gear', 'Preventative check']
  },

  // Commercial Maintenance
  {
    id: 'c-1',
    title: 'Annual Maintenance Contracts (AMC)',
    titleAr: 'عقود الصيانة السنوية للمباني والشركات',
    category: 'commercial',
    description: 'Preventative monthly maintenance packages for residential apartments, hotels, schools, and commercial complexes in Salalah.',
    descriptionAr: 'عقود صيانة دورية للمباني، الفنادق، والمطاعم والمحلات التجارية.',
    iconName: 'Building2',
    popular: true,
    emergencyAvailable: true,
    estimatedTime: 'Custom Schedule',
    highlights: ['Scheduled quarterly audits', 'Priority emergency response', 'Discounted spare parts', 'Dedicated supervisor']
  },
  {
    id: 'c-2',
    title: 'Hotel, Restaurant & Shop Maintenance',
    titleAr: 'صيانة المطاعم والمحلات والفنادق',
    category: 'commercial',
    description: 'Heavy commercial kitchen grease trap plumbing, high-draw equipment wiring, display lighting, and fast emergency fixes.',
    descriptionAr: 'خدمات التأسيس والصيانة الشاملة للمنشآت التجارية والسياحية.',
    iconName: 'Store',
    popular: false,
    emergencyAvailable: true,
    estimatedTime: 'Flexible Shift',
    highlights: ['Off-hours working option', 'Minimal disruption', 'Sanitary compliance', 'High-load commercial capacity']
  }
];

export const WHY_CHOOSE_US = [
  {
    id: 'w1',
    title: 'Experienced Technician',
    titleAr: 'فني خبير ومترخص',
    desc: 'Over 12 years of hands-on plumbing and electrical mastery across Salalah homes, villas, and hotels.',
    icon: 'Award',
    metric: '12+ Yrs Experience'
  },
  {
    id: 'w2',
    title: 'Affordable & Transparent Prices',
    titleAr: 'أسعار مناسبة وشفافة',
    desc: 'Fair, upfront pricing with free phone estimates and no surprise hidden fees on inspection.',
    icon: 'DollarSign',
    metric: 'No Hidden Cost'
  },
  {
    id: 'w3',
    title: 'Fast 20-35 Min Response',
    titleAr: 'استجابة سريعة جداً',
    desc: 'Rapid mobile technician team strategically dispatched across Saadah, Awqad, Dahariz, and Central Salalah.',
    icon: 'Clock',
    metric: '20-35 Mins Goal'
  },
  {
    id: 'w4',
    title: '24/7 Emergency Service',
    titleAr: 'خدمة طوارئ 24/7',
    desc: 'Day or night, weekends or holidays — Aashir Razzaq is ready to resolve urgent leaks and power outages.',
    icon: 'PhoneCall',
    metric: 'Always Available'
  },
  {
    id: 'w5',
    title: 'Professional & Clean Work',
    titleAr: 'عمل احترافي ونظيف',
    desc: 'Tidy execution using shoe covers and floor protectors. We leave your property cleaner than we found it.',
    icon: 'Sparkles',
    metric: '100% Neat Finish'
  },
  {
    id: 'w6',
    title: 'Guaranteed Satisfaction',
    titleAr: 'ضمان على العمل والرضا',
    desc: 'We stand firmly behind our workmanship with a 90-day service warranty on all completed installations and repairs.',
    icon: 'CheckCircle2',
    metric: '90-Day Warranty'
  }
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Call or WhatsApp',
    titleAr: 'اتصل أو راسلنا على الواتساب',
    desc: 'Reach out to +968 7999 5402 with your issue details or send photos of your leak/electrical problem.',
    icon: 'MessageSquarePhone'
  },
  {
    step: '02',
    title: 'Get Free Inspection & Quote',
    titleAr: 'احصل على المعاينة والتسعير',
    desc: 'Our expert technician arrives promptly to inspect the issue and gives you an honest, transparent estimate.',
    icon: 'ClipboardCheck'
  },
  {
    step: '03',
    title: 'Professional Repair',
    titleAr: 'الإصلاح والتنفيذ الفوري',
    desc: 'We execute the repair or installation using high-durability materials and safety testing.',
    icon: 'Wrench'
  },
  {
    step: '04',
    title: 'Testing & Warranty',
    titleAr: 'الاختبار وتسليم الضمان',
    desc: 'We test pressure / electrical stability with you and issue your 90-day peace-of-mind service warranty.',
    icon: 'ShieldCheck'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Luxury Villa Bathroom Plumbing & Concealed Fittings',
    category: 'bathroom',
    categoryLabel: 'Bathroom Plumbing',
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    description: 'Complete high-end copper piping and thermostatic mixer shower installation in Saadah villa.',
    location: 'Saadah, Salalah'
  },
  {
    id: 'g-2',
    title: 'Main DB Panel Circuit Breaker Upgrade & Wiring',
    category: 'electrical_panel',
    categoryLabel: 'Electrical Panel',
    imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800',
    description: 'Clean distribution panel wiring reorganization with ELCB safety breakers for heavy AC loads.',
    location: 'Al Dahariz, Salalah'
  },
  {
    id: 'g-3',
    title: 'Restaurant Commercial Kitchen Pipe & Drainage System',
    category: 'commercial',
    categoryLabel: 'Commercial Work',
    imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800',
    description: 'Stainless steel sink plumbing with grease trap bypass for a busy resort restaurant in Salalah.',
    location: 'Al Hafa Beach Area'
  },
  {
    id: 'g-4',
    title: 'Rooftop Water Tank & High-Pressure Booster Pump',
    category: 'water_heater',
    categoryLabel: 'Water Pump & Tank',
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800',
    description: 'Dual-tank booster pump synchronization with automatic pressure cut-off switch.',
    location: 'Awqad, Salalah'
  },
  {
    id: 'g-5',
    title: 'Modern LED Ceiling Chandelier & Strip Lighting',
    category: 'lighting',
    categoryLabel: 'Lighting Installation',
    imageUrl: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&q=80&w=800',
    description: 'Recessed ceiling cove light installation and heavy glass chandelier anchor setup in reception area.',
    location: 'New Salalah'
  },
  {
    id: 'g-6',
    title: 'Kitchen Island Sink & Water Purifier Plumbing',
    category: 'kitchen',
    categoryLabel: 'Kitchen Plumbing',
    imageUrl: 'https://images.unsplash.com/photo-1556911261-6bd341186b2f?auto=format&fit=crop&q=80&w=800',
    description: 'Under-sink RO system hookup and luxury pull-down brass faucet installation.',
    location: 'Saadah West'
  },
  {
    id: 'g-7',
    title: 'Burst Underground Pipe Detection & Leak Seal',
    category: 'pipe_repair',
    categoryLabel: 'Pipe Repair',
    imageUrl: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&q=80&w=800',
    description: 'Ultrasonic acoustic leak detection pinpointed main water supply fracture under driveway tiles.',
    location: 'Central Salalah'
  },
  {
    id: 'g-8',
    title: 'Outdoor Garden & Pathway Weatherproof Spotlights',
    category: 'residential',
    categoryLabel: 'Residential Work',
    imageUrl: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=800',
    description: 'IP67 waterproof garden bollard lights wired into timer switches for luxury beachfront estate.',
    location: 'Al Dahariz South'
  }
];

export const REVIEWS_LIST: Review[] = [
  {
    id: 'r1',
    name: 'Salem Al-Kathiri',
    location: 'Saadah, Salalah',
    rating: 5,
    date: '3 days ago',
    comment: 'Aashir Razzaq arrived in less than 25 minutes when our water pump failed during Khareef season. Fixed the wiring and replaced the broken pressure switch immediately. Excellent prices and very honest brother!',
    commentAr: 'وصل الأخ عاشر في أقل من 25 دقيقة عند تعطل مضخة المياه. صيانة ممتازة وأخلاق عالية وأسعار مناسبة جداً.',
    serviceType: 'Water Pump & Electrical Repair'
  },
  {
    id: 'r2',
    name: 'Mohammed Al-Shanfari',
    location: 'Al Dahariz, Salalah',
    rating: 5,
    date: '1 week ago',
    comment: 'We hired Aashir for our new villa plumbing and complete DB panel installation. His attention to neat wiring and leak-tight pipe joints is top tier. Highly recommended electrician & plumber in Salalah!',
    commentAr: 'قمنا بالتعاقد مع عاشر لتشطيب سباكة وكهرباء الفيللا. شغل نظيف ومتقن 100%. أنصح بالتعامل معه.',
    serviceType: 'Complete Villa Plumbing & Wiring'
  },
  {
    id: 'r3',
    name: 'Dr. Tariq Al-Busaidi',
    location: 'Awqad, Salalah',
    rating: 5,
    date: '2 weeks ago',
    comment: 'Severe kitchen pipe burst late at night. Called +968 7999 5402, and Aashir guided me on shutting the main valve over WhatsApp then arrived in 20 minutes with parts. Saved our floor from major water damage.',
    commentAr: 'انفجار أنبوب في المطبخ متأخر بالليل، اتصلت بعاشر ووصل بسرعة ووقف التسرب فوراً. ممتاز جداً.',
    serviceType: '24/7 Emergency Pipe Leak Repair'
  },
  {
    id: 'r4',
    name: 'Sarah Jenkins (Hotel Operations Manager)',
    location: 'Al Hafa, Salalah',
    rating: 5,
    date: '3 weeks ago',
    comment: 'Aashir manages our boutique hotel annual maintenance contract. He is extremely reliable, punctual, and available 24/7 whenever a guest room has a shower or electrical fault. A true professional.',
    commentAr: 'يتولى عاشر صيانة الفندق الدورية، ملتزم بالمواعيد وسريع الاستجابة على مدار الساعة.',
    serviceType: 'Commercial Hotel AMC & Repairs'
  },
  {
    id: 'r5',
    name: 'Fahad Al-Marhoon',
    location: 'New Salalah',
    rating: 5,
    date: '1 month ago',
    comment: 'Replaced all our old water heaters and installed smart LED lighting across our house. Neat clean work, clean shoe covers inside the house, and left everything sparkling clean. 5 stars!',
    commentAr: 'استبدل جميع سخانات المياه وركب إضاءة LED في المنزل. عمل نظيف جداً وأخلاق ممتازة.',
    serviceType: 'Water Heater & LED Lighting'
  },
  {
    id: 'r6',
    name: 'Khamis Al-Yafaey',
    location: 'Saadah North',
    rating: 5,
    date: '1 month ago',
    comment: 'Best emergency plumber in Dhofar. Solved a mysterious drain blockage that 2 other technicians failed to clear. Fair price and explained everything step by step.',
    commentAr: 'أفضل سباك طوارئ بصلالة. حل مشكلة انسداد البالوعة الصعبة بسرعه وبسعر معقول.',
    serviceType: 'Blocked Drain Clearance'
  }
];

export const SERVICE_AREAS: ServiceArea[] = [
  {
    name: 'Saadah (East & West)',
    nameAr: 'السعادة (الشرقية والغربية)',
    avgResponseTime: '15 - 25 Mins',
    description: 'Full residential & commercial coverage for villas, apartments, and shopping complexes in Saadah.',
    popularServices: ['Villa Plumbing', 'Water Pump Tuning', 'DB Panel Repair', 'AC Power Points']
  },
  {
    name: 'Al Dahariz',
    nameAr: 'الدهاريز',
    avgResponseTime: '20 - 30 Mins',
    description: 'Fast response for coastal villas, holiday rentals, and residential homes in Al Dahariz North & South.',
    popularServices: ['Water Heater Replacement', 'Bathroom Leak Repair', 'Outdoor Lighting']
  },
  {
    name: 'Awqad (North & South)',
    nameAr: 'عوقد (الشمالية والجنوبية)',
    avgResponseTime: '20 - 35 Mins',
    description: 'Dedicated emergency dispatch for Awqad neighborhoods, school zones, and commercial properties.',
    popularServices: ['Drain Unblocking', 'Pipe Replacement', 'Chandelier Hanging', 'Short Circuit Repair']
  },
  {
    name: 'Al Hafa & Beachfront',
    nameAr: 'الحافة والكورنيش',
    avgResponseTime: '20 - 30 Mins',
    description: 'Specialized plumbing & electrical services for hotels, cafes, shops, and heritage residences.',
    popularServices: ['Restaurant Plumbing', 'Grease Traps', 'Commercial Electrical AMC', 'Water Tank Setup']
  },
  {
    name: 'New Salalah & Central Salalah',
    nameAr: 'صلالة الجديدة والمركز',
    avgResponseTime: '15 - 25 Mins',
    description: 'Immediate response in central city hubs, market districts, office buildings, and apartments.',
    popularServices: ['Emergency Leak Shutoff', 'Fault Diagnostics', 'Power Socket Upgrade', 'Toilet Valves']
  },
  {
    name: 'Tagah & Nearby Dhofar Suburbs',
    nameAr: 'طاقة والمناطق المجاورة',
    avgResponseTime: '35 - 50 Mins',
    description: 'Mobile maintenance units equipped for surrounding Dhofar towns, farms, and resort properties.',
    popularServices: ['Water Tank Pump Setup', 'Farm Irrigation Pipes', 'Main Breaker Upgrades']
  }
];

export const FAQ_LIST: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'general',
    question: 'Do you provide emergency plumbing and electrical services in Salalah?',
    questionAr: 'هل تقدمون خدمة السباكة والكهرباء الطارئة في صلالة؟',
    answer: 'Yes! Aashir Razzaq provides 24/7 emergency repair services across Salalah, Saadah, Awqad, and Al Dahariz. For urgent burst pipes or short circuits, call or WhatsApp +968 9363 4799 for immediate technician dispatch.',
    answerAr: 'نعم! نوفر خدمة الطوارئ على مدار 24 ساعة في جميع مناطق صلالة والسعادة وعوقد والدهاريز. اتصل أو راسلنا على +968 7999 5402 للوصول الفوري.'
  },
  {
    id: 'faq-2',
    category: 'pricing',
    question: 'How much do plumbing and electrical repairs cost in Salalah?',
    questionAr: 'كم تكلفة خدمات السباكة والكهرباء في صلالة؟',
    answer: 'Our prices are very affordable and fair. Standard minor repairs (like faucet replacement or switch fixing) start around 5 - 10 OMR. We provide free initial phone/WhatsApp estimates before starting any work so there are never hidden costs.',
    answerAr: 'أسعارنا مناسبة ومنافسة جداً. تبدأ الإصلاحات البسيطة من 5 إلى 10 ريال عماني. نقدم استشارات وتخمين مجاني عبر الهاتف قبل البدء.'
  },
  {
    id: 'faq-3',
    category: 'general',
    question: 'How quickly can you arrive at my location in Salalah?',
    questionAr: 'كم الوقت المستغرق للوصول إلى موقعي في صلالة؟',
    answer: 'Our average arrival time is 20 to 35 minutes depending on your location in Dhofar. Saadah and Central Salalah locations are often reached in under 20 minutes.',
    answerAr: 'متوسط وقت الوصول من 20 إلى 35 دقيقة حسب موقعك بصلالة (السعادة والمركز يصل الفني خلال 20 دقيقة).'
  },
  {
    id: 'faq-4',
    category: 'plumbing',
    question: 'Do you fix water pumps and rooftop water tanks?',
    questionAr: 'هل تقومون بصيانة وإصلاح مضخات وخزانات المياه؟',
    answer: 'Yes, we specialize in high-pressure water booster pumps, automatic float switches, pressure controllers, rooftop water tank mounting, and leak-proof pipe connectors.',
    answerAr: 'نعم، نحن متخصصون في صيانة مضخات المياه (الدينامو)، مفاتيح الضغط الأوتوماتيكية، وتركيب خزانات المياه العلوي والسفلي.'
  },
  {
    id: 'faq-5',
    category: 'electrical',
    question: 'What should I do if my main electrical breaker keeps tripping?',
    questionAr: 'ماذا أفعل إذا كان قاطع الكهرباء الرئيسي يفصل باستمرار؟',
    answer: 'A tripping breaker indicates a severe short circuit, moisture leak into a socket, or an overloaded circuit. Unplug heavy appliances and call us at +968 7999 5402. We use digital multimeters to pinpoint and isolate the electrical fault safely.',
    answerAr: 'انفصال القاطع يدل على التماس كهربائي أو زيادة حمل. افصل الأجهزة الثقيلة واتصل بنا فوراً للكشف الرقمي عن التماس.'
  },
  {
    id: 'faq-6',
    category: 'general',
    question: 'Do you work on weekends and public holidays in Oman?',
    questionAr: 'هل تعملون خلال عطلات نهاية الأسبوع والأعياد في عمان؟',
    answer: 'Yes, Aashir Razzaq operates 7 days a week, including Fridays, national holidays, and Khareef season weekends.',
    answerAr: 'نعم، نعمل طوال أيام الأسبوع بما في ذلك أيام الجمعة والعطلات الرسمية وموسم الخريف.'
  },
  {
    id: 'faq-7',
    category: 'pricing',
    question: 'Do you offer free quotations and site inspections?',
    questionAr: 'هل تقدمون معاينة واستشارات مجانية؟',
    answer: 'Yes! We offer free WhatsApp/phone estimates and free initial site inspections across Salalah urban zones.',
    answerAr: 'نعم، نقدم تسعيرات واستشارات مجانية عبر الواتساب والمكالمات والمعاينة الأولية.'
  },
  {
    id: 'faq-8',
    category: 'plumbing',
    question: 'Can you repair concealed pipe leaks under bathroom tiles?',
    questionAr: 'هل تعالجون تسربات المياه المخفية تحت البلاط؟',
    answer: 'Yes, we use non-destructive acoustic moisture testing to locate hidden pipe cracks behind tiles or under concrete floors, minimizing disruption and tile damage.',
    answerAr: 'نعم، نستخدم أجهزة الكشف عن التسربات الصوتية لتحديد مكان الكسر بدقة بدون تكسير عشوائي.'
  },
  {
    id: 'faq-9',
    category: 'electrical',
    question: 'Do you handle commercial electrical wiring for restaurants and shops?',
    questionAr: 'هل تنفذون أعمال الكهرباء والسباكة للمطاعم والمحلات التجارية؟',
    answer: 'Absolutely. We provide complete electrical wiring, high-amp circuit breakers, LED lighting setups, and annual maintenance contracts for shops, cafes, hotels, and offices in Salalah.',
    answerAr: 'بالتأكيد. ننفذ التأسيس والصيانة الكاملة للمحلات والمطاعم والفنادق والمكاتب مع عقود صيانة سنوية.'
  },
  {
    id: 'faq-10',
    category: 'general',
    question: 'Is your work guaranteed with a service warranty?',
    questionAr: 'هل العمل مضمون بشهادة ضمان؟',
    answer: 'Every installation and repair carried out by Aashir Razzaq comes with a 90-day service warranty. If any issue reoccurs under normal usage within that period, we fix it free of charge.',
    answerAr: 'جميع أعمالنا تشمل ضماناً لمدة 90 يوماً على الصيانة والتركيبات لراحتك التامة.'
  }
];
