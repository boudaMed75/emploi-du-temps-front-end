import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { createBloc, getBlocById, updateBloc } from '../../../api/apiServices/adminServices/blocService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { toast } from 'sonner';
import { z } from 'zod';

const blocSchema = z.object({
  nom: z.string().min(3, "Le nom doit contenir au moins 3 caractères"),
  localisation: z.string().min(5, "La localisation doit contenir au moins 5 caractères")
});

export default function BlocFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bloc, setBloc] = useState({
    nom: '',
    localisation: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [isEditMode, setIsEditMode] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (id) {
      const fetchBloc = async () => {
        setLoading(true);
        try {
          const blocData = await getBlocById(id);
          setBloc(blocData);
          setIsEditMode(true);
        } catch (err) {
          toast.error(err.message || "Erreur lors du chargement du bloc.");
        } finally {
          setLoading(false);
        }
      };
      fetchBloc();
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBloc((prevBloc) => ({
      ...prevBloc,
      [name]: value,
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
      blocSchema.parse(bloc);

      const toastId = toast.loading(isEditMode ? 'Mise à jour du bloc...' : 'Création du bloc...');

      if (isEditMode) {
        await updateBloc(id, bloc);
        toast.success('Bloc mis à jour avec succès', { id: toastId });
      } else {
        await createBloc(bloc);
        toast.success('Bloc créé avec succès', { id: toastId });
        setBloc({ nom: '', localisation: '' });
      }
      
      // FIX 1: Mise à jour du chemin de redirection après soumission
      navigate('/espace-employe/admin/blocs');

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
            {isEditMode ? 'Modifier Bloc' : 'Ajouter un Nouveau Bloc'}
          </CardTitle>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6 mt-6">
            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-2">
                <Label htmlFor="nom">Nom *</Label>
                <Input
                  id="nom"
                  name="nom"
                  value={bloc.nom}
                  onChange={handleChange}
                  className={errors.nom ? 'border-red-500' : ''}
                  placeholder="Ex: Bloc A"
                />
                {errors.nom && <p className="text-sm text-red-500">{errors.nom}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="localisation">Localisation *</Label>
                <Input
                  id="localisation"
                  name="localisation"
                  value={bloc.localisation}
                  onChange={handleChange}
                  className={errors.localisation ? 'border-red-500' : ''}
                  placeholder="Ex: Campus principal, Bâtiment Nord"
                />
                {errors.localisation && <p className="text-sm text-red-500">{errors.localisation}</p>}
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex justify-end space-x-3">
            {/* FIX 2: Mise à jour du chemin pour le bouton Annuler */}
            <Button type="button" variant="outline" onClick={() => navigate('/espace-employe/admin/blocs')}>
              Annuler
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (isEditMode ? 'Mise à jour...' : 'Création...') : (isEditMode ? 'Mettre à jour' : 'Créer le bloc')}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}