import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { Navbar } from '../../components/Navbar';
import { Card, CardBody, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { FileText, Heart, Star, MessageSquare, Bell, Baby, Plus } from 'lucide-react';

export function ParentDashboard() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    myListings: 0,
    favorites: 0,
    reviews: 0,
    unreadMessages: 0,
    children: 0,
  });

  useEffect(() => {
    loadStats();
  }, [profile]);

  const loadStats = async () => {
    if (!profile) return;

    const [listingsRes, favoritesRes, reviewsRes, messagesRes, childrenRes] = await Promise.all([
      supabase.from('listings').select('id', { count: 'exact' }).eq('creator_id', profile.id),
      supabase.from('favorites').select('id', { count: 'exact' }).eq('user_id', profile.id),
      supabase.from('reviews').select('id', { count: 'exact' }).eq('reviewee_id', profile.id),
      supabase.from('messages').select('id', { count: 'exact' }).eq('recipient_id', profile.id).eq('read', false),
      supabase.from('parent_profiles').select('id').eq('profile_id', profile.id).maybeSingle(),
    ]);

    if (childrenRes.data) {
      const { count } = await supabase
        .from('children')
        .select('id', { count: 'exact' })
        .eq('parent_id', childrenRes.data.id);

      setStats({
        myListings: listingsRes.count || 0,
        favorites: favoritesRes.count || 0,
        reviews: reviewsRes.count || 0,
        unreadMessages: messagesRes.count || 0,
        children: count || 0,
      });
    }
  };

  const statCards = [
    { icon: FileText, label: 'Meus Anúncios', value: stats.myListings, color: 'bg-blue-500', path: '/my-listings' },
    { icon: Heart, label: 'Babás Favoritas', value: stats.favorites, color: 'bg-rose-500', path: '/favorites' },
    { icon: Baby, label: 'Meus Filhos', value: stats.children, color: 'bg-teal-500', path: '/children' },
    { icon: Star, label: 'Avaliações', value: stats.reviews, color: 'bg-amber-500', path: '/reviews' },
    { icon: MessageSquare, label: 'Mensagens', value: stats.unreadMessages, color: 'bg-purple-500', path: '/messages' },
    { icon: Bell, label: 'Notificações', value: 0, color: 'bg-green-500', path: '/notifications' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Olá, {profile?.full_name}!
          </h1>
          <p className="text-gray-600">Bem-vindo ao seu painel de controle</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {statCards.map((stat) => (
            <Card
              key={stat.label}
              onClick={() => navigate(stat.path)}
              className="cursor-pointer hover:scale-105 transition-transform"
            >
              <CardBody className="flex items-center space-x-4">
                <div className={`${stat.color} p-4 rounded-xl`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-800">Ações Rápidas</h2>
            </CardHeader>
            <CardBody className="space-y-3">
              <Button
                className="w-full justify-start"
                onClick={() => navigate('/my-listings/new')}
              >
                <Plus className="w-5 h-5 mr-2" />
                Criar Novo Anúncio
              </Button>
              <Button
                variant="secondary"
                className="w-full justify-start"
                onClick={() => navigate('/find-babysitters')}
              >
                <FileText className="w-5 h-5 mr-2" />
                Buscar Babás
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => navigate('/children')}
              >
                <Baby className="w-5 h-5 mr-2" />
                Gerenciar Filhos
              </Button>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-800">Atividades Recentes</h2>
            </CardHeader>
            <CardBody>
              <div className="text-center py-8 text-gray-500">
                <Bell className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>Nenhuma atividade recente</p>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
