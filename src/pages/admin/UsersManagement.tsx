import { useEffect, useState } from 'react';
import { supabase, Profile } from '../../lib/supabase';
import { Navbar } from '../../components/Navbar';
import { Card, CardBody } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Search, User, Users as UsersIcon, Baby } from 'lucide-react';

export function UsersManagement() {
  const [users, setUsers] = useState<Profile[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'parent' | 'babysitter' | 'admin'>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, [filterType]);

  const loadUsers = async () => {
    setLoading(true);

    let query = supabase.from('profiles').select('*').order('created_at', { ascending: false });

    if (filterType !== 'all') {
      query = query.eq('user_type', filterType);
    }

    const { data, error } = await query;

    if (!error && data) {
      setUsers(data);
    }
    setLoading(false);
  };

  const filteredUsers = users.filter((user) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      user.full_name.toLowerCase().includes(searchLower) ||
      user.email.toLowerCase().includes(searchLower)
    );
  });

  const getUserTypeIcon = (type: string) => {
    switch (type) {
      case 'parent':
        return UsersIcon;
      case 'babysitter':
        return Baby;
      case 'admin':
        return User;
      default:
        return User;
    }
  };

  const getUserTypeColor = (type: string) => {
    switch (type) {
      case 'parent':
        return 'from-rose-400 to-pink-500';
      case 'babysitter':
        return 'from-teal-400 to-blue-500';
      case 'admin':
        return 'from-purple-400 to-indigo-500';
      default:
        return 'from-gray-400 to-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Gerenciar Usuários</h1>
          <p className="text-gray-600">Visualize e gerencie todos os usuários da plataforma</p>
        </div>

        <div className="mb-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Buscar por nome ou email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12"
            />
          </div>

          <div className="flex space-x-2">
            {[
              { label: 'Todos', value: 'all' },
              { label: 'Responsáveis', value: 'parent' },
              { label: 'Babás', value: 'babysitter' },
              { label: 'Admins', value: 'admin' },
            ].map((filter) => (
              <button
                key={filter.value}
                onClick={() => setFilterType(filter.value as any)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterType === filter.value
                    ? 'bg-teal-500 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">Carregando usuários...</p>
          </div>
        ) : filteredUsers.length === 0 ? (
          <Card>
            <CardBody className="text-center py-12">
              <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600">Nenhum usuário encontrado</p>
            </CardBody>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredUsers.map((user) => {
              const Icon = getUserTypeIcon(user.user_type);
              return (
                <Card key={user.id}>
                  <CardBody>
                    <div className="flex items-start space-x-4">
                      <div
                        className={`w-14 h-14 rounded-full bg-gradient-to-br ${getUserTypeColor(
                          user.user_type
                        )} flex items-center justify-center text-white font-bold text-lg flex-shrink-0`}
                      >
                        {user.full_name.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-gray-800 truncate">
                          {user.full_name}
                        </h3>
                        <p className="text-sm text-gray-500 truncate">{user.email}</p>
                        <div className="flex items-center space-x-2 mt-2">
                          <Icon className="w-4 h-4 text-gray-400" />
                          <span className="text-xs text-gray-600 capitalize">
                            {user.user_type === 'parent'
                              ? 'Responsável'
                              : user.user_type === 'babysitter'
                              ? 'Babá'
                              : 'Admin'}
                          </span>
                        </div>
                        <p className="text-xs text-gray-400 mt-1">
                          Membro desde {new Date(user.created_at).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
