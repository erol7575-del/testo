import { useState } from 'react';
import { Search, Loader2, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

interface AuditFormProps {
  onSubmit: (url: string) => void;
  isLoading: boolean;
}

export const AuditForm = ({ onSubmit, isLoading }: AuditFormProps) => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!url.trim()) {
      setError('Lütfen bir URL girin');
      return;
    }

    let formattedUrl = url.trim();
    if (!formattedUrl.startsWith('http://') && !formattedUrl.startsWith('https://')) {
      formattedUrl = `https://${formattedUrl}`;
    }

    try {
      new URL(formattedUrl);
      onSubmit(formattedUrl);
    } catch {
      setError('Geçerli bir URL girin');
    }
  };

  return (
    <section className="py-20 bg-slate-950">
      <div className="container mx-auto px-4">
        <Card className="max-w-3xl mx-auto bg-slate-900/80 border-slate-800 backdrop-blur-sm">
          <CardContent className="p-8 md:p-12">
            <div className="text-center mb-8">
              <Globe className="w-12 h-12 text-indigo-400 mx-auto mb-4" />
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Web Sitenizi Analiz Edin
              </h2>
              <p className="text-slate-400">
                URL'nizi girin ve kapsamlı SEO raporunuzu saniyeler içinde alın
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <Input
                  type="text"
                  placeholder="ornek.com veya https://www.ornek.com"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  disabled={isLoading}
                  className="pl-12 pr-4 py-6 text-lg bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              
              {error && (
                <p className="text-red-400 text-sm ml-1">{error}</p>
              )}

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-6 text-lg rounded-xl"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Analiz Ediliyor...
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5 mr-2" />
                    SEO Analizi Başlat
                  </>
                )}
              </Button>
            </form>

            <div className="mt-8 pt-8 border-t border-slate-800">
              <p className="text-sm text-slate-500 text-center">
                Kontrol edilenler: Meta etiketler, Başlıklar, Site haritası, 
                Hız optimizasyonu, Mobil uyumluluk, Güvenlik ve daha fazlası
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
