import { Clock, ExternalLink, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { AuditHistory as AuditHistoryType } from '@/types/seo';

interface AuditHistoryProps {
  history: AuditHistoryType[];
  onClear: () => void;
}

const getScoreColor = (score: number) => {
  if (score >= 80) return 'text-emerald-400 bg-emerald-500/10';
  if (score >= 60) return 'text-yellow-400 bg-yellow-500/10';
  return 'text-red-400 bg-red-500/10';
};

export const AuditHistory = ({ history, onClear }: AuditHistoryProps) => {
  if (history.length === 0) return null;

  return (
    <section className="py-12 bg-slate-950">
      <div className="container mx-auto px-4">
        <Card className="bg-slate-900/80 border-slate-800">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-indigo-400" />
              <CardTitle className="text-lg text-white">Son Analizler</CardTitle>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onClear}
              className="text-slate-400 hover:text-red-400"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Temizle
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {history.map((item) => (
                <div 
                  key={item.id} 
                  className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl hover:bg-slate-800 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold ${getScoreColor(item.score)}`}>
                      {item.score}
                    </div>
                    <div>
                      <p className="text-white font-medium">{item.url}</p>
                      <p className="text-sm text-slate-500">{item.date}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-slate-400">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
