import { useState, useEffect } from 'react';
import { Save, RotateCcw, Type, FileText, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { siteConfig as defaultConfig, getConfig, updateConfig } from '@/config/site-config';

export const SiteSettings = () => {
  const [config, setConfig] = useState(defaultConfig);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    const savedConfig = getConfig();
    setConfig(savedConfig);
  }, []);

  const handleSave = () => {
    updateConfig(config);
    setHasChanges(false);
    toast.success('Ayarlar kaydedildi! Değişiklikler sayfa yenilendiğinde aktif olacak.');
  };

  const handleReset = () => {
    if (confirm('Tüm değişiklikler sıfırlanacak. Emin misiniz?')) {
      localStorage.removeItem('site_config');
      setConfig(defaultConfig);
      setHasChanges(false);
      toast.success('Varsayılan ayarlara döndürüldü');
    }
  };

  const updateField = (section: string, field: string, value: any) => {
    setConfig(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [field]: value
      }
    }));
    setHasChanges(true);
  };

  const updateNestedField = (section: string, index: number, field: string, value: string) => {
    setConfig(prev => {
      const items = [...(prev[section as keyof typeof prev] as any[])];
      items[index] = { ...items[index], [field]: value };
      return { ...prev, [section]: items };
    });
    setHasChanges(true);
  };

  return (
    <div className="space-y-6">
      {/* Action Bar */}
      <div className="flex items-center justify-between p-4 bg-slate-900 border border-slate-800 rounded-xl">
        <div className="flex items-center gap-2">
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

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="bg-slate-900 border border-slate-800 p-1">
          <TabsTrigger value="general" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
            <Globe className="w-4 h-4 mr-2" />
            Genel
          </TabsTrigger>
          <TabsTrigger value="hero" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
            <Type className="w-4 h-4 mr-2" />
            Hero Bölümü
          </TabsTrigger>
          <TabsTrigger value="features" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
            <FileText className="w-4 h-4 mr-2" />
            Özellikler
          </TabsTrigger>
          <TabsTrigger value="footer" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
            <FileText className="w-4 h-4 mr-2" />
            Footer
          </TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general" className="space-y-6">
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Site Bilgileri</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm text-slate-400">Site Adı</label>
                  <Input
                    value={config.site.name}
                    onChange={(e) => updateField('site', 'name', e.target.value)}
                    className="bg-slate-800 border-slate-700 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-slate-400">Site Açıklaması</label>
                  <Input
                    value={config.site.description}
                    onChange={(e) => updateField('site', 'description', e.target.value)}
                    className="bg-slate-800 border-slate-700 text-white"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Hero Settings */}
        <TabsContent value="hero" className="space-y-6">
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Hero Bölümü Ayarları</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm text-slate-400">Rozet Metni</label>
                <Input
                  value={config.hero.badge}
                  onChange={(e) => updateField('hero', 'badge', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm text-slate-400">Başlık (Ana)</label>
                  <Input
                    value={config.hero.title}
                    onChange={(e) => updateField('hero', 'title', e.target.value)}
                    className="bg-slate-800 border-slate-700 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-slate-400">Başlık (Vurgulu)</label>
                  <Input
                    value={config.hero.titleHighlight}
                    onChange={(e) => updateField('hero', 'titleHighlight', e.target.value)}
                    className="bg-slate-800 border-slate-700 text-white"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-slate-400">Açıklama</label>
                <Textarea
                  value={config.hero.description}
                  onChange={(e) => updateField('hero', 'description', e.target.value)}
                  rows={3}
                  className="bg-slate-800 border-slate-700 text-white"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm text-slate-400">Ana Buton Metni</label>
                  <Input
                    value={config.hero.primaryButton}
                    onChange={(e) => updateField('hero', 'primaryButton', e.target.value)}
                    className="bg-slate-800 border-slate-700 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-slate-400">İkincil Buton Metni</label>
                  <Input
                    value={config.hero.secondaryButton}
                    onChange={(e) => updateField('hero', 'secondaryButton', e.target.value)}
                    className="bg-slate-800 border-slate-700 text-white"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Features Settings */}
        <TabsContent value="features" className="space-y-6">
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Özellikler Bölümü</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm text-slate-400">Başlık</label>
                <Input
                  value={config.features.title}
                  onChange={(e) => updateField('features', 'title', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-slate-400">Alt Başlık</label>
                <Textarea
                  value={config.features.subtitle}
                  onChange={(e) => updateField('features', 'subtitle', e.target.value)}
                  rows={2}
                  className="bg-slate-800 border-slate-700 text-white"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Özellik Öğeleri</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {config.features.items.map((item, index) => (
                <div key={index} className="p-4 bg-slate-800/50 rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-indigo-400 font-medium">Özellik #{index + 1}</span>
                    <span className="text-xs text-slate-500">{item.category}</span>
                  </div>
                  <Input
                    value={item.title}
                    onChange={(e) => updateNestedField('features.items', index, 'title', e.target.value)}
                    placeholder="Başlık"
                    className="bg-slate-800 border-slate-700 text-white"
                  />
                  <Textarea
                    value={item.description}
                    onChange={(e) => updateNestedField('features.items', index, 'description', e.target.value)}
                    placeholder="Açıklama"
                    rows={2}
                    className="bg-slate-800 border-slate-700 text-white"
                  />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Footer Settings */}
        <TabsContent value="footer" className="space-y-6">
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Footer Ayarları</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm text-slate-400">Açıklama</label>
                <Textarea
                  value={config.footer.description}
                  onChange={(e) => updateField('footer', 'description', e.target.value)}
                  rows={3}
                  className="bg-slate-800 border-slate-700 text-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-slate-400">Telif Hakkı Metni</label>
                <Input
                  value={config.footer.copyright}
                  onChange={(e) => updateField('footer', 'copyright', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
