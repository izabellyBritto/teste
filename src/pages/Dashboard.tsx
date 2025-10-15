import { useAuth } from '../contexts/AuthContext';
import { ParentDashboard } from './parent/ParentDashboard';
import { BabysitterDashboard } from './babysitter/BabysitterDashboard';
import { AdminDashboard } from './admin/AdminDashboard';

export function Dashboard() {
  const { profile } = useAuth();

  if (!profile) return null;

  switch (profile.user_type) {
    case 'parent':
      return <ParentDashboard />;
    case 'babysitter':
      return <BabysitterDashboard />;
    case 'admin':
      return <AdminDashboard />;
    default:
      return <div>Tipo de usuário não reconhecido</div>;
  }
}
