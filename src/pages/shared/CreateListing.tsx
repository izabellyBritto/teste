import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { Navbar } from '../../components/Navbar';
import { Card, CardBody, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import { ArrowLeft } from 'lucide-react';

export function CreateListing() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    date: '',
    start_time: '',
    end_time: '',
    rate: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;

    setLoading(true);

    const listingData = {
      creator_id: profile.id,
      creator_type: profile.user_type === 'parent' ? 'parent' : 'babysitter',
      title: formData.title,
      description: formData.description,
      location: formData.location,
      date: formData.date,
      start_time: formData.start_time,
      end_time: formData.end_time,
      rate: formData.rate ? parseFloat(formData.rate) : null,
      status: 'active',
    };

    const { error } = await supabase.from('listings').insert(listingData);

    if (!error) {
      navigate('/my-listings');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate('/my-listings')}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar
        </Button>

        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <h1 className="text-2xl font-bold text-gray-800">Criar Novo Anúncio</h1>
            <p className="text-sm text-gray-600 mt-1">
              {profile?.user_type === 'parent'
                ? 'Procurando uma babá? Crie um anúncio com os detalhes do serviço.'
                : 'Ofereça seus serviços criando um anúncio detalhado.'}
            </p>
          </CardHeader>
          <CardBody>
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Título"
                placeholder="Ex: Preciso de babá para tarde de sábado"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />

              <Textarea
                label="Descrição"
                placeholder="Descreva os detalhes do serviço, requisitos, etc."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={5}
                required
              />

              <Input
                label="Localização"
                placeholder="Cidade, bairro ou endereço"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  type="date"
                  label="Data"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                />
                <Input
                  type="time"
                  label="Horário Início"
                  value={formData.start_time}
                  onChange={(e) => setFormData({ ...formData, start_time: e.target.value })}
                  required
                />
                <Input
                  type="time"
                  label="Horário Fim"
                  value={formData.end_time}
                  onChange={(e) => setFormData({ ...formData, end_time: e.target.value })}
                  required
                />
              </div>

              <Input
                type="number"
                label="Taxa por Hora (opcional)"
                placeholder="0.00"
                value={formData.rate}
                onChange={(e) => setFormData({ ...formData, rate: e.target.value })}
                step="0.01"
                min="0"
              />

              <div className="flex space-x-3 pt-4">
                <Button type="submit" className="flex-1" disabled={loading}>
                  {loading ? 'Criando...' : 'Criar Anúncio'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate('/my-listings')}
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
