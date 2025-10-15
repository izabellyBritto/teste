import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Baby, LayoutDashboard, Users, FileText, MessageSquare, Bell, LogOut, Search } from 'lucide-react';
import { Button } from './ui/Button';

export function Navbar() {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const getNavItems = () => {
    if (profile?.user_type === 'parent') {
      return [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
        { icon: Search, label: 'Encontrar Babás', path: '/find-babysitters' },
        { icon: FileText, label: 'Meus Anúncios', path: '/my-listings' },
        { icon: MessageSquare, label: 'Mensagens', path: '/messages' },
        { icon: Bell, label: 'Notificações', path: '/notifications' },
      ];
    } else if (profile?.user_type === 'babysitter') {
      return [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
        { icon: Users, label: 'Encontrar Famílias', path: '/find-families' },
        { icon: FileText, label: 'Meus Anúncios', path: '/my-listings' },
        { icon: MessageSquare, label: 'Mensagens', path: '/messages' },
        { icon: Bell, label: 'Notificações', path: '/notifications' },
      ];
    } else if (profile?.user_type === 'admin') {
      return [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
        { icon: Users, label: 'Usuários', path: '/admin/users' },
        { icon: FileText, label: 'Anúncios', path: '/admin/listings' },
        { icon: MessageSquare, label: 'Mensagens', path: '/messages' },
      ];
    }
    return [];
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center space-x-2"
            >
              <div className="bg-teal-500 p-2 rounded-xl">
                <Baby className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-800">BabyCare</span>
            </button>

            <div className="hidden md:flex items-center space-x-1">
              {getNavItems().map((item) => (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-teal-50 hover:text-teal-600 transition-colors"
                >
                  <item.icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center text-white font-semibold">
                {profile?.full_name?.charAt(0).toUpperCase()}
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-gray-800">{profile?.full_name}</p>
                <p className="text-xs text-gray-500 capitalize">{profile?.user_type}</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleSignOut}
              className="hidden md:flex items-center space-x-2"
            >
              <LogOut className="w-4 h-4" />
              <span>Sair</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
