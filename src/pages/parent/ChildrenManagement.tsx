import { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase, Child } from '../../lib/supabase';
import { Navbar } from '../../components/Navbar';
import { Card, CardBody } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import { Baby, Plus, Edit, Trash2 } from 'lucide-react';

export function ChildrenManagement() {
  const { profile } = useAuth();
  const [children, setChildren] = useState<Child[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingChild, setEditingChild] = useState<Child | null>(null);
  const [loading, setLoading] = useState(true);
  const [parentProfileId, setParentProfileId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    age: '',
    allergies: '',
    notes: '',
  });

  useEffect(() => {
    loadParentProfile();
  }, [profile]);

  useEffect(() => {
    if (parentProfileId) {
      loadChildren();
    }
  }, [parentProfileId]);

  const loadParentProfile = async () => {
    if (!profile) return;

    const { data } = await supabase
      .from('parent_profiles')
      .select('id')
      .eq('profile_id', profile.id)
      .maybeSingle();

    if (data) {
      setParentProfileId(data.id);
    }
  };

  const loadChildren = async () => {
    if (!parentProfileId) return;

    setLoading(true);
    const { data, error } = await supabase
      .from('children')
      .select('*')
      .eq('parent_id', parentProfileId)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setChildren(data);
    }
    setLoading(false);
  };

  const handleOpenModal = (child?: Child) => {
    if (child) {
      setEditingChild(child);
      setFormData({
        name: child.name,
        age: child.age.toString(),
        allergies: child.allergies || '',
        notes: child.notes || '',
      });
    } else {
      setEditingChild(null);
      setFormData({ name: '', age: '', allergies: '', notes: '' });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentProfileId) return;

    const childData = {
      parent_id: parentProfileId,
      name: formData.name,
      age: parseInt(formData.age),
      allergies: formData.allergies || null,
      notes: formData.notes || null,
    };

    if (editingChild) {
      await supabase
        .from('children')
        .update(childData)
        .eq('id', editingChild.id);
    } else {
      await supabase.from('children').insert(childData);
    }

    setIsModalOpen(false);
    loadChildren();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Tem certeza que deseja remover este filho?')) {
      await supabase.from('children').delete().eq('id', id);
      loadChildren();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Meus Filhos</h1>
            <p className="text-gray-600">Gerencie informações sobre seus filhos</p>
          </div>
          <Button onClick={() => handleOpenModal()}>
            <Plus className="w-5 h-5 mr-2" />
            Adicionar Filho
          </Button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mx-auto"></div>
          </div>
        ) : children.length === 0 ? (
          <Card>
            <CardBody className="text-center py-12">
              <Baby className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">Nenhum filho cadastrado</p>
              <Button onClick={() => handleOpenModal()}>
                <Plus className="w-5 h-5 mr-2" />
                Adicionar Primeiro Filho
              </Button>
            </CardBody>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {children.map((child) => (
              <Card key={child.id}>
                <CardBody>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center text-white font-bold">
                        {child.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800">{child.name}</h3>
                        <p className="text-sm text-gray-500">{child.age} anos</p>
                      </div>
                    </div>
                  </div>

                  {child.allergies && (
                    <div className="mb-3">
                      <p className="text-xs font-medium text-gray-500 mb-1">Alergias:</p>
                      <p className="text-sm text-gray-700">{child.allergies}</p>
                    </div>
                  )}

                  {child.notes && (
                    <div className="mb-3">
                      <p className="text-xs font-medium text-gray-500 mb-1">Observações:</p>
                      <p className="text-sm text-gray-700 line-clamp-2">{child.notes}</p>
                    </div>
                  )}

                  <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-gray-100">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => handleOpenModal(child)}
                    >
                      <Edit className="w-4 h-4 mr-2" />
                      Editar
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleDelete(child.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingChild ? 'Editar Filho' : 'Adicionar Filho'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Nome"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <Input
            type="number"
            label="Idade"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
            required
            min="0"
            max="18"
          />
          <Textarea
            label="Alergias"
            value={formData.allergies}
            onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
            rows={3}
          />
          <Textarea
            label="Observações"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            rows={3}
          />
          <div className="flex space-x-3">
            <Button type="submit" className="flex-1">
              {editingChild ? 'Salvar Alterações' : 'Adicionar'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsModalOpen(false)}
            >
              Cancelar
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
