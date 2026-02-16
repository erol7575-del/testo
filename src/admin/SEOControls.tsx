import { useState, useEffect } from 'react';
import { 
  Search, Settings, CheckCircle2,
  Save, RotateCcw, ToggleLeft, ToggleRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface SEOCheckConfig {
  id: string;
  name: string;
  description: string;
  category: string;
  enabled: boolean;
  weight: number;
  recommendation: string;
}

const defaultChecks: SEOCheckConfig[] = [
  // Common SEO
  { id: 'meta-title', name: 'Meta Title Test', description: 'Title etiketi kontrolü', category: 'common', enabled: true, weight: 10, recommendation: '50-60 karakter arası title kullanın' },
  { id: 'meta-desc', name: 'Meta Description', description: 'Description etiketi kontrolü', category: 'common', enabled: true, weight: 8, recommendation: '150-160 karakter arası description kullanın' },
  { id: 'headings', name: 'Heading Tags', description: 'H1-H6 başlık yapısı', category: 'common', enabled: true, weight: 9, recommendation: 'Her sayfada bir H1 kullanın' },
  { id: 'robots', name: 'Robots.txt', description: 'Robots.txt dosyası kontrolü', category: 'common', enabled: true, weight: 7, recommendation: 'Robots.txt dosyası ekleyin' },
  { id: 'sitemap', name: 'XML Sitemap', description: 'Site haritası kontrolü', category: 'common', enabled: true, weight: 7, recommendation: 'XML sitemap ekleyin' },
  { id: 'image-alt', name: 'Image Alt Tags', description: 'Görsel alt etiketleri', category: 'common', enabled: true, weight: 6, recommendation: 'Tüm görsellere alt etiketi ekleyin' },
  
  // Speed
  { id: 'page-size', name: 'Page Size', description: 'Sayfa boyutu kontrolü', category: 'speed', enabled: true, weight: 8, recommendation: 'Sayfa boyutunu 500KB altında tutun' },
  { id: 'gzip', name: 'GZIP Compression', description: 'Sıkıştırma kontrolü', category: 'speed', enabled: true, weight: 7, recommendation: 'GZIP sıkıştırmasını etkinleştirin' },
  { id: 'cache', name: 'Browser Caching', description: 'Önbellek kontrolü', category: 'speed', enabled: true, weight: 6, recommendation: 'Önbellek başlıkları ekleyin' },
  { id: 'minify', name: 'Minification', description: 'Kod minifikasyonu', category: 'speed', enabled: true, weight: 5, recommendation: 'CSS ve JS dosyalarını minify edin' },
  { id: 'lcp', name: 'Largest Contentful Paint', description: 'LCP metriği', category: 'speed', enabled: true, weight: 9, recommendation: 'LCP 2.5 saniyenin altında olmalı' },
  { id: 'cls', name: 'Cumulative Layout Shift', description: 'CLS metriği', category: 'speed', enabled: true, weight: 8, recommendation: 'CLS 0.1\'in altında olmalı' },
  
  // Security
  { id: 'https', name: 'HTTPS/SSL', description: 'SSL sertifikası kontrolü', category: 'security', enabled: true, weight: 10, recommendation: 'HTTPS kullanın' },
  { id: 'hsts', name: 'HSTS Header', description: 'HSTS güvenlik başlığı', category: 'security', enabled: true, weight: 6, recommendation: 'HSTS başlığı ekleyin' },
  { id: 'canonical', name: 'URL Canonicalization', description: 'Canonical URL kontrolü', category: 'security', enabled: true, weight: 7, recommendation: 'www yönlendirmesi yapın' },
  { id: 'mixed-content', name: 'Mixed Content', description: 'Karışık içerik kontrolü', category: 'security', enabled: true, weight: 8, recommendation: 'HTTPS üzerinden tüm kaynakları yükleyin' },
  
  // Mobile
  { id: 'viewport', name: 'Viewport Meta', description: 'Viewport etiketi kontrolü', category: 'mobile', enabled: true, weight: 9, recommendation: 'Viewport meta etiketi ekleyin' },
  { id: 'responsive', name: 'Responsive Design', description: 'Responsive tasarım kontrolü', category: 'mobile', enabled: true, weight: 8, recommendation: 'Responsive tasarım kullanın' },
  { id: 'touch-targets', name: 'Touch Targets', description: 'Dokunma hedefleri', category: 'mobile', enabled: true, weight: 6, recommendation: 'Dokunma hedefleri en az 48x48px olmalı' },
  { id: 'font-size', name: 'Font Size', description: 'Yazı boyutu kontrolü', category: 'mobile', enabled: true, weight: 5, recommendation: 'Minimum 16px font boyutu kullanın' },
  
  // Advanced
  { id: 'structured-data', name: 'Structured Data', description: 'Yapısal veri kontrolü', category: 'advanced', enabled: true, weight: 7, recommendation: 'Schema.org markup ekleyin' },
  { id: 'canonical-tag', name: 'Canonical Tag', description: 'Canonical etiket kontrolü', category: 'advanced', enabled: true, weight: 6, recommendation: 'Canonical etiket kullanın' },
  { id: '404-page', name: 'Custom 404', description: 'Özel 404 sayfası', category: 'advanced', enabled: true, weight: 4, recommendation: 'Özel 404 sayfası oluşturun' },
  { id: 'backlinks', name: 'Backlinks', description: 'Backlink analizi', category: 'advanced', enabled: true, weight: 5, recommendation: 'Kaliteli backlinkler edinin' },
];

export const SEOControls = () => {
  const [checks, setChecks] = useState<SEOCheckConfig[]>(defaultChecks);
  const [hasChanges, setHasChanges] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('seo_checks_config');
    if (stored) {
      setChecks(JSON.parse(stored));
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('seo_checks_config', JSON.stringify(checks));
    setHasChanges(false);
    toast.success('SEO kontrol ayarları kaydedildi!');
  };

  const handleReset = () => {
    if (confirm('Tüm SEO kontrolleri varsayılana sıfırlanacak. Emin misiniz?')) {
      localStorage.removeItem('seo_checks_config');
      setChecks(defaultChecks);
      setHasChanges(false);
      toast.success('Varsayılan ayarlara döndürüldü');
    }
  };

  const toggleCheck = (id: string) => {
    setChecks(prev => prev.map(check => 
      check.id === id ? { ...check, enabled: !check.enabled } : check
    ));
    setHasChanges(true);
  };

  const updateCheck = (id: string, field: keyof SEOCheckConfig, value: any) => {
    setChecks(prev => prev.map(check => 
      check.id === id ? { ...check, [field]: value } : check
    ));
    setHasChanges(true);
  };

  const filteredChecks = checks.filter(check => 
    check.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    check.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getCategoryStats = (category: string) => {
    const categoryChecks = checks.filter(c => c.category === category);
    const enabled = categoryChecks.filter(c => c.enabled).length;
    return { total: categoryChecks.length, enabled };
  };

  const categories = [
    { id: 'common', name: 'Genel SEO', icon: Search, color: 'text-blue-400' },
    { id: 'speed', name: 'Hız Optimizasyonu', icon: Settings, color: 'text-yellow-400' },
    { id: 'security', name: 'Güvenlik', icon: CheckCircle2, color: 'text-red-400' },
    { id: 'mobile', name: 'Mobil Uyumluluk', icon: CheckCircle2, color: 'text-purple-400' },
    { id: 'advanced', name: 'Gelişmiş SEO', icon: Settings, color: 'text-emerald-400' },
  ];

  return (
    <div className="space-y-6">
      {/* Action Bar */}
      <div className="flex items-center justify-between p-4 bg-slate-900 border border-slate-800 rounded-xl">
        <div className="flex items-center gap-4">
          {hasChanges && (
            <span className="px-3 py-1 bg-amber-500/20 text-amber-400 text-sm rounded-full">
              Kaydedilmemiş değişiklikler var
            </span>
          )}
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={handleReset}
            className="border-slate-700 text-slate-300 hover:bg-slate-800"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Sıfırla
          </Button>
          <Button
            onClick={handleSave}
            disabled={!hasChanges}
            className="bg-indigo-600 hover:bg-indigo-700 text-white"
          >
            <Save className="w-4 h-4 mr-2" />
            Kaydet
          </Button>
        </div>
      </div>

      {/* Category Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {categories.map((cat) => {
          const stats = getCategoryStats(cat.id);
          return (
            <Card key={cat.id} className="bg-slate-900 border-slate-800">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <cat.icon className={`w-4 h-4 ${cat.color}`} />
                  <span className="text-sm text-slate-400">{cat.name}</span>
                </div>
                <p className="text-2xl font-bold text-white">
                  {stats.enabled}<span className="text-slate-500 text-lg">/{stats.total}</span>
                </p>
                <p className="text-xs text-slate-500">aktif kontrol</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
        <Input
          placeholder="Kontrol ara..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-slate-800 border-slate-700 text-white"
        />
      </div>

      {/* Checks List */}
      <Tabs defaultValue="common" className="space-y-6">
        <TabsList className="bg-slate-900 border border-slate-800 p-1 flex-wrap h-auto">
          {categories.map((cat) => (
            <TabsTrigger 
              key={cat.id} 
              value={cat.id}
              className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white"
            >
              {cat.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((cat) => (
          <TabsContent key={cat.id} value={cat.id} className="space-y-4">
            {filteredChecks
              .filter(check => check.category === cat.id)
              .map((check) => (
                <Card key={check.id} className="bg-slate-900 border-slate-800">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center gap-3">
                          <h4 className="text-white font-medium">{check.name}</h4>
                          {check.enabled ? (
                            <Badge className="bg-emerald-500/20 text-emerald-400">Aktif</Badge>
                          ) : (
                            <Badge className="bg-slate-500/20 text-slate-400">Pasif</Badge>
                          )}
                        </div>
                        <p className="text-sm text-slate-400">{check.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-xs text-slate-500">Öneri Mesajı</label>
                            <Textarea
                              value={check.recommendation}
                              onChange={(e) => updateCheck(check.id, 'recommendation', e.target.value)}
                              rows={2}
                              className="bg-slate-800 border-slate-700 text-white text-sm"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs text-slate-500">Ağırlık (Puan)</label>
                            <Input
                              type="number"
                              min={1}
                              max={10}
                              value={check.weight}
                              onChange={(e) => updateCheck(check.id, 'weight', parseInt(e.target.value))}
                              className="bg-slate-800 border-slate-700 text-white"
                            />
                          </div>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => toggleCheck(check.id)}
                        className="ml-4 p-2"
                      >
                        {check.enabled ? (
                          <ToggleRight className="w-8 h-8 text-emerald-400" />
                        ) : (
                          <ToggleLeft className="w-8 h-8 text-slate-600" />
                        )}
                      </button>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};
