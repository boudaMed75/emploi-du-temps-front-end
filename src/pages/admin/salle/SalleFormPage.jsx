import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
// Assurez-vous que getAllBlocs est bien dans salleService ou importez-le depuis blocService
import { createSalle, getSalleById, updateSalle, getAllBlocs } from '../../../api/apiServices/adminServices/salleService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { toast } from 'sonner';
import { z } from 'zod';

const salleSchema = z.object({
  code: z.string().min(2, "Le code doit contenir au moins 2 caractères"),
  capacite: z.number().min(1, "La capacité doit être d'au moins 1 place"),
  type: z.string().nonempty("Le type de salle est requis"),
  blocId: z.number().min(1, "Un bloc doit être sélectionné")
});

export default function SalleFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [salle, setSalle] = useState({
    code: '',
    capacite: 20,
    type: '',
    blocId: ''
  });
  const [blocs, setBlocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});
  const [isEditMode, setIsEditMode] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const typeOptions = [
    { value: 'TP', label: 'TP' },
    { value: 'PETITE_AMPHI', label: 'Petit Amphi' },
    { value: 'GRANDE_AMPHI', label: 'Grand Amphi' },
    { value: 'COURS_NORMAL', label: 'Salle de cours' }
  ];

  useEffect(() => {
    const fetchDependencies = async () => {
      setLoading(true);
      try {
        const blocsResponse = await getAllBlocs({ page: 0, size: 100 });
        setBlocs(blocsResponse.content);

        if (id) {
          setIsEditMode(true);
          const salleData = await getSalleById(id);
          setSalle({
            ...salleData,
            blocId: salleData.blocId ? String(salleData.blocId) : ''
          });
        }
      } catch (err) {
        toast.error(err.message || "Erreur lors du chargement des données.");
      } finally {
        setLoading(false);
      }
    };
    fetchDependencies();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSalle((prevSalle) => ({
      ...prevSalle,
      [name]: name === 'capacite' ? parseInt(value) || 0 : value,
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSelectChange = (name, value) => {
    setSalle((prevSalle) => ({
      ...prevSalle,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    try {
      const formData = {
        ...salle,
        capacite: parseInt(salle.capacite),
        blocId: parseInt(salle.blocId)
      };

      salleSchema.parse(formData);

      const toastId = toast.loading(isEditMode ? 'Mise à jour de la salle...' : 'Création de la salle...');

      if (isEditMode) {
        await updateSalle(id, formData);
        toast.success('Salle mise à jour avec succès', { id: toastId });
      } else {
        await createSalle(formData);
        toast.success('Salle créée avec succès', { id: toastId });
        setSalle({
          code: '',
          capacite: 20,
          type: '',
          blocId: ''
        });
      }
      // FIX 1: Correction du chemin de redirection
      navigate('/espace-employe/admin/salles');
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors = {};
        error.errors.forEach(err => {
          fieldErrors[err.path[0]] = err.message;
        });
        setErrors(fieldErrors);
        toast.error('Veuillez corriger les erreurs dans le formulaire');
      } else {
        console.error('Erreur complète:', error);
        toast.error(error.message || "Erreur lors de l'envoi du formulaire");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <div className="p-4 text-center">Chargement...</div>;

  return (
    <div className="container mx-auto py-8 px-4 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl text-center">
            {isEditMode ? 'Modifier Salle' : 'Ajouter une Nouvelle Salle'}
          </CardTitle>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="code">Code *</Label>
                <Input
                  id="code"
                  name="code"
                  value={salle.code}
                  onChange={handleChange}
                  className={errors.code ? 'border-red-500' : ''}
                  placeholder="Ex: A101"
                />
                {errors.code && <p className="text-sm text-red-500">{errors.code}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="capacite">Capacité *</Label>
                <Input
                  id="capacite"
                  name="capacite"
                  type="number"
                  min="1"
                  value={salle.capacite}
                  onChange={handleChange}
                  className={errors.capacite ? 'border-red-500' : ''}
                />
                {errors.capacite && <p className="text-sm text-red-500">{errors.capacite}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">Type *</Label>
                <Select
                  name="type"
                  value={salle.type}
                  onValueChange={(value) => handleSelectChange('type', value)}
                >
                  <SelectTrigger className={errors.type ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Sélectionnez un type" />
                  </SelectTrigger>
                  <SelectContent>
                    {typeOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.type && <p className="text-sm text-red-500">{errors.type}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="blocId">Bloc *</Label>
                <Select
                  name="blocId"
                  value={salle.blocId}
                  onValueChange={(value) => handleSelectChange('blocId', value)}
                >
                  <SelectTrigger className={errors.blocId ? 'border-red-500' : ''}>
                      <SelectValue placeholder="Sélectionnez un bloc" />
                    </SelectTrigger>
                  <SelectContent>
                    {blocs.map((bloc) => (
                      <SelectItem key={bloc.id} value={String(bloc.id)}>
                        {bloc.nom}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.blocId && <p className="text-sm text-red-500">{errors.blocId}</p>}
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex justify-end space-x-3">
            {/* FIX 2: Correction du chemin de navigation */}
            <Button type="button" variant="outline" onClick={() => navigate('/espace-employe/admin/salles')}>
              Annuler
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (isEditMode ? 'Mise à jour...' : 'Création...') : (isEditMode ? 'Mettre à jour' : 'Créer la salle')}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}