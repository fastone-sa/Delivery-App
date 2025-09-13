const Constants = {
  THEMES: {
    LIGHT: {
      primary: '#2563eb',
      secondary: '#059669',
      accent: '#7c3aed',
      background: '#f8fafc',
      card: '#ffffff',
      text: '#1e293b',
      border: '#e2e8f0'
    },
    DARK: {
      primary: '#3b82f6',
      secondary: '#10b981',
      accent: '#8b5cf6',
      background: '#0f172a',
      card: '#1e293b',
      text: '#f8fafc',
      border: '#334155'
    }
  },

  PLATFORMS: [
    {
      id: 'tiktok',
      name: 'TikTok (@aboans473)',
      icon: '🎵',
      color: '#fe2c55',
      url: 'https://www.tiktok.com/@aboans473'
    },
    {
      id: 'instagram',
      name: 'Instagram (@mrtdhmd103)',
      icon: '📸',
      color: '#bc2a8d',
      url: 'https://www.instagram.com/mrtdhmd103/'
    },
    {
      id: 'youtube',
      name: 'YouTube (مرتضى أحمد - ل6ف)',
      icon: '▶️',
      color: '#ff0000',
      url: 'https://www.youtube.com/@%D9%85%D8%B1%D8%AA%D8%B6%D9%89%D8%A3%D8%AD%D9%85%D8%AF-%D9%846%D9%81'
    }
  ],

  AFFILIATE_NETWORKS: [
    { id: 'amazon', name: 'Amazon', icon: '🛒', commissionRange: '4-10%', color: '#ff9900' },
    { id: 'aliexpress', name: 'AliExpress', icon: '🌏', commissionRange: '5-15%', color: '#dd2222' },
    { id: 'tiktokshop', name: 'TikTok Shop', icon: '🎵', commissionRange: '10-30%', color: '#fe2c55' },
    { id: 'partnerstack', name: 'PartnerStack', icon: '📈', commissionRange: '15-25%', color: '#4a6cf7' },
    { id: 'refersion', name: 'Refersion', icon: '💼', commissionRange: '10-20%', color: '#2563eb' }
  ],

  VIDEO_TEMPLATES: [
    {
      id: 'tech_review',
      name: 'مراجعة تقنية',
      promptAr: 'شاب عربي يرتدي جلباب أبيض يشرح مميزات {product} أمام الخلفية الصحراوية، إضاءة سينمائية',
      promptEn: 'A young Arab man wearing white thoub explains {product} features in desert cinematic lighting'
    },
    {
      id: 'fashion_show',
      name: 'عرض أزياء',
      promptAr: 'عارضة أزياء ترتدي {product} في شارع دبي الحديث مع إضاءة غروب الشمس',
      promptEn: 'Fashion model wearing {product} on modern Dubai street with sunset lighting'
    },
    {
      id: 'unboxing',
      name: 'فتح العلبة',
      promptAr: 'فتح علبة {product} مع تعابير متحمسة وإضاءة استوديو احترافية',
      promptEn: 'Unboxing {product} with excited expressions and professional studio lighting'
    },
    {
      id: 'lifestyle',
      name: 'نمط الحياة',
      promptAr: 'شخص يستخدم {product} في حياته اليومية مع لقطات جذابة وموسيقى ممتعة',
      promptEn: 'Person using {product} in daily life with attractive shots and fun music'
    },
    {
      id: 'comparison',
      name: 'مقارنة',
      promptAr: 'مقارنة بين {product} ومنتج آخر مع إبراز المميزات والعيوب',
      promptEn: 'Comparison between {product} and another product highlighting pros and cons'
    }
  ],

  HASHTAGS: {
    ar: ['#shorts', '#fyp', '#عربي', '#تخفيضات', '#عروض', '#كاميرا', '#ايفون', '#هدية', '#تسوق', '#عمولة', '#تقنية', '#جديد', '#ترند', '#مشاهير', '#مراجعات'],
    en: ['#shorts', '#fyp', '#viral', '#discount', '#sale', '#camera', '#iphone', '#giveaway', '#shopping', '#affiliate', '#tech', '#new', '#trending', '#influencer', '#reviews']
  },

  AI_MODELS: [
    { id: 'kling', name: 'Kling AI', description: 'Advanced text-to-video generation', icon: '🤖' },
    { id: 'pika', name: 'Pika Labs', description: 'High-quality video generation', icon: '🎬' },
    { id: 'runway', name: 'Runway ML', description: 'Professional video editing with AI', icon: '🎥' },
    { id: 'synthesia', name: 'Synthesia', description: 'AI avatars for video creation', icon: '👤' }
  ],

  KLING_AI: {
    DURATIONS: [6, 10, 15, 30],
    RATIOS: ["9:16", "16:9", "1:1", "4:5"]
  },

  ANALYTICS_METRICS: [
    { id: 'revenue', name: 'Revenue', icon: '💰', color: 'blue' },
    { id: 'views', name: 'Views', icon: '👁️', color: 'green' },
    { id: 'ctr', name: 'CTR', icon: '📈', color: 'orange' },
    { id: 'conversionRate', name: 'Conversion Rate', icon: '🔄', color: 'purple' },
    { id: 'roi', name: 'ROI', icon: '📊', color: 'pink' }
  ]
};

export default Constants;
