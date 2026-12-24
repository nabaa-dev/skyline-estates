import type { PropertyCategory, PropertyStatus } from '../data/properties';

export type Language = 'en' | 'ar';

export interface PropertyTranslation {
  title: string;
  subtitle: string;
  city: string;
  district: string;
  country: string;
  description: string;
  highlights: string[];
  architect: string;
  facadeMaterial: string;
  glazing: string;
}

export interface TranslationDictionary {
  brand: {
    skyline: string;
    estates: string;
    full: string;
    switcherLabel: string;
    switcherTitle: string;
  };
  preloader: {
    blueprintLabel: string;
    ariaLabel: string;
  };
  nav: {
    residences: string;
    architecture: string;
    locations: string;
    privateDesk: string;
    inquire: string;
    privateViewing: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    headlinePrefix: string;
    headlineAccent: string;
    headlineSuffix: string;
    subheadline: string;
    cta: string;
    residenceSingular: string;
    residencePlural: string;
    availableSuffix: string;
    cityLabel: string;
    allLocations: string;
    typeLabel: string;
    allTypologies: string;
    budgetLabel: string;
    budgetAny: string;
    budget10to20: string;
    budget20to30: string;
    budget30Plus: string;
    viewMatches: (count: number) => string;
    scroll: string;
  };
  categories: Record<PropertyCategory, string>;
  statuses: Record<PropertyStatus, string>;
  residences: {
    eyebrow: string;
    title: string;
    subtitle: (visible: number, total: number) => string;
    tabs: {
      all: string;
      penthouses: string;
      villas: string;
      commercial: string;
    };
    resetFilters: string;
    emptyTitle: string;
    emptySubtitle: string;
    showAllCategories: string;
    sqm: string;
    sqft: string;
    beds: string;
    flagship: string;
  };
  drawer: {
    closeAria: string;
    guideValuation: string;
    area: string;
    levels: string;
    levelsValue: string;
    bedrooms: string;
    suitesSuffix: string;
    bathrooms: string;
    completion: string;
    highlightsTitle: string;
    specsTitle: string;
    architect: string;
    facade: string;
    ceilingHeight: string;
    glazing: string;
    coordinates: string;
    requestViewing: string;
  };
  story: {
    eyebrow: string;
    headlinePrefix: string;
    headlineAccent: string;
    headlineSuffix: string;
    narrative: string;
    pillars: {
      title: string;
      description: string;
    }[];
    milestonesTitle: string;
    milestones: {
      year: string;
      phase: string;
      title: string;
      detail: string;
    }[];
    metrics: {
      id: string;
      label: string;
      suffix: string;
      sublabel: string;
    }[];
  };
  viewing: {
    eyebrow: string;
    headlinePrefix: string;
    headlineAccent: string;
    headlineSuffix: string;
    subtitle: string;
    activeDossier: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    propertyLabel: string;
    dateLabel: string;
    submit: string;
    responseTime: string;
    validationRequired: string;
    confirmTitle: string;
    confirmBodyPrefix: string;
    confirmBodyMiddle: string;
    residenceField: string;
    dateField: string;
    flexibleSchedule: string;
    escortNote: string;
    scheduleAnother: string;
  };
  footer: {
    statement: string;
    citiesPill: string;
    navTitle: string;
    navLinks: {
      overview: string;
      residences: string;
      story: string;
      impact: string;
      viewing: string;
    };
    desksTitle: string;
    address: string;
    hours: string;
    rights: (year: number) => string;
    dossierTag: string;
  };
  properties: Record<string, PropertyTranslation>;
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    brand: {
      skyline: 'Skyline',
      estates: 'Estates',
      full: 'Skyline Estates',
      switcherLabel: 'عربي',
      switcherTitle: 'Switch to Arabic (RTL)',
    },
    preloader: {
      blueprintLabel: 'BLUEPRINT // SEC. 01',
      ariaLabel: 'Loading Skyline Estates',
    },
    nav: {
      residences: 'Residences',
      architecture: 'Architecture',
      locations: 'Locations',
      privateDesk: 'Private Desk',
      inquire: 'Inquire',
      privateViewing: 'Private Viewing',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'Skyline Estates // Surreal Horizon 2026',
      headlinePrefix: 'Architecture of ',
      headlineAccent: 'Light',
      headlineSuffix: ' & Horizon.',
      subheadline:
        'Cantilevered glass penthouses, suspended sky-monoliths, and waterfront sanctuaries across Zurich, Cap-Ferrat, Dubai, and Kyoto.',
      cta: 'Explore Residences',
      residenceSingular: 'Residence',
      residencePlural: 'Residences',
      availableSuffix: 'Available',
      cityLabel: 'City',
      allLocations: 'All Locations',
      typeLabel: 'Property Type',
      allTypologies: 'All Typologies',
      budgetLabel: 'Budget Range',
      budgetAny: 'Any Valuation',
      budget10to20: '$10M – $20M',
      budget20to30: '$20M – $30M',
      budget30Plus: '$30M+',
      viewMatches: (count: number) => `View (${count})`,
      scroll: 'Scroll',
    },
    categories: {
      Penthouse: 'Penthouse',
      'Glass Villa': 'Glass Villa',
      'Waterfront Residence': 'Waterfront Residence',
      'Skyline Tower': 'Skyline Tower',
      Commercial: 'Commercial',
    },
    statuses: {
      Available: 'Available',
      'Private Viewing': 'Private Viewing',
      'Pre-Completion': 'Pre-Completion',
    },
    residences: {
      eyebrow: 'Curated Portfolio',
      title: 'Featured Residences',
      subtitle: (visible: number, total: number) =>
        `Showing ${visible} of ${total} architectural estates vetted for structural purity and daylight orientation.`,
      tabs: {
        all: 'All',
        penthouses: 'Penthouses',
        villas: 'Villas',
        commercial: 'Commercial',
      },
      resetFilters: 'Reset Hero Filters',
      emptyTitle: 'No estates match the current selection.',
      emptySubtitle:
        'Switch category tabs or reset your Hero search criteria to view the full collection.',
      showAllCategories: 'Show All Categories',
      sqm: 'sqm',
      sqft: 'sq ft',
      beds: 'Beds',
      flagship: 'Flagship',
    },
    drawer: {
      closeAria: 'Close property details',
      guideValuation: 'Guide Valuation',
      area: 'Area',
      levels: 'Levels',
      levelsValue: '5 Levels',
      bedrooms: 'Bedrooms',
      suitesSuffix: 'Suites',
      bathrooms: 'Bathrooms',
      completion: 'Completion',
      highlightsTitle: 'Architectural Highlights',
      specsTitle: 'Key Specifications',
      architect: 'Architect',
      facade: 'Facade',
      ceilingHeight: 'Ceiling Clear Height',
      glazing: 'Glazing System',
      coordinates: 'Coordinates',
      requestViewing: 'Request Private Viewing',
    },
    story: {
      eyebrow: 'Architectural Story & Engineering',
      headlinePrefix: 'Precision Built for ',
      headlineAccent: 'Daylight',
      headlineSuffix: ' & Permanence.',
      narrative:
        'Every Skyline Estates commission begins with solar-path modeling and structural minimalism. By pairing ultra-clear low-iron glass with post-tensioned white concrete, our studios erase the visual boundary between interior calm and expansive horizon.',
      pillars: [
        {
          title: 'Glass Engineering',
          description:
            'Triple-laminated low-iron spans with 91% visible light transmission.',
        },
        {
          title: 'Millimeter Tolerance',
          description:
            'Laser-calibrated steel cantilevers and flush floor thresholds.',
        },
        {
          title: 'Acoustic Stillness',
          description:
            'Museum-grade envelope isolation rated below 26 dB indoors.',
        },
      ],
      milestonesTitle: 'Development Milestones',
      milestones: [
        {
          year: '2018',
          phase: '01 // Structural Genesis',
          title: 'Post-Tensioned Cantilever Standard',
          detail:
            'Pioneered ultra-slender white concrete floor plates engineered for 9-meter column-free corner spans.',
        },
        {
          year: '2021',
          phase: '02 // Glazing Precision',
          title: 'Low-Iron Acoustic Curtain Walls',
          detail:
            'Partnered with Swiss fabricators to deploy triple-laminated 4.5-meter glass panels with sub-26 dB interior stillness.',
        },
        {
          year: '2024',
          phase: '03 // Thermal Equilibrium',
          title: 'Zero-Emission Hydronic Envelopes',
          detail:
            'Integrated geothermal radiant limestone slabs and electrochromic solar control across coastal and alpine portfolios.',
        },
        {
          year: '2026',
          phase: '04 // Global Horizon',
          title: 'Eight Architectural Capitals',
          detail:
            'Delivered bespoke sky residences and glass flagships across Zurich, Cap-Ferrat, Dubai, Kyoto, Singapore, and Geneva.',
        },
      ],
      metrics: [
        {
          id: 'units',
          label: 'Completed Units',
          suffix: '+',
          sublabel: 'Bespoke Residences & Flagships',
        },
        {
          id: 'area',
          label: 'Delivered Area',
          suffix: ' sqm',
          sublabel: 'Precision Glass & Concrete',
        },
        {
          id: 'satisfaction',
          label: 'Client Satisfaction',
          suffix: '%',
          sublabel: 'Post-Handover Audit Score',
        },
      ],
    },
    viewing: {
      eyebrow: 'Private Advisory Desk',
      headlinePrefix: 'Arrange a ',
      headlineAccent: 'Private',
      headlineSuffix: ' Architectural Viewing.',
      subtitle:
        'Every walkthrough is hosted discreetly by a senior architectural advisor, complete with structural plans, daylight studies, and off-market acquisition terms.',
      activeDossier: 'Active Dossier Selection',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'Elena Vance',
      contactLabel: 'Phone or Email',
      contactPlaceholder: '+41 44 580 12 90 / elena@atelier.ch',
      propertyLabel: 'Preferred Property',
      dateLabel: 'Preferred Visit Date',
      submit: 'Request Private Viewing',
      responseTime: 'Response within 2 business hours',
      validationRequired: 'Please complete all required fields before submitting.',
      confirmTitle: 'Private Viewing Confirmed',
      confirmBodyPrefix: 'Thank you, ',
      confirmBodyMiddle:
        '. Our senior advisor has reserved your private architectural dossier and will reach out via ',
      residenceField: 'Residence',
      dateField: 'Preferred Date',
      flexibleSchedule: 'Flexible Schedule',
      escortNote: 'Private Escort & Floor Plans Included',
      scheduleAnother: 'Schedule Another Viewing',
    },
    footer: {
      statement:
        'International architectural brokerage curating cantilevered glass penthouses, waterfront monoliths, and flagship commercial pavilions.',
      citiesPill: 'Zurich · Cap-Ferrat · Dubai · Kyoto · Tokyo',
      navTitle: 'Navigation',
      navLinks: {
        overview: 'Overview',
        residences: 'Featured Residences',
        story: 'Architectural Story',
        impact: 'Global Impact',
        viewing: 'Private Viewing',
      },
      desksTitle: 'Private Desks & Hours',
      address: 'Bahnhofstrasse 42, 8001 Zürich, Switzerland',
      hours: 'Mon – Sat: 09:00 – 19:00 CET (By Appointment)',
      rights: (year: number) => `© ${year} Skyline Estates. All rights reserved.`,
      dossierTag: 'Architectural Dossier',
    },
    properties: {},
  },
  ar: {
    brand: {
      skyline: 'سكاي لاين',
      estates: 'إستيتس',
      full: 'سكاي لاين إستيتس',
      switcherLabel: 'EN',
      switcherTitle: 'Switch to English (LTR)',
    },
    preloader: {
      blueprintLabel: 'مخطط معماري // قسم ٠١',
      ariaLabel: 'جارٍ تحميل سكاي لاين إستيتس',
    },
    nav: {
      residences: 'الوحدات',
      architecture: 'العمارة',
      locations: 'المواقع',
      privateDesk: 'المكتب الخاص',
      inquire: 'استفسار',
      privateViewing: 'حجز معاينة خاصة',
      openMenu: 'فتح قائمة التنقل',
      closeMenu: 'إغلاق قائمة التنقل',
    },
    hero: {
      eyebrow: 'سكاي لاين إستيتس // أفق معماري ٢٠٢٦',
      headlinePrefix: 'عمارة ',
      headlineAccent: 'الضوء',
      headlineSuffix: ' والأفق.',
      subheadline:
        'وحدات بنتهاوس زجاجية معلّقة وفلل ساحلية ومقرات معمارية أيقونية في زيورخ وكاب فيرا ودبي وكيوتو، مصممة لصفاء الضوء وهدوء الفراغ.',
      cta: 'استكشف الوحدات',
      residenceSingular: 'عقار',
      residencePlural: 'عقارات',
      availableSuffix: 'متاح',
      cityLabel: 'المدينة',
      allLocations: 'جميع المدن',
      typeLabel: 'نوع العقار',
      allTypologies: 'جميع الفئات',
      budgetLabel: 'نطاق الميزانية',
      budgetAny: 'أي قيمة',
      budget10to20: '١٠ – ٢٠ مليون دولار',
      budget20to30: '٢٠ – ٣٠ مليون دولار',
      budget30Plus: '+٣٠ مليون دولار',
      viewMatches: (count: number) => `عرض (${count})`,
      scroll: 'تصفح',
    },
    categories: {
      Penthouse: 'بنتهاوس',
      'Glass Villa': 'فيلا زجاجية',
      'Waterfront Residence': 'واجهة مائية',
      'Skyline Tower': 'برج سكاي لاين',
      Commercial: 'تجاري فاخر',
    },
    statuses: {
      Available: 'متاح',
      'Private Viewing': 'معاينة خاصة',
      'Pre-Completion': 'قيد الإنجاز',
    },
    residences: {
      eyebrow: 'محفظة مختارة',
      title: 'العقارات المميزة',
      subtitle: (visible: number, total: number) =>
        `عرض ${visible} من أصل ${total} عقاراً معمارياً مختاراً وفق أعلى معايير النقاء الإنشائي وتوجيه الضوء الطبيعي.`,
      tabs: {
        all: 'الكل',
        penthouses: 'بنتهاوس',
        villas: 'فلل',
        commercial: 'تجاري',
      },
      resetFilters: 'إعادة ضبط الفلاتر',
      emptyTitle: 'لا توجد عقارات مطابقة للاختيار الحالي.',
      emptySubtitle:
        'بدّل تبويبات الفئات أو أعد ضبط معايير البحث لعرض المحفظة الكاملة.',
      showAllCategories: 'عرض جميع الفئات',
      sqm: 'م²',
      sqft: 'قدم²',
      beds: 'غرف',
      flagship: 'مقر رئيسي',
    },
    drawer: {
      closeAria: 'إغلاق تفاصيل العقار',
      guideValuation: 'القيمة الاسترشادية',
      area: 'المساحة',
      levels: 'الطوابق',
      levelsValue: '٥ طوابق',
      bedrooms: 'غرف النوم',
      suitesSuffix: 'أجنحة',
      bathrooms: 'دورات المياه',
      completion: 'سنة التسليم',
      highlightsTitle: 'أبرز المزايا المعمارية',
      specsTitle: 'المواصفات الهندسية',
      architect: 'المعماري',
      facade: 'الواجهة',
      ceilingHeight: 'ارتفاع السقف الصافي',
      glazing: 'نظام الزجاج',
      coordinates: 'الإحداثيات',
      requestViewing: 'طلب معاينة خاصة',
    },
    story: {
      eyebrow: 'القصة المعمارية والهندسة',
      headlinePrefix: 'دقة هندسية صُممت ',
      headlineAccent: 'للضوء',
      headlineSuffix: ' والخلود.',
      narrative:
        'يبدأ كل مشروع في سكاي لاين إستيتس بدراسة مسار الشمس والحد الأدنى من العناصر الإنشائية. ومن خلال دمج الزجاج فائق الصفاء مع الخرسانة البيضاء المشدودة، نُلغي الحدود البصرية بين هدوء الداخل وامتداد الأفق.',
      pillars: [
        {
          title: 'هندسة الزجاج',
          description:
            'ألواح زجاجية ثلاثية الطبقات منخفضة الحديد بنفاذية ضوئية تبلغ ٩١٪.',
        },
        {
          title: 'دقة مليمترية',
          description:
            'كوابيل فولاذية معايرة بالليزر وعتبات أرضية مستوية بالكامل.',
        },
        {
          title: 'سكون صوتي',
          description:
            'عزل غلاف معماري بمعايير المتاحف يخفض الضجيج الداخلي دون ٢٦ ديسيبل.',
        },
      ],
      milestonesTitle: 'محطات التطوير',
      milestones: [
        {
          year: '٢٠١٨',
          phase: '٠١ // التأسيس الإنشائي',
          title: 'معيار الكوابيل المشدودة',
          detail:
            'ابتكار بلاطات خرسانية بيضاء فائقة النحافة بامتداد ٩ أمتار دون أعمدة زاوية.',
        },
        {
          year: '٢٠٢١',
          phase: '٠٢ // دقة الواجهات',
          title: 'واجهات زجاجية عازلة للصوت',
          detail:
            'شراكة مع مصانع سويسرية لإنتاج ألواح زجاجية بارتفاع ٤.٥ متر وعزل صوتي فائق.',
        },
        {
          year: '٢٠٢٤',
          phase: '٠٣ // التوازن الحراري',
          title: 'أغلفة حرارية صفرية الانبعاث',
          detail:
            'دمج التبريد الأرضي عبر الحجر الجيري مع الزجاج الذكي المتحكم بالإشعاع الشمسي.',
        },
        {
          year: '٢٠٢٦',
          phase: '٠٤ // الأفق العالمي',
          title: 'ثماني عواصم معمارية',
          detail:
            'تسليم مساكن سماوية وأجنحة تجارية زجاجية في زيورخ وكاب فيرا ودبي وكيوتو وسنغافورة وجنيف.',
        },
      ],
      metrics: [
        {
          id: 'units',
          label: 'الوحدات المنجزة',
          suffix: '+',
          sublabel: 'مساكن فاخرة ومقرات أيقونية',
        },
        {
          id: 'area',
          label: 'المساحة المسلمة',
          suffix: ' م²',
          sublabel: 'زجاج وخرسانة معمارية دقيقة',
        },
        {
          id: 'satisfaction',
          label: 'رضا العملاء',
          suffix: '%',
          sublabel: 'تقييم التدقيق بعد التسليم',
        },
      ],
    },
    viewing: {
      eyebrow: 'مكتب الاستشارات الخاصة',
      headlinePrefix: 'رتّب ',
      headlineAccent: 'معاينة',
      headlineSuffix: ' معمارية خاصة.',
      subtitle:
        'تُدار كل جولة بسرية تامة برفقة مستشار معماري أول، شاملةً المخططات الإنشائية ودراسات الإضاءة وشروط الاستحواذ الخاصة.',
      activeDossier: 'الملف المعماري المختار',
      fullNameLabel: 'الاسم الكامل',
      fullNamePlaceholder: 'ليلى المنصور',
      contactLabel: 'الهاتف أو البريد الإلكتروني',
      contactPlaceholder: '+971 50 480 1290 / layla@atelier.ae',
      propertyLabel: 'العقار المفضل',
      dateLabel: 'تاريخ الزيارة المفضل',
      submit: 'طلب معاينة خاصة',
      responseTime: 'الرد خلال ساعتين عمل',
      validationRequired: 'يرجى تعبئة جميع الحقول المطلوبة قبل الإرسال.',
      confirmTitle: 'تم تأكيد طلب المعاينة الخاصة',
      confirmBodyPrefix: 'شكراً لك، ',
      confirmBodyMiddle:
        '. قام مستشارنا الأول بحجز ملفك المعماري الخاص وسيتواصل معك عبر ',
      residenceField: 'العقار',
      dateField: 'التاريخ المفضل',
      flexibleSchedule: 'موعد مرن',
      escortNote: 'مرافقة خاصة ومخططات هندسية مشمولة',
      scheduleAnother: 'حجز معاينة أخرى',
    },
    footer: {
      statement:
        'وساطة معمارية دولية تختص بوحدات البنتهاوس الزجاجية المعلّقة، الفلل الساحلية، والمقرات التجارية الفاخرة.',
      citiesPill: 'زيورخ · كاب فيرا · دبي · كيوتو · طوكيو',
      navTitle: 'التنقل',
      navLinks: {
        overview: 'نظرة عامة',
        residences: 'العقارات المميزة',
        story: 'القصة المعمارية',
        impact: 'الأثر العالمي',
        viewing: 'معاينة خاصة',
      },
      desksTitle: 'المكاتب وساعات العمل',
      address: 'بانهوف شتراسه ٤٢، ٨٠٠١ زيورخ، سويسرا',
      hours: 'الإثنين – السبت: ٠٩:٠٠ – ١٩:٠٠ بتوقيت وسط أوروبا (بموعد مسبق)',
      rights: (year: number) => `© ${year} سكاي لاين إستيتس. جميع الحقوق محفوظة.`,
      dossierTag: 'الملف المعماري',
    },
    properties: {
      'se-01': {
        title: 'بنتهاوس الكريستال',
        subtitle: 'جناح زجاجي معلّق بارتفاع مزدوج يطل على بحيرة زيورخ',
        city: 'زيورخ',
        district: 'رصيف زيفيلد',
        country: 'سويسرا',
        description:
          'صُمم بزجاج إنشائي منخفض الحديد وبلاطات خرسانية بيضاء مشدودة ليؤطّر إطلالات الألب والبحيرة في سكون صوتي تام.',
        highlights: [
          'بهو مصعد خاص ببوابة زجاجية بيومترية',
          'واجهات فيتروكسا آلية بدون إطارات بزاوية ٢٧٠ درجة',
          'تبريد أرضي حراري عبر الحجر الجيري المصقول',
          'مسبح عاكس على السطح ودرج منحوت مضاء سماوياً',
        ],
        architect: 'أتيليه فيكتور زيورخ',
        facadeMaterial: 'زجاج ثلاثي منخفض الحديد وألمنيوم مؤكسد',
        glazing: 'زجاج ثلاثي عازل للصوت والحرارة',
      },
      'se-02': {
        title: 'فيلا الأفق اللازوردي',
        subtitle: 'صرح ساحلي بسيط معلّق فوق مياه البحر المتوسط',
        city: 'سان جان كاب فيرا',
        district: 'بوانت سان أوبيس',
        country: 'فرنسا',
        description:
          'ترتكز على الحجر الجيري الساحلي وتجمع بين الكوابيل الفولاذية البيضاء النحيفة ومسبح إنفينيتي بطول ٢٨ متراً يندمج مع الأفق.',
        highlights: [
          'مسبح إنفينيتي معلّق بطول ٢٨ متراً يطل على الخليج',
          'جناح استشفاء تحت الأرض يضم حماماً تقليدياً وغرفة تبريد',
          'وصول مباشر لمرسى بحري خاص',
          'نظام إضاءة متحفي يتحكم بالرطوبة والأشعة فوق البنفسجية',
        ],
        architect: 'استوديو كينغو وشركاه',
        facadeMaterial: 'خرسانة معمارية بيضاء بحرية وزجاج إنشائي',
        glazing: 'جدران زجاجية منزلقة مقاومة للأعاصير',
      },
      'se-03': {
        title: 'مسكن سولاريس السماوي',
        subtitle: 'طابق كامل في برج شبكي زجاجي أيقوني',
        city: 'دبي',
        district: 'منطقة بوابة مركز دبي المالي',
        country: 'الإمارات العربية المتحدة',
        description:
          'يشغل الطابق الثاني والستين بالكامل في برج سولاريس، ويضم بهواً سماوياً داخلياً وصالونات زاوية خالية من الأعمدة.',
        highlights: [
          'إطلالات بانورامية ٣٦٠ درجة على أفق دبي من الطابق ٦٢',
          'حديقة شتوية سماوية بكاسرات شمس آلية',
          'مصعد سيارات سماوي خاص يتسع لأربع مركبات',
          'خدمة كونسيرج معماري على مدار الساعة ومهبط مروحيات',
        ],
        architect: 'أتيليه فوستر وميريديان',
        facadeMaterial: 'شبكة فولاذية بيضاء وزجاج منخفض الانبعاث',
        glazing: 'زجاج ذكي متغير التعتيم',
      },
      'se-04': {
        title: 'جناح كامو الزجاجي',
        subtitle: 'ملاذ هندسي هادئ بجوار حدائق المياه الساكنة',
        city: 'كيوتو',
        district: 'أوكازاكي',
        country: 'اليابان',
        description:
          'مستوحى من صفاء النسب اليابانية، يطفو جناح كامو برشاقة فوق حوض مائي عاكس يجمع بين الإطارات الفولاذية البيضاء وسكون الماء.',
        highlights: [
          'حوض مائي محيطي عاكس مع مدخل أحجار متدرجة',
          'صالة معيشة رئيسية خالية من الأعمدة بطول ١٨ متراً',
          'حمام ينابيع معدنية خاص مكسو بالرخام الأبيض',
          'أسقف صوتية نقية بتصميم بسيط',
        ],
        architect: 'مختبر تاكاهاشي الفراغي',
        facadeMaterial: 'زجاج إنشائي فائق الصفاء وتيتانيوم مصقول',
        glazing: 'زجاج مزدوج معزول زلزالياً وصوتياً',
      },
      'se-05': {
        title: 'أتريوم مارينا باي',
        subtitle: 'بنتهاوس سماوي بمسبح زجاجي معلّق',
        city: 'سنغافورة',
        district: 'مارينا ساوث',
        country: 'سنغافورة',
        description:
          'صُمم للتهوية الطبيعية والإضاءة الاستوائية في الأعالي، ويتمحور حول فناء داخلي مزدوج الارتفاع ومسبح أكريليك معلّق.',
        highlights: [
          'مسبح سماوي معلّق بأرضية أكريليك يطل على المضيق',
          'فناء تهوية طبيعية ثلاثي الاتجاهات',
          'جزيرة مطبخ منحوتة من الكوريان الأبيض والفولاذ',
          'نظام إضاءة ومناخ معماري ذكي متكامل',
        ],
        architect: 'ووها وأكسيس مينيمال',
        facadeMaterial: 'زعانف ألمنيوم بيضاء مثقبة وزجاج منخفض الانبعاث',
        glazing: 'زجاج استوائي عازل للحرارة والصوت',
      },
      'se-06': {
        title: 'إقامة كومو بروميناد',
        subtitle: 'عقار حداثي من الزجاج والحجر الجيري على ضفاف البحيرة',
        city: 'لاجليو',
        district: 'الضفة الغربية لبحيرة كومو',
        country: 'إيطاليا',
        description:
          'يقع مباشرة على الشاطئ الغربي لبحيرة كومو، موازناً بين ألواح الحجر الأبيض الهندسية والزجاج المنزلق مع مرفأ قوارب خاص.',
        highlights: [
          'مرفأ قوارب معماري خاص برافعة هيدروليكية',
          'واجهة مائية مباشرة بطول ٤٢ متراً على بحيرة كومو',
          'شرفة طعام زجاجية معلّقة فوق سطح الماء',
          'قبو تخزين تحت الأرض متحكم بدرجة حرارته',
        ],
        architect: 'استوديو بيليني مينيمال',
        facadeMaterial: 'حجر فيتشنزا الأبيض المصقول وزجاج إنشائي',
        glazing: 'نوافذ فيتروكسا آلية بدون عتبات',
      },
      'se-07': {
        title: 'أتريوم الرون الزجاجي',
        subtitle: 'مقر رئيسي للخدمات المصرفية الخاصة ومعرض معماري',
        city: 'جنيف',
        district: 'شارع دو رون',
        country: 'سويسرا',
        description:
          'صرح زجاجي إنشائي من خمسة طوابق على شارع دو رون، يضم بهو إضاءة طبيعية مركزياً وقاعات اجتماعات معزولة صوتياً.',
        highlights: [
          'جدار ستائري زجاجي ثلاثي الطبقات بارتفاع كامل',
          'تراس استقبال خاص على السطح مطل على بحيرة جنيف',
          'خزنة تحت الأرض ومدخل تنفيذي مستقل',
          'نظام طاقة حرارية أرضية حاصل على تصنيف LEED البلاتيني',
        ],
        architect: 'استوديو هيرتزوغ وهيلفيتيا',
        facadeMaterial: 'زجاج إنشائي منخفض الحديد وفولاذ أبيض مصقول',
        glazing: 'زجاج ثلاثي عازل للصوت والإشعاع',
      },
      'se-08': {
        title: 'جناح أوياما لومينا',
        subtitle: 'أتيليه رئيسي منحوت من الفولاذ الأبيض في مينامي أوياما',
        city: 'طوكيو',
        district: 'مينامي أوياما',
        country: 'اليابان',
        description:
          'صُمم كصالة عرض معمارية فائقة النقاء ومقر لمكتب عائلي، يجمع بين مساحات العرض الخالية من الأعمدة وزعانف الزجاج المصنفر.',
        highlights: [
          'طابق عرض واستقبال خالٍ من الأعمدة بعرض ٢٢ متراً',
          'كاسرات زجاجية خارجية آلية بالسيراميك',
          'حديقة تأمل داخلية عاكسة في طابق الميزانين',
          'هندسة عزل قاعدي مقاوم للزلازل',
        ],
        architect: 'مختبر تاكاهاشي الفراغي',
        facadeMaterial: 'زجاج معماري مصنفر وفولاذ أبيض مطفي',
        glazing: 'جدار ستائري مزدوج عازل للصوت',
      },
    },
  },
};
