// Site Configuration - Admin Panel'den düzenlenebilir
export const siteConfig = {
  // Genel Site Ayarları
  site: {
    name: 'SEO Audit Pro',
    description: 'Web sitenizin SEO performansını kapsamlı şekilde analiz edin',
    logo: '/logo.svg',
    favicon: '/favicon.ico',
  },

  // Hero Bölümü
  hero: {
    badge: 'Profesyonel SEO Analiz Aracı',
    title: 'SEO Audit',
    titleHighlight: 'Pro',
    description: 'Web sitenizin SEO performansını kapsamlı kategorilerde analiz edin. Hız, güvenlik, mobil uyumluluk ve gelişmiş SEO metriklerini tek platformda değerlendirin.',
    primaryButton: 'Ücretsiz Analiz Başlat',
    secondaryButton: 'Örnek Rapor Görüntüle',
    stats: [
      { value: '50+', label: 'SEO Kontrolü', icon: 'Search' },
      { value: '5', label: 'Kategori', icon: 'BarChart3' },
      { value: '< 3s', label: 'Analiz Süresi', icon: 'Zap' },
      { value: '100%', label: 'Güvenli', icon: 'Shield' },
    ],
  },

  // Özellikler Bölümü
  features: {
    title: 'Kapsamlı SEO Analizi',
    subtitle: '50+ farklı kontrol noktası ile web sitenizin tüm SEO yönlerini detaylı şekilde inceliyoruz',
    items: [
      {
        icon: 'Search',
        title: 'Meta Etiket Analizi',
        description: 'Title, description, Open Graph ve Twitter Card meta etiketlerini kontrol eder.',
        category: 'Common SEO',
      },
      {
        icon: 'FileSearch',
        title: 'Başlık Yapısı',
        description: 'H1-H6 başlık etiketlerinin doğru kullanımını analiz eder.',
        category: 'Common SEO',
      },
      {
        icon: 'Globe',
        title: 'Site Haritası',
        description: 'XML sitemap ve robots.txt dosyalarının varlığını kontrol eder.',
        category: 'Common SEO',
      },
      {
        icon: 'Gauge',
        title: 'Sayfa Hızı',
        description: 'LCP, CLS ve FID Core Web Vitals metriklerini ölçer.',
        category: 'Speed',
      },
      {
        icon: 'Zap',
        title: 'Kod Optimizasyonu',
        description: 'HTML, CSS ve JavaScript sıkıştırma durumunu kontrol eder.',
        category: 'Speed',
      },
      {
        icon: 'Server',
        title: 'CDN Kullanımı',
        description: 'Statik dosyaların CDN üzerinden sunulup sunulmadığını analiz eder.',
        category: 'Speed',
      },
      {
        icon: 'Lock',
        title: 'SSL/HTTPS',
        description: 'HTTPS yapılandırması ve sertifika durumunu kontrol eder.',
        category: 'Security',
      },
      {
        icon: 'Shield',
        title: 'Güvenlik Başlıkları',
        description: 'HSTS, X-Frame-Options ve diğer güvenlik başlıklarını analiz eder.',
        category: 'Security',
      },
      {
        icon: 'Code',
        title: 'Canonical URL',
        description: 'www ve non-www yönlendirmelerini kontrol eder.',
        category: 'Security',
      },
      {
        icon: 'Smartphone',
        title: 'Mobil Uyumluluk',
        description: 'Viewport ayarları ve responsive tasarımı kontrol eder.',
        category: 'Mobile',
      },
      {
        icon: 'BarChart3',
        title: 'Dokunma Hedefleri',
        description: 'Mobil cihazlarda dokunma hedeflerinin boyutunu analiz eder.',
        category: 'Mobile',
      },
      {
        icon: 'Settings',
        title: 'Yapısal Veri',
        description: 'Schema.org markup ve zengin snippet desteğini kontrol eder.',
        category: 'Advanced',
      },
    ],
  },

  // Fiyatlandırma
  pricing: {
    title: 'Premium Plan',
    price: 299,
    currency: '₺',
    period: '/ay',
    features: [
      'Sınırsız SEO Analizi',
      'Detaylı PDF Raporları',
      '7/24 Teknik Destek',
      'Rakip Analizi',
      'API Erişimi',
      'Özel Dashboard',
    ],
    buttonText: 'Premium\'a Yükselt',
  },

  // Footer
  footer: {
    description: 'Web sitenizin SEO performansını kapsamlı şekilde analiz edin. Hız, güvenlik, mobil uyumluluk ve daha fazlasını tek platformda değerlendirin.',
    links: {
      categories: ['Genel SEO', 'Hız Optimizasyonu', 'Sunucu & Güvenlik', 'Mobil Uyumluluk', 'Gelişmiş SEO'],
      resources: ['Dokümantasyon', 'SEO Rehberi', 'SSS', 'Gizlilik Politikası', 'Kullanım Şartları'],
    },
    copyright: `© ${new Date().getFullYear()} SEO Audit Pro. Tüm hakları saklıdır.`,
  },

  // SEO Kategorileri
  seoCategories: [
    { id: 'common-seo', name: 'Common SEO Issues', icon: 'Search' },
    { id: 'speed', name: 'Speed Optimizations', icon: 'Zap' },
    { id: 'security', name: 'Server & Security', icon: 'Shield' },
    { id: 'mobile', name: 'Mobile Usability', icon: 'Smartphone' },
    { id: 'advanced', name: 'Advanced SEO', icon: 'Settings' },
  ],

  // Tema Renkleri
  theme: {
    primary: '#6366f1',
    primaryHover: '#4f46e5',
    secondary: '#8b5cf6',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    background: '#020617',
    surface: '#0f172a',
    text: '#f8fafc',
    textMuted: '#94a3b8',
  },
};

// Config güncelleme fonksiyonu (localStorage ile)
export const updateConfig = (newConfig: Partial<typeof siteConfig>) => {
  const currentConfig = JSON.parse(localStorage.getItem('site_config') || JSON.stringify(siteConfig));
  const updatedConfig = { ...currentConfig, ...newConfig };
  localStorage.setItem('site_config', JSON.stringify(updatedConfig));
  return updatedConfig;
};

// Config getirme fonksiyonu
export const getConfig = () => {
  const stored = localStorage.getItem('site_config');
  if (stored) {
    return { ...siteConfig, ...JSON.parse(stored) };
  }
  return siteConfig;
};

export default siteConfig;
