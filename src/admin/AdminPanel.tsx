import { useState } from 'react';
import { AdminLayout } from './AdminLayout';
import { Dashboard } from './Dashboard';
import { SiteSettings } from './SiteSettings';
import { ThemeSettings } from './ThemeSettings';
import { PricingSettings } from './PricingSettings';
import { UsersManagement } from './UsersManagement';
import { SEOControls } from './SEOControls';

type AdminTab = 'dashboard' | 'site' | 'theme' | 'pricing' | 'users' | 'seo';

interface AdminPanelProps {
  onExit: () => void;
}

export const AdminPanel = ({ onExit }: AdminPanelProps) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'site':
        return <SiteSettings />;
      case 'theme':
        return <ThemeSettings />;
      case 'pricing':
        return <PricingSettings />;
      case 'users':
        return <UsersManagement />;
      case 'seo':
        return <SEOControls />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AdminLayout activeTab={activeTab} onTabChange={setActiveTab} onExit={onExit}>
      <div className="max-w-6xl">
        {renderContent()}
      </div>
    </AdminLayout>
  );
};
