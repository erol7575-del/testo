import { useEffect, useState } from 'react';
import { 
  Users, CreditCard, Search, TrendingUp, 
  Activity, DollarSign, BarChart3, Calendar
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface DashboardStats {
  totalUsers: number;
  premiumUsers: number;
  totalAudits: number;
  todayAudits: number;
  revenue: number;
  conversionRate: number;
}

export const Dashboard = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    premiumUsers: 0,
    totalAudits: 0,
    todayAudits: 0,
    revenue: 0,
    conversionRate: 0,
  });

  useEffect(() => {
    // localStorage'dan verileri çek
    const users = JSON.parse(localStorage.getItem('seo_audit_users') || '[]');
    const history = JSON.parse(localStorage.getItem('seo_audit_history') || '[]');
    
    const premiumUsers = users.filter((u: any) => u.isPremium).length;
    const today = new Date().toLocaleDateString();
    const todayAudits = history.filter((h: any) => h.date === today).length;
    
    setStats({
      totalUsers: users.length,
      premiumUsers,
      totalAudits: history.length,
      todayAudits,
      revenue: premiumUsers * 299,
      conversionRate: users.length > 0 ? Math.round((premiumUsers / users.length) * 100) : 0,
    });
  }, []);

  const statCards = [
    { 
      title: 'Toplam Kullanıcı', 
      value: stats.totalUsers, 
      icon: Users, 
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10'
    },
    { 
      title: 'Premium Üye', 
      value: stats.premiumUsers, 
      icon: CreditCard, 
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/10'
    },
    { 
      title: 'Toplam Analiz', 
      value: stats.totalAudits, 
      icon: Search, 
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10'
    },
    { 
      title: 'Bugünkü Analiz', 
      value: stats.todayAudits, 
      icon: Activity, 
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10'
    },
    { 
      title: 'Toplam Gelir', 
      value: `₺${stats.revenue}`, 
      icon: DollarSign, 
      color: 'text-green-400',
      bgColor: 'bg-green-500/10'
    },
    { 
      title: 'Dönüşüm Oranı', 
      value: `%${stats.conversionRate}`, 
      icon: TrendingUp, 
      color: 'text-indigo-400',
      bgColor: 'bg-indigo-500/10'
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {statCards.map((stat, index) => (
          <Card key={index} className="bg-slate-900 border-slate-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">{stat.title}</p>
                  <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-indigo-400" />
              Son Analizler
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RecentAudits />
          </CardContent>
        </Card>

        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-emerald-400" />
              Performans Özeti
            </CardTitle>
          </CardHeader>
          <CardContent>
            <PerformanceSummary />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const RecentAudits = () => {
  const [audits, setAudits] = useState<any[]>([]);

  useEffect(() => {
    const history = JSON.parse(localStorage.getItem('seo_audit_history') || '[]');
    setAudits(history.slice(0, 5));
  }, []);

  if (audits.length === 0) {
    return (
      <p className="text-slate-500 text-center py-8">Henüz analiz yapılmamış</p>
    );
  }

  return (
    <div className="space-y-3">
      {audits.map((audit, index) => (
        <div key={index} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
          <div>
            <p className="text-white text-sm truncate max-w-[200px]">{audit.url}</p>
            <p className="text-slate-500 text-xs">{audit.date}</p>
          </div>
          <div className={`px-3 py-1 rounded-full text-sm font-medium ${
            audit.score >= 80 ? 'bg-emerald-500/20 text-emerald-400' :
            audit.score >= 60 ? 'bg-yellow-500/20 text-yellow-400' :
            'bg-red-500/20 text-red-400'
          }`}>
            {audit.score}
          </div>
        </div>
      ))}
    </div>
  );
};

const PerformanceSummary = () => {
  const metrics = [
    { label: 'Ortalama SEO Skoru', value: '73/100', trend: '+5%', positive: true },
    { label: 'Başarılı Test Oranı', value: '%78', trend: '+3%', positive: true },
    { label: 'Mobil Uyumluluk', value: '%92', trend: '+2%', positive: true },
    { label: 'Hız Puanı', value: '85/100', trend: '-2%', positive: false },
  ];

  return (
    <div className="space-y-4">
      {metrics.map((metric, index) => (
        <div key={index} className="flex items-center justify-between">
          <span className="text-slate-400">{metric.label}</span>
          <div className="flex items-center gap-3">
            <span className="text-white font-medium">{metric.value}</span>
            <span className={`text-sm ${metric.positive ? 'text-emerald-400' : 'text-red-400'}`}>
              {metric.trend}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};
