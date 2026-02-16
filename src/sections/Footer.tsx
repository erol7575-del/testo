import { Search, Github, Twitter, Mail } from 'lucide-react';
import { getConfig } from '@/config/site-config';

export const Footer = () => {
  const config = getConfig();
  const { footer, theme } = config;

  return (
    <footer 
      className="border-t"
      style={{ 
        backgroundColor: theme.background,
        borderColor: `${theme.textMuted}20`
      }}
    >
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Search className="w-6 h-6" style={{ color: theme.primary }} />
              <span className="text-xl font-bold" style={{ color: theme.text }}>
                {config.site.name}
              </span>
            </div>
            <p className="max-w-md mb-6" style={{ color: theme.textMuted }}>
              {footer.description}
            </p>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="p-2 rounded-lg transition-colors"
                style={{ backgroundColor: theme.surface, color: theme.textMuted }}
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="p-2 rounded-lg transition-colors"
                style={{ backgroundColor: theme.surface, color: theme.textMuted }}
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="p-2 rounded-lg transition-colors"
                style={{ backgroundColor: theme.surface, color: theme.textMuted }}
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4" style={{ color: theme.text }}>Kategoriler</h4>
            <ul className="space-y-3">
              {footer.links.categories.map((item: string) => (
                <li key={item}>
                  <a 
                    href="#" 
                    className="transition-colors hover:opacity-80"
                    style={{ color: theme.textMuted }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4" style={{ color: theme.text }}>Kaynaklar</h4>
            <ul className="space-y-3">
              {footer.links.resources.map((item: string) => (
                <li key={item}>
                  <a 
                    href="#" 
                    className="transition-colors hover:opacity-80"
                    style={{ color: theme.textMuted }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div 
          className="border-t mt-12 pt-8 text-center"
          style={{ borderColor: `${theme.textMuted}20` }}
        >
          <p style={{ color: theme.textMuted }}>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
};
