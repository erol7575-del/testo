import { useState } from 'react';
import { 
  CheckCircle2, XCircle, AlertTriangle, Search, Zap, Shield, 
  Smartphone, Settings, Download, RotateCcw, ChevronDown, ChevronUp,
  Info
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { SEOResult, SEOCategory, SEOCheck } from '@/types/seo';

interface ResultsDashboardProps {
  result: SEOResult;
  onNewAudit: () => void;
}

const getScoreColor = (score: number) => {
  if (score >= 80) return 'text-emerald-400';
  if (score >= 60) return 'text-yellow-400';
  return 'text-red-400';
};



const getStatusIcon = (status: SEOCheck['status']) => {
  switch (status) {
    case 'passed':
      return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
    case 'failed':
      return <XCircle className="w-5 h-5 text-red-400" />;
    case 'warning':
      return <AlertTriangle className="w-5 h-5 text-yellow-400" />;
  }
};

const getStatusBadge = (status: SEOCheck['status']) => {
  switch (status) {
    case 'passed':
      return <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">Başarılı</Badge>;
    case 'failed':
      return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Başarısız</Badge>;
    case 'warning':
      return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Uyarı</Badge>;
  }
};

const CategoryIcon = ({ icon }: { icon: string }) => {
  const props = { className: 'w-5 h-5' };
  switch (icon) {
    case 'Search': return <Search {...props} />;
    case 'Zap': return <Zap {...props} />;
    case 'Shield': return <Shield {...props} />;
    case 'Smartphone': return <Smartphone {...props} />;
    case 'Settings': return <Settings {...props} />;
    default: return <CheckCircle2 {...props} />;
  }
};

const CheckItem = ({ check }: { check: SEOCheck }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border border-slate-800 rounded-xl overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4 bg-slate-800/50 hover:bg-slate-800 transition-colors"
      >
        <div className="flex items-center gap-4">
          {getStatusIcon(check.status)}
          <div className="text-left">
            <h4 className="font-medium text-white">{check.name}</h4>
            <p className="text-sm text-slate-400">{check.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {getStatusBadge(check.status)}
          {expanded ? <ChevronUp className="w-5 h-5 text-slate-500" /> : <ChevronDown className="w-5 h-5 text-slate-500" />}
        </div>
      </button>
      
      {expanded && (
        <div className="p-4 bg-slate-900/50 border-t border-slate-800">
          <p className="text-slate-300 mb-3">{check.message}</p>
          {check.details && (
            <div className="bg-slate-800/50 rounded-lg p-3 mb-3">
              <pre className="text-sm text-slate-400 whitespace-pre-wrap">{check.details}</pre>
            </div>
          )}
          {check.recommendation && (
            <div className="flex items-start gap-2 text-sm">
              <Info className="w-4 h-4 text-indigo-400 mt-0.5 flex-shrink-0" />
              <p className="text-indigo-300">{check.recommendation}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const CategoryCard = ({ category }: { category: SEOCategory }) => {
  const total = category.checks.length;
  const passedPercent = (category.passedCount / total) * 100;

  return (
    <Card className="bg-slate-900/80 border-slate-800">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500/10 rounded-lg">
              <CategoryIcon icon={category.icon} />
            </div>
            <CardTitle className="text-lg text-white">{category.name}</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            {category.failedCount > 0 && (
              <Badge className="bg-red-500/20 text-red-400">{category.failedCount} Hata</Badge>
            )}
            {category.warningCount > 0 && (
              <Badge className="bg-yellow-500/20 text-yellow-400">{category.warningCount} Uyarı</Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-slate-400">Başarı Oranı</span>
            <span className="text-white font-medium">{Math.round(passedPercent)}%</span>
          </div>
          <Progress value={passedPercent} className="h-2 bg-slate-800">
            <div 
              className={`h-full transition-all rounded-full ${
                passedPercent >= 80 ? 'bg-emerald-500' : passedPercent >= 60 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${passedPercent}%` }}
            />
          </Progress>
        </div>
        <div className="text-sm text-slate-500">
          {category.passedCount} / {total} kontrol başarılı
        </div>
      </CardContent>
    </Card>
  );
};

export const ResultsDashboard = ({ result, onNewAudit }: ResultsDashboardProps) => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <section className="py-12 bg-slate-950 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">SEO Analiz Raporu</h2>
            <p className="text-slate-400">{result.url}</p>
            <p className="text-sm text-slate-500 mt-1">
              Rapor tarihi: {new Date(result.generatedAt).toLocaleString('tr-TR')}
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800">
              <Download className="w-4 h-4 mr-2" />
              İndir
            </Button>
            <Button onClick={onNewAudit} className="bg-indigo-600 hover:bg-indigo-700 text-white">
              <RotateCcw className="w-4 h-4 mr-2" />
              Yeni Analiz
            </Button>
          </div>
        </div>

        {/* Score Card */}
        <Card className="bg-slate-900/80 border-slate-800 mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="relative">
                <svg className="w-40 h-40 transform -rotate-90">
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="none"
                    className="text-slate-800"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${(result.score / 100) * 440} 440`}
                    className={getScoreColor(result.score)}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={`text-4xl font-bold ${getScoreColor(result.score)}`}>
                    {result.score}
                  </span>
                  <span className="text-sm text-slate-500">/ 100</span>
                </div>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {result.score >= 80 ? 'Mükemmel!' : result.score >= 60 ? 'İyi, ama iyileştirilebilir' : 'Dikkat gerektiriyor'}
                </h3>
                <p className="text-slate-400 mb-4">
                  {result.score >= 80 
                    ? 'Web siteniz SEO açısından çok iyi durumda. Küçük iyileştirmelerle mükemmelliğe ulaşabilirsiniz.'
                    : result.score >= 60
                    ? 'Web siteniz iyi durumda ancak bazı önemli sorunlar var. Aşağıdaki önerileri uygulayın.'
                    : 'Web sitenizde kritik SEO sorunları var. Acilen düzeltme yapmanız önerilir.'}
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span className="text-slate-300">{result.totalPassed} Başarılı</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <XCircle className="w-5 h-5 text-red-400" />
                    <span className="text-slate-300">{result.totalFailed} Başarısız</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-yellow-400" />
                    <span className="text-slate-300">{result.totalWarnings} Uyarı</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-slate-900 border border-slate-800 p-1">
            <TabsTrigger value="overview" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
              Özet
            </TabsTrigger>
            <TabsTrigger value="details" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
              Detaylı Analiz
            </TabsTrigger>
            <TabsTrigger value="issues" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
              Sorunlar
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {result.categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="details" className="space-y-6">
            <div className="space-y-8">
              {result.categories.map((category) => (
                <div key={category.id}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-indigo-500/10 rounded-lg">
                      <CategoryIcon icon={category.icon} />
                    </div>
                    <h3 className="text-xl font-semibold text-white">{category.name}</h3>
                  </div>
                  <div className="space-y-3">
                    {category.checks.map((check) => (
                      <CheckItem key={check.id} check={check} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="issues" className="space-y-6">
            <div className="space-y-8">
              {result.categories
                .filter(cat => cat.failedCount > 0 || cat.warningCount > 0)
                .map((category) => (
                <div key={category.id}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-indigo-500/10 rounded-lg">
                      <CategoryIcon icon={category.icon} />
                    </div>
                    <h3 className="text-xl font-semibold text-white">{category.name}</h3>
                  </div>
                  <div className="space-y-3">
                    {category.checks
                      .filter(check => check.status === 'failed' || check.status === 'warning')
                      .map((check) => (
                      <CheckItem key={check.id} check={check} />
                    ))}
                  </div>
                </div>
              ))}
              
              {result.categories.every(cat => cat.failedCount === 0 && cat.warningCount === 0) && (
                <div className="text-center py-12">
                  <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">Harika!</h3>
                  <p className="text-slate-400">Hiçbir sorun bulunamadı. Web siteniz mükemmel durumda.</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};
