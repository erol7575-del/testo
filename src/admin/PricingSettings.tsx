import { useState, useEffect } from 'react';
import { Save, RotateCcw, CreditCard, Plus, Trash2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { siteConfig as defaultConfig, getConfig, updateConfig } from '@/config/site-config';

export const PricingSettings = () => {
  const [config, setConfig] = useState(defaultConfig);
  const [hasChanges, setHasChanges] = useState(false);
  const [newFeature, setNewFeature] = useState('');

  useEffect(() => {
    const savedConfig = getConfig();
    setConfig(savedConfig);
  }, []);

  const handleSave = () => {
    updateConfig(config);
    setHasChanges(false);
    toast.success('Fiyatlandırma ayarları kaydedildi!');
  };

  const handleReset = () => {
    if (confirm('Fiyatlandırma ayarları sıfırlanacak. Emin misiniz?')) {
      const resetConfig = { ...config, pricing: defaultConfig.pricing };
      localStorage.setItem('site_config', JSON.stringify(resetConfig));
      setConfig(resetConfig);
      setHasChanges(false);
      toast.success('Varsayılan fiyatlandırmaya döndürüldü');
    }
  };

  const updatePricingField = (field: string, value: any) => {
    setConfig(prev => ({
      ...prev,
      pricing: {
        ...prev.pricing,
        [field]: value
      }
    }));
    setHasChanges(true);
  };

  const addFeature = () => {
    if (!newFeature.trim()) return;
    const features = [...config.pricing.features, newFeature.trim()];
    updatePricingField('features', features);
    setNewFeature('');
  };

  const removeFeature = (index: number) => {
    const features = config.pricing.features.filter((_, i) => i !== index);
    updatePricingField('features', features);
  };

  return (
    <div className="space-y-6">
      {/* Action Bar */}
      <div className="flex items-center justify-between p-4 bg-slate-900 border border-slate-800 rounded-xl">
        <div>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pricing Settings */}
        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-indigo-400" />
              Fiyatlandırma Ayarları
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm text-slate-400">Plan Adı</label>
              <Input
                value={config.pricing.title}
                onChange={(e) => updatePricingField('title', e.target.value)}
                className="bg-slate-800 border-slate-700 text-white"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm text-slate-400">Fiyat</label>
                <Input
                  type="number"
                  value={config.pricing.price}
                  onChange={(e) => updatePricingField('price', parseInt(e.target.value) || 0)}
                  className="bg-slate-800 border-slate-700 text-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-slate-400">Para Birimi</label>
                <Input
                  value={config.pricing.currency}
                  onChange={(e) => updatePricingField('currency', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm text-slate-400">Dönem</label>
              <Input
                value={config.pricing.period}
                onChange={(e) => updatePricingField('period', e.target.value)}
                className="bg-slate-800 border-slate-700 text-white"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-slate-400">Buton Metni</label>
              <Input
                value={config.pricing.buttonText}
                onChange={(e) => updatePricingField('buttonText', e.target.value)}
                className="bg-slate-800 border-slate-700 text-white"
              />
            </div>
          </CardContent>
        </Card>

        {/* Features List */}
        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Check className="w-5 h-5 text-emerald-400" />
              Özellikler Listesi
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                value={newFeature}
                onChange={(e) => setNewFeature(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addFeature()}
                placeholder="Yeni özellik ekle..."
                className="bg-slate-800 border-slate-700 text-white"
              />
              <Button
                onClick={addFeature}
                className="bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            <div className="space-y-2">
              {config.pricing.features.map((feature, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-white">{feature}</span>
                  </div>
                  <button
                    onClick={() => removeFeature(index)}
                    className="p-1 text-slate-400 hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Live Preview */}
      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white">Canlı Önizleme</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center">
            <div className="w-full max-w-sm bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6">
              <p className="text-indigo-200 text-sm">{config.pricing.title}</p>
              <p className="text-white text-4xl font-bold mt-1">
                {config.pricing.currency}{config.pricing.price}
                <span className="text-lg font-normal">{config.pricing.period}</span>
              </p>
              <ul className="mt-6 space-y-3">
                {config.pricing.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-white/90">
                    <Check className="w-4 h-4 text-emerald-300" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full mt-6 py-3 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-white/90 transition-colors">
                {config.pricing.buttonText}
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
