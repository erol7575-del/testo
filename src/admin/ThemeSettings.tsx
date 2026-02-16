import { useState, useEffect } from 'react';
import { Save, RotateCcw, Palette, Eye, Type } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { siteConfig as defaultConfig, getConfig, updateConfig } from '@/config/site-config';

const colorFields = [
  { key: 'primary', label: 'Ana Renk', description: 'Butonlar, bağlantılar ve vurgular' },
  { key: 'primaryHover', label: 'Ana Renk (Hover)', description: 'Buton hover durumu' },
  { key: 'secondary', label: 'İkincil Renk', description: 'Gradient ve vurgular' },
  { key: 'success', label: 'Başarılı Renk', description: 'Başarı durumları ve kontroller' },
  { key: 'warning', label: 'Uyarı Rengi', description: 'Uyarı mesajları' },
  { key: 'danger', label: 'Hata Rengi', description: 'Hata mesajları ve başarısız kontroller' },
  { key: 'background', label: 'Arka Plan', description: 'Sayfa arka plan rengi' },
  { key: 'surface', label: 'Yüzey Rengi', description: 'Kart ve panel arka planları' },
  { key: 'text', label: 'Metin Rengi', description: 'Ana metin rengi' },
  { key: 'textMuted', label: 'Soluk Metin', description: 'İkincil metin rengi' },
];

export const ThemeSettings = () => {
  const [config, setConfig] = useState(defaultConfig);
  const [hasChanges, setHasChanges] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);

  useEffect(() => {
    const savedConfig = getConfig();
    setConfig(savedConfig);
  }, []);

  const handleSave = () => {
    updateConfig(config);
    setHasChanges(false);
    toast.success('Tema ayarları kaydedildi!');
  };

  const handleReset = () => {
    if (confirm('Tüm tema değişiklikleri sıfırlanacak. Emin misiniz?')) {
      const resetConfig = { ...config, theme: defaultConfig.theme };
      localStorage.setItem('site_config', JSON.stringify(resetConfig));
      setConfig(resetConfig);
      setHasChanges(false);
      toast.success('Varsayılan temaya döndürüldü');
    }
  };

  const updateColor = (key: string, value: string) => {
    setConfig(prev => ({
      ...prev,
      theme: {
        ...prev.theme,
        [key]: value
      }
    }));
    setHasChanges(true);
  };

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
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPreviewMode(!previewMode)}
            className="border-slate-700 text-slate-300"
          >
            <Eye className="w-4 h-4 mr-2" />
            {previewMode ? 'Önizlemeyi Kapat' : 'Önizle'}
          </Button>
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

      {/* Preview */}
      {previewMode && (
        <Card className="bg-slate-900 border-slate-800 overflow-hidden">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Eye className="w-5 h-5 text-indigo-400" />
              Canlı Önizleme
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div 
              className="p-8 rounded-xl transition-colors"
              style={{ backgroundColor: config.theme.background }}
            >
              <div 
                className="p-6 rounded-xl mb-4"
                style={{ backgroundColor: config.theme.surface }}
              >
                <h3 style={{ color: config.theme.text }} className="text-xl font-bold mb-2">
                  Örnek Kart Başlığı
                </h3>
                <p style={{ color: config.theme.textMuted }} className="mb-4">
                  Bu bir örnek kart içeriğidir. Tema renklerinizi burada önizleyebilirsiniz.
                </p>
                <div className="flex gap-3">
                  <button 
                    className="px-4 py-2 rounded-lg text-white transition-colors"
                    style={{ backgroundColor: config.theme.primary }}
                  >
                    Ana Buton
                  </button>
                  <button 
                    className="px-4 py-2 rounded-lg text-white transition-colors"
                    style={{ backgroundColor: config.theme.secondary }}
                  >
                    İkincil Buton
                  </button>
                </div>
              </div>
              <div className="flex gap-3">
                <span 
                  className="px-3 py-1 rounded-full text-sm"
                  style={{ backgroundColor: `${config.theme.success}20`, color: config.theme.success }}
                >
                  Başarılı
                </span>
                <span 
                  className="px-3 py-1 rounded-full text-sm"
                  style={{ backgroundColor: `${config.theme.warning}20`, color: config.theme.warning }}
                >
                  Uyarı
                </span>
                <span 
                  className="px-3 py-1 rounded-full text-sm"
                  style={{ backgroundColor: `${config.theme.danger}20`, color: config.theme.danger }}
                >
                  Hata
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Color Settings */}
      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Palette className="w-5 h-5 text-indigo-400" />
            Renk Ayarları
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {colorFields.map((field) => (
              <div key={field.key} className="space-y-2">
                <label className="text-sm text-slate-300 flex items-center gap-2">
                  {field.label}
                  <div 
                    className="w-4 h-4 rounded border border-slate-600"
                    style={{ backgroundColor: config.theme[field.key as keyof typeof config.theme] }}
                  />
                </label>
                <div className="flex gap-2">
                  <Input
                    type="color"
                    value={config.theme[field.key as keyof typeof config.theme]}
                    onChange={(e) => updateColor(field.key, e.target.value)}
                    className="w-12 h-10 p-1 bg-slate-800 border-slate-700"
                  />
                  <Input
                    type="text"
                    value={config.theme[field.key as keyof typeof config.theme]}
                    onChange={(e) => updateColor(field.key, e.target.value)}
                    className="flex-1 bg-slate-800 border-slate-700 text-white font-mono"
                  />
                </div>
                <p className="text-xs text-slate-500">{field.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Typography Preview */}
      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Type className="w-5 h-5 text-emerald-400" />
            Tipografi Önizleme
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <p 
                className="text-3xl font-bold mb-1"
                style={{ color: config.theme.text }}
              >
                Başlık Metni (H1)
              </p>
              <p className="text-sm text-slate-500">Font: Inter Bold, 30px</p>
            </div>
            <div>
              <p 
                className="text-xl font-semibold mb-1"
                style={{ color: config.theme.text }}
              >
                Alt Başlık Metni (H2)
              </p>
              <p className="text-sm text-slate-500">Font: Inter Semibold, 20px</p>
            </div>
            <div>
              <p 
                className="text-base mb-1"
                style={{ color: config.theme.text }}
              >
                Normal paragraf metni. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
              <p className="text-sm text-slate-500">Font: Inter Regular, 16px</p>
            </div>
            <div>
              <p 
                className="text-sm mb-1"
                style={{ color: config.theme.textMuted }}
              >
                Soluk/İkincil metin rengi örneği. Açıklamalar ve yardımcı metinler için kullanılır.
              </p>
              <p className="text-sm text-slate-500">Font: Inter Regular, 14px</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
