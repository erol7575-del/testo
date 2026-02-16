import { 
  Search, Zap, Shield, Smartphone, Settings, BarChart3,
  FileSearch, Globe, Lock, Gauge, Code, Server
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { getConfig } from '@/config/site-config';

const iconMap: Record<string, React.ElementType> = {
  Search,
  Zap,
  Shield,
  Smartphone,
  Settings,
  BarChart3,
  FileSearch,
  Globe,
  Lock,
  Gauge,
  Code,
  Server,
};

const categoryColors: Record<string, string> = {
  'Common SEO': 'text-blue-400 bg-blue-500/10',
  'Speed': 'text-yellow-400 bg-yellow-500/10',
  'Security': 'text-red-400 bg-red-500/10',
  'Mobile': 'text-purple-400 bg-purple-500/10',
  'Advanced': 'text-emerald-400 bg-emerald-500/10',
};

export const Features = () => {
  const config = getConfig();
  const { features, theme } = config;

  return (
    <section className="py-20" style={{ backgroundColor: theme.background }}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4" style={{ color: theme.text }}>
            {features.title}
          </h2>
          <p className="max-w-2xl mx-auto" style={{ color: theme.textMuted }}>
            {features.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.items.map((feature: { icon: string; title: string; description: string; category: string }, index: number) => {
            const Icon = iconMap[feature.icon] || Search;
            return (
              <Card 
                key={index} 
                className="border transition-colors hover:border-opacity-50"
                style={{ 
                  backgroundColor: theme.surface,
                  borderColor: `${theme.textMuted}20`,
                }}
              >
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${categoryColors[feature.category]}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2" style={{ color: theme.text }}>
                    {feature.title}
                  </h3>
                  <p className="text-sm" style={{ color: theme.textMuted }}>
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
