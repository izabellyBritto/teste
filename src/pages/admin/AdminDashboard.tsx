import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { Navbar } from '../../components/Navbar';
import { Card, CardBody } from '../../components/ui/Card';
import { Users, FileText, Star, DollarSign, MessageSquare, AlertTriangle } from 'lucide-react';

export function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalParents: 0,
    totalBabysitters: 0,
    activeListings: 0,
    totalReviews: 0,
    totalPayments: 0,
    totalMessages: 0,
    reports: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    setLoading(true);

    const [
      usersRes,
      parentsRes,
      babysittersRes,
      listingsRes,
      reviewsRes,
      paymentsRes,
      messagesRes,
    ] = await Promise.all([
      supabase.from('profiles').select('id', { count: 'exact' }),
      supabase.from('profiles').select('id', { count: 'exact' }).eq('user_type', 'parent'),
      supabase.from('profiles').select('id', { count: 'exact' }).eq('user_type', 'babysitter'),
      supabase.from('listings').select('id', { count: 'exact' }).eq('status', 'active'),
      supabase.from('reviews').select('id', { count: 'exact' }),
      supabase.from('payments').select('amount'),
      supabase.from('messages').select('id', { count: 'exact' }),
    ]);

    const totalPayments = paymentsRes.data?.reduce((sum, p) => sum + (p.amount || 0), 0) || 0;

    setStats({
      totalUsers: usersRes.count || 0,
      totalParents: parentsRes.count || 0,
      totalBabysitters: babysittersRes.count || 0,
      activeListings: listingsRes.count || 0,
      totalReviews: reviewsRes.count || 0,
      totalPayments,
      totalMessages: messagesRes.count || 0,
      reports: 0,
    });

    setLoading(false);
  };

  const statCards = [
    {
      icon: Users,
      label: 'Total de Usuários',
      value: stats.totalUsers,
      subtext: `${stats.totalParents} pais | ${stats.totalBabysitters} babás`,
      color: 'bg-blue-500',
      path: '/admin/users',
    },
    {
      icon: FileText,
      label: 'Anúncios Ativos',
      value: stats.activeListings,
      color: 'bg-teal-500',
      path: '/admin/listings',
    },
    {
      icon: Star,
      label: 'Total de Avaliações',
      value: stats.totalReviews,
      color: 'bg-amber-500',
      path: '/admin/reviews',
    },
    {
      icon: DollarSign,
      label: 'Total em Pagamentos',
      value: `R$ ${stats.totalPayments.toFixed(2)}`,
      color: 'bg-green-500',
      path: '/admin/payments',
    },
    {
      icon: MessageSquare,
      label: 'Total de Mensagens',
      value: stats.totalMessages,
      color: 'bg-purple-500',
      path: '/messages',
    },
    {
      icon: AlertTriangle,
      label: 'Denúncias',
      value: stats.reports,
      color: 'bg-red-500',
      path: '/admin/reports',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Painel Administrativo</h1>
          <p className="text-gray-600">Visão geral da plataforma</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">Carregando estatísticas...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {statCards.map((stat) => (
              <Card
                key={stat.label}
                onClick={() => navigate(stat.path)}
                className="cursor-pointer hover:scale-105 transition-transform"
              >
                <CardBody>
                  <div className="flex items-start space-x-4">
                    <div className={`${stat.color} p-4 rounded-xl`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                      <p className="text-sm text-gray-600">{stat.label}</p>
                      {stat.subtext && (
                        <p className="text-xs text-gray-500 mt-1">{stat.subtext}</p>
                      )}
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
