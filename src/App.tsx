import { useRef, useState, useEffect } from 'react';
import { Hero } from '@/sections/Hero';
import { AuditForm } from '@/sections/AuditForm';
import { ResultsDashboard } from '@/sections/ResultsDashboard';
import { AuditHistory } from '@/sections/AuditHistory';
import { Features } from '@/sections/Features';
import { Footer } from '@/sections/Footer';
import { AuthModal } from '@/sections/AuthModal';
import { PaymentModal } from '@/sections/PaymentModal';
import { AdminPanel } from '@/admin/AdminPanel';
import { useSEOAudit } from '@/hooks/useSEOAudit';
import { useAuth } from '@/hooks/useAuth';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import { User, LogOut, Crown, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getConfig } from '@/config/site-config';

type AppState = 'home' | 'analysis_complete' | 'results' | 'admin';

function App() {
  const { result, isLoading, history, audit, clearResult } = useSEOAudit();
  const { user, isAuthenticated, isLoading: authLoading, login, register, logout, upgradeToPremium } = useAuth();
  
  const [appState, setAppState] = useState<AppState>('home');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [pendingResult, setPendingResult] = useState<typeof result>(null);
  const [siteConfig, setSiteConfig] = useState(getConfig());
  
  const auditFormRef = useRef<HTMLDivElement>(null);

  // Config değişikliklerini dinle
  useEffect(() => {
    const handleStorageChange = () => {
      setSiteConfig(getConfig());
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const scrollToAuditForm = () => {
    auditFormRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAudit = async (url: string) => {
    const auditResult = await audit(url);
    
    if (auditResult) {
      setPendingResult(auditResult);
      setAppState('analysis_complete');
      
      if (!isAuthenticated) {
        setShowAuthModal(true);
        toast.info('Sonuçları görüntülemek için giriş yapın veya kayıt olun');
      } else if (!user?.isPremium) {
        setShowPaymentModal(true);
        toast.info('Premium üyelik gerekiyor');
      } else {
        setAppState('results');
      }
    }
  };

  const handleLogin = async (email: string, password: string): Promise<boolean> => {
    const success = await login({ email, password });
    if (success) {
      setShowAuthModal(false);
      const currentUser = JSON.parse(localStorage.getItem('seo_audit_user') || '{}');
      if (!currentUser.isPremium) {
        setShowPaymentModal(true);
      } else {
        setAppState('results');
      }
    }
    return success;
  };

  const handleRegister = async (name: string, email: string, password: string): Promise<boolean> => {
    const success = await register({ name, email, password });
    if (success) {
      setShowAuthModal(false);
      setShowPaymentModal(true);
    }
    return success;
  };

  const handlePayment = async (): Promise<boolean> => {
    const success = await upgradeToPremium();
    if (success) {
      setTimeout(() => {
        setShowPaymentModal(false);
        setAppState('results');
      }, 2000);
    }
    return success;
  };

  const handleNewAudit = () => {
    clearResult();
    setPendingResult(null);
    setAppState('home');
    scrollToAuditForm();
  };

  const handleLogout = () => {
    logout();
    setAppState('home');
    setPendingResult(null);
    toast.success('Çıkış yapıldı');
  };

  const openAdminPanel = () => {
    // Admin girişi kontrolü (basit)
    const adminPassword = prompt('Admin şifresini girin (varsayılan: admin123):');
    if (adminPassword === 'admin123') {
      setAppState('admin');
      toast.success('Admin paneline giriş yapıldı');
    } else if (adminPassword !== null) {
      toast.error('Hatalı şifre');
    }
  };

  useEffect(() => {
    if (isAuthenticated && user?.isPremium && appState === 'analysis_complete') {
      setAppState('results');
    }
  }, [isAuthenticated, user, appState]);

  // Admin Panel
  if (appState === 'admin') {
    return (
      <>
        <AdminPanel onExit={() => setAppState('home')} />
        <Toaster position="top-center" />
      </>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: siteConfig.theme.background }}>
      {/* Header with User Info */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold" style={{ color: siteConfig.theme.text }}>
              {siteConfig.site.name}
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Admin Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={openAdminPanel}
              className="text-slate-400 hover:text-white"
            >
              <Settings className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Admin</span>
            </Button>

            {isAuthenticated && user && (
              <>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center" 
                       style={{ backgroundColor: siteConfig.theme.primary }}>
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <div className="hidden sm:block">
                    <p className="text-sm text-white">{user.name}</p>
                    <p className="text-xs text-slate-400">{user.email}</p>
                  </div>
                  {user.isPremium && (
                    <div className="flex items-center gap-1 px-2 py-1 bg-amber-500/20 rounded-full">
                      <Crown className="w-3 h-3 text-amber-400" />
                      <span className="text-xs text-amber-400">Premium</span>
                    </div>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="text-slate-400 hover:text-white"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-16">
        {appState === 'results' && result ? (
          <ResultsDashboard result={result} onNewAudit={handleNewAudit} />
        ) : (
          <>
            <Hero onStartAudit={scrollToAuditForm} />
            <div ref={auditFormRef}>
              <AuditForm onSubmit={handleAudit} isLoading={isLoading} />
            </div>
            
            {/* Analysis Complete Message */}
            {appState === 'analysis_complete' && pendingResult && (
              <section className="py-12" style={{ backgroundColor: siteConfig.theme.background }}>
                <div className="container mx-auto px-4">
                  <div className="max-w-2xl mx-auto text-center p-8 bg-gradient-to-br from-indigo-900/50 to-purple-900/50 border border-indigo-500/30 rounded-2xl">
                    <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Analiz Tamamlandı!
                    </h3>
                    <p className="text-slate-400 mb-4">
                      <span className="text-indigo-400 font-medium">{pendingResult.url}</span> için SEO analizi tamamlandı.
                      Skorunuz: <span className="text-emerald-400 font-bold">{pendingResult.score}/100</span>
                    </p>
                    
                    {!isAuthenticated ? (
                      <div className="space-y-4">
                        <p className="text-slate-300">
                          Detaylı raporu görüntülemek için giriş yapın veya kayıt olun
                        </p>
                        <Button
                          onClick={() => setShowAuthModal(true)}
                          className="text-white px-8"
                          style={{ backgroundColor: siteConfig.theme.primary }}
                        >
                          Giriş Yap / Kayıt Ol
                        </Button>
                      </div>
                    ) : !user?.isPremium ? (
                      <div className="space-y-4">
                        <p className="text-slate-300">
                          Premium üyelik ile sınırsız analiz erişimi
                        </p>
                        <Button
                          onClick={() => setShowPaymentModal(true)}
                          className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8"
                        >
                          <Crown className="w-4 h-4 mr-2" />
                          Premium'a Yükselt
                        </Button>
                      </div>
                    ) : null}
                  </div>
                </div>
              </section>
            )}
            
            <Features />
            <AuditHistory history={history} onClear={() => {}} />
          </>
        )}
      </main>
      
      <Footer />
      
      {/* Modals */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLogin={handleLogin}
        onRegister={handleRegister}
        isLoading={authLoading}
      />
      
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onPayment={handlePayment}
        isLoading={authLoading}
      />
      
      <Toaster position="top-center" />
    </div>
  );
}

export default App;
