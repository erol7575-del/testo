import { Search, BarChart3, Zap, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getConfig } from '@/config/site-config';

interface HeroProps {
  onStartAudit: () => void;
}

const iconMap: Record<string, React.ElementType> = {
  Search,
  BarChart3,
  Zap,
  Shield,
};

export const Hero = ({ onStartAudit }: HeroProps) => {
  const config = getConfig();
  const { hero, theme } = config;

  return (
    <section 
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
      style={{ 
        background: `linear-gradient(135deg, ${theme.background} 0%, ${theme.surface} 50%, ${theme.primary}20 100%)` 
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, ${theme.primary}40 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>
      
      {/* Gradient Orbs */}
      <div 
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl"
        style={{ backgroundColor: `${theme.primary}20` }}
      />
      <div 
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl"
        style={{ backgroundColor: `${theme.secondary}10` }}
      />
      
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <div 
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm mb-8"
          style={{ 
            backgroundColor: `${theme.primary}10`,
            borderColor: `${theme.primary}30`,
            color: theme.primary 
          }}
        >
          <Zap className="w-4 h-4" />
          <span>{hero.badge}</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          <span style={{ 
            background: `linear-gradient(90deg, ${theme.text}, ${theme.primary}, ${theme.secondary})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            {hero.title}
          </span>
          <span style={{ color: theme.success }}> {hero.titleHighlight}</span>
        </h1>
        
        <p className="text-xl max-w-2xl mx-auto mb-12" style={{ color: theme.textMuted }}>
          {hero.description}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button 
            size="lg" 
            onClick={onStartAudit}
            className="text-white px-8 py-6 text-lg rounded-xl hover:opacity-90"
            style={{ backgroundColor: theme.primary }}
          >
            <Search className="w-5 h-5 mr-2" />
            {hero.primaryButton}
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="px-8 py-6 text-lg rounded-xl"
            style={{ borderColor: theme.textMuted, color: theme.textMuted }}
          >
            <BarChart3 className="w-5 h-5 mr-2" />
            {hero.secondaryButton}
          </Button>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {hero.stats.map((stat: { value: string; label: string; icon: string }, index: number) => {
            const Icon = iconMap[stat.icon] || Search;
            return (
              <div 
                key={index} 
                className="rounded-2xl p-6"
                style={{ backgroundColor: theme.surface, border: `1px solid ${theme.textMuted}20` }}
              >
                <Icon className="w-6 h-6 mx-auto mb-3" style={{ color: theme.primary }} />
                <div className="text-3xl font-bold mb-1" style={{ color: theme.text }}>{stat.value}</div>
                <div className="text-sm" style={{ color: theme.textMuted }}>{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
