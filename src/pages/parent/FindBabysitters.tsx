import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { Navbar } from '../../components/Navbar';
import { Card, CardBody } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Search, MapPin, MessageSquare, Heart, DollarSign } from 'lucide-react';

interface BabysitterWithProfile {
  id: string;
  profile_id: string;
  experience_years: number;
  bio: string;
  hourly_rate: number;
  location: string;
  profiles: {
    full_name: string;
    avatar_url: string;
  };
}

export function FindBabysitters() {
  const [babysitters, setBabysitters] = useState<BabysitterWithProfile[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadBabysitters();
  }, []);

  const loadBabysitters = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('babysitter_profiles')
      .select(`
        *,
        profiles (
          full_name,
          avatar_url
        )
      `);

    if (!error && data) {
      setBabysitters(data as any);
    }
    setLoading(false);
  };

  const filteredBabysitters = babysitters.filter((babysitter) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      babysitter.profiles.full_name.toLowerCase().includes(searchLower) ||
      babysitter.location?.toLowerCase().includes(searchLower) ||
      babysitter.bio?.toLowerCase().includes(searchLower)
    );
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Encontrar Babás</h1>
          <p className="text-gray-600">Descubra babás qualificadas para cuidar dos seus filhos</p>
        </div>

        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Buscar por nome, localização ou experiência..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12"
            />
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">Carregando babás...</p>
          </div>
        ) : filteredBabysitters.length === 0 ? (
          <Card>
            <CardBody className="text-center py-12">
              <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600">Nenhuma babá encontrada</p>
            </CardBody>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBabysitters.map((babysitter) => (
              <Card key={babysitter.id} className="hover:scale-105 transition-transform">
                <CardBody>
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                      {babysitter.profiles.full_name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-gray-800 truncate">
                        {babysitter.profiles.full_name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {babysitter.experience_years} anos de experiência
                      </p>
                    </div>
                  </div>

                  {babysitter.bio && (
                    <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                      {babysitter.bio}
                    </p>
                  )}

                  <div className="space-y-2 mb-4">
                    {babysitter.location && (
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="w-4 h-4 mr-2" />
                        <span>{babysitter.location}</span>
                      </div>
                    )}
                    {babysitter.hourly_rate && (
                      <div className="flex items-center text-sm text-gray-600">
                        <DollarSign className="w-4 h-4 mr-2" />
                        <span>R$ {babysitter.hourly_rate}/hora</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button
                      size="sm"
                      className="flex-1"
                      onClick={() => navigate(`/babysitters/${babysitter.profile_id}`)}
                    >
                      Ver Perfil
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => navigate(`/messages?to=${babysitter.profile_id}`)}
                    >
                      <MessageSquare className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <Heart className="w-4 h-4" />
                    </Button>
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
