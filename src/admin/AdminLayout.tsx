import { useState } from 'react';
import { 
  LayoutDashboard, Settings, Palette, CreditCard, 
  Users, Search, BarChart3, LogOut, Menu, X, Globe
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

type AdminTab = 'dashboard' | 'site' | 'theme' | 'pricing' | 'users' | 'seo';

interface AdminLayoutProps {
  activeTab: AdminTab;
  onTabChange: (tab: AdminTab) => void;
  onExit: () => void;
  children: React.ReactNode;
}

const menuItems = [
  { id: 'dashboard' as AdminTab, label: 'Dashboard', icon: LayoutDashboard },
  { id: 'site' as AdminTab, label: 'Site Ayarları', icon: Settings },
  { id: 'theme' as AdminTab, label: 'Tema & Renkler', icon: Palette },
  { id: 'pricing' as AdminTab, label: 'Fiyatlandırma', icon: CreditCard },
  { id: 'users' as AdminTab, label: 'Kullanıcılar', icon: Users },
  { id: 'seo' as AdminTab, label: 'SEO Kontrolleri', icon: Search },
];

export const AdminLayout = ({ activeTab, onTabChange, onExit, children }: AdminLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleExit = () => {
    toast.success('Admin panelinden çıkıldı');
    onExit();
  };

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed lg:static inset-y-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800
          transform transition-transform duration-300 lg:transform-none
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">Admin Panel</h1>
              <p className="text-xs text-slate-400">SEO Audit Pro</p>
            </div>
          </div>

          <nav className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id);
                  setSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors
                  ${activeTab === item.id 
                    ? 'bg-indigo-600 text-white' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }
                `}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-800">
          <Button
            variant="ghost"
            onClick={handleExit}
            className="w-full flex items-center gap-3 text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <LogOut className="w-5 h-5" />
            <span>Siteye Dön</span>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {/* Mobile Header */}
        <header className="lg:hidden bg-slate-900 border-b border-slate-800 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-white">Admin Panel</span>
            </div>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 text-slate-400 hover:text-white"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6 lg:p-8">
          {/* Desktop Header */}
          <div className="hidden lg:flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white">
                {menuItems.find(item => item.id === activeTab)?.label}
              </h2>
              <p className="text-slate-400">
                {activeTab === 'dashboard' && 'Genel istatistikler ve özet'}
                {activeTab === 'site' && 'Site içeriği ve metin ayarları'}
                {activeTab === 'theme' && 'Tema renkleri ve görünüm'}
                {activeTab === 'pricing' && 'Fiyatlandırma planları'}
                {activeTab === 'users' && 'Kullanıcı yönetimi'}
                {activeTab === 'seo' && 'SEO kontrol ayarları'}
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Globe className="w-4 h-4" />
              <span>seo-audit-pro.com</span>
            </div>
          </div>

          <div className="lg:hidden mb-6">
            <h2 className="text-xl font-bold text-white">
              {menuItems.find(item => item.id === activeTab)?.label}
            </h2>
          </div>
          
          {/* Children Content */}
          {children}
        </div>
      </main>
    </div>
  );
};
