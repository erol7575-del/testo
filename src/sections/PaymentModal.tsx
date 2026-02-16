import { useState } from 'react';
import { X, CreditCard, Lock, Loader2, CheckCircle2, Shield, Zap, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { getConfig } from '@/config/site-config';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPayment: () => Promise<boolean>;
  isLoading: boolean;
}

export const PaymentModal = ({ isOpen, onClose, onPayment, isLoading }: PaymentModalProps) => {
  const config = getConfig();
  const { pricing, theme } = config;
  
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    }
    return v;
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!cardNumber || !cardHolder || !expiryDate || !cvv) {
      toast.error('Lütfen tüm alanları doldurun');
      return;
    }
    
    if (cardNumber.replace(/\s/g, '').length < 16) {
      toast.error('Geçerli bir kart numarası girin');
      return;
    }
    
    if (cvv.length < 3) {
      toast.error('Geçerli bir CVV girin');
      return;
    }

    const success = await onPayment();
    if (success) {
      setIsSuccess(true);
      toast.success('Ödeme başarılı! Raporunuz hazırlanıyor...');
    } else {
      toast.error('Ödeme işlemi başarısız oldu');
    }
  };

  if (!isOpen) return null;

  if (isSuccess) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
        <Card className="w-full max-w-md border-slate-700 shadow-2xl" style={{ backgroundColor: theme.surface }}>
          <CardContent className="p-8 text-center">
            <div 
              className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{ backgroundColor: `${theme.success}20` }}
            >
              <CheckCircle2 className="w-10 h-10" style={{ color: theme.success }} />
            </div>
            <h3 className="text-2xl font-bold mb-2" style={{ color: theme.text }}>
              Ödeme Başarılı!
            </h3>
            <p className="mb-6" style={{ color: theme.textMuted }}>
              Premium üyeliğiniz aktif edildi. SEO analiz raporunuzu şimdi görüntüleyebilirsiniz.
            </p>
            <div 
              className="flex items-center justify-center gap-2 text-sm"
              style={{ color: theme.success }}
            >
              <Zap className="w-4 h-4" />
              <span>Sınırsız analiz hakkı kazandınız!</span>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <Card className="w-full max-w-md border-slate-700 shadow-2xl" style={{ backgroundColor: theme.surface }}>
        <CardHeader className="relative">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-1 transition-colors"
            style={{ color: theme.textMuted }}
          >
            <X className="w-5 h-5" />
          </button>
          <CardTitle className="text-2xl text-center" style={{ color: theme.text }}>
            Premium'a Yükselt
          </CardTitle>
          <p className="text-center text-sm mt-2" style={{ color: theme.textMuted }}>
            SEO analiz raporunuzu görüntülemek için premium üyelik satın alın
          </p>
        </CardHeader>
        
        <CardContent>
          {/* Pricing Card */}
          <div 
            className="rounded-xl p-4 mb-6"
            style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm">{pricing.title}</p>
                <p className="text-white text-2xl font-bold">
                  {pricing.currency}{pricing.price}<span className="text-lg font-normal">{pricing.period}</span>
                </p>
              </div>
              <div className="text-right">
                {pricing.features.slice(0, 2).map((feature: string, i: number) => (
                  <div key={i} className="flex items-center gap-1 text-white/70 text-sm">
                    {i === 0 ? <Zap className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm" style={{ color: theme.textMuted }}>Kart Üzerindeki İsim</label>
              <div className="relative">
                <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: theme.textMuted }} />
                <Input
                  type="text"
                  placeholder="AHMET YILMAZ"
                  value={cardHolder}
                  onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                  disabled={isLoading}
                  className="pl-10 border-slate-700"
                  style={{ backgroundColor: theme.background, color: theme.text }}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm" style={{ color: theme.textMuted }}>Kart Numarası</label>
              <div className="relative">
                <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: theme.textMuted }} />
                <Input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                  maxLength={19}
                  disabled={isLoading}
                  className="pl-10 border-slate-700"
                  style={{ backgroundColor: theme.background, color: theme.text }}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm" style={{ color: theme.textMuted }}>Son Kullanma</label>
                <Input
                  type="text"
                  placeholder="MM/YY"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(formatExpiryDate(e.target.value))}
                  maxLength={5}
                  disabled={isLoading}
                  className="border-slate-700"
                  style={{ backgroundColor: theme.background, color: theme.text }}
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm" style={{ color: theme.textMuted }}>CVV</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: theme.textMuted }} />
                  <Input
                    type="password"
                    placeholder="123"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').substring(0, 3))}
                    maxLength={3}
                    disabled={isLoading}
                    className="pl-10 border-slate-700"
                    style={{ backgroundColor: theme.background, color: theme.text }}
                  />
                </div>
              </div>
            </div>

            <div 
              className="flex items-center gap-2 p-3 rounded-lg"
              style={{ backgroundColor: theme.background }}
            >
              <Shield className="w-5 h-5 flex-shrink-0" style={{ color: theme.success }} />
              <p className="text-xs" style={{ color: theme.textMuted }}>
                256-bit SSL şifreleme ile güvenli ödeme. Kart bilgileriniz saklanmaz.
              </p>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full text-white py-5"
              style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  İşleniyor...
                </>
              ) : (
                `${pricing.currency}${pricing.price} Öde ve Devam Et`
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
