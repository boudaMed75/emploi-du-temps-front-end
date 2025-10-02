import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  createPromotion, 
  getPromotionById, 
  updatePromotion 
} from '../../../api/apiServices/adminServices/promotionService';
import { getAllFilieres } from '../../../api/apiServices/adminServices/filiereService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { toast } from 'sonner';
import { z } from 'zod';

const promotionSchema = z.object({
  codePromotion: z.string().min(2, "Le code doit contenir au moins 2 caractères"),
  filiereId: z.number().min(1, "Une filière doit être sélectionnée"),
  anneeUniversitaireId: z.number().min(1, "Une année universitaire doit être sélectionnée")
});

// Données locales pour l'année universitaire
const localAcademicYears = [
  { id: 1, annee: '2024-2025' }
];

export default function PromotionFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [promotion, setPromotion] = useState({
    codePromotion: '',
    filiereId: '',
    anneeUniversitaireId: ''
  });
  const [filieres, setFilieres] = useState([]);
  const [academicYears, setAcademicYears] = useState(localAcademicYears);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});
  const [isEditMode, setIsEditMode] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch initial data (filières and existing promotion if in edit mode)
  useEffect(() => {
    const fetchDependencies = async () => {
      setLoading(true);
      try {
        const filieresResponse = await getAllFilieres({ page: 0, size: 100 });
        setFilieres(filieresResponse.content || []);
      
        if (id) {
          setIsEditMode(true);
          const promotionData = await getPromotionById(id);
          setPromotion({
            codePromotion: promotionData.codePromotion,
            filiereId: promotionData.filiereId ? String(promotionData.filiereId) : '',
            anneeUniversitaireId: promotionData.anneeUniversitaireId ? String(promotionData.anneeUniversitaireId) : ''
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

  // NOUVEAU: useEffect pour générer automatiquement le code de la promotion
  useEffect(() => {
    if (promotion.filiereId && promotion.anneeUniversitaireId) {
      const selectedFiliere = filieres.find(f => f.id === parseInt(promotion.filiereId));
      const selectedYear = academicYears.find(y => y.id === parseInt(promotion.anneeUniversitaireId));

      if (selectedFiliere && selectedYear) {
        const newCode = `${selectedFiliere.code}-${selectedYear.annee}`;
        setPromotion(prev => ({ ...prev, codePromotion: newCode }));
      }
    }
  }, [promotion.filiereId, promotion.anneeUniversitaireId, filieres, academicYears]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setPromotion((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const handleSelectChange = (name, value) => {
    setPromotion((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    try {
      const selectedYear = academicYears.find(y => y.id === parseInt(promotion.anneeUniversitaireId));

      const formData = {
        codePromotion: promotion.codePromotion,
        filiereId: parseInt(promotion.filiereId),
        annee: selectedYear ? parseInt(selectedYear.annee.split('-')[0]) : 0, // Extrait l'année de début
        anneeUniversitaireId: parseInt(promotion.anneeUniversitaireId)
      };

      promotionSchema.parse({
        codePromotion: formData.codePromotion,
        filiereId: formData.filiereId,
        anneeUniversitaireId: formData.anneeUniversitaireId,
      });

      const toastId = toast.loading(isEditMode ? 'Mise à jour...' : 'Création...');

      if (isEditMode) {
        await updatePromotion(id, formData);
        toast.success('Promotion mise à jour', { id: toastId });
      } else {
        await createPromotion(formData);
        toast.success('Promotion créée', { id: toastId });
        setPromotion({ codePromotion: '', filiereId: '', anneeUniversitaireId: '' });
      }
      navigate('/espace-employe/admin/promotions');
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors = {};
        error.errors.forEach(err => { fieldErrors[err.path[0]] = err.message; });
        setErrors(fieldErrors);
        toast.error('Veuillez corriger les erreurs');
      } else {
        console.error('Erreur complète:', error);
        toast.error(error.message || "Erreur lors de l'envoi");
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
            {isEditMode ? 'Modifier Promotion' : 'Ajouter une Nouvelle Promotion'}
          </CardTitle>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6 mt-6">
            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-2">
                <Label htmlFor="filiereId">Filière *</Label>
                <Select
                  name="filiereId"
                  value={promotion.filiereId}
                  onValueChange={(value) => handleSelectChange('filiereId', value)}
                >
                  <SelectTrigger className={errors.filiereId ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Sélectionnez une filière" />
                  </SelectTrigger>
                  <SelectContent>
                    {filieres.map((filiere) => (
                      <SelectItem key={filiere.id} value={String(filiere.id)}>
                        {filiere.code} - {filiere.libelle}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.filiereId && <p className="text-sm text-red-500">{errors.filiereId}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="anneeUniversitaireId">Année Universitaire *</Label>
                <Select
                  name="anneeUniversitaireId"
                  value={promotion.anneeUniversitaireId}
                  onValueChange={(value) => handleSelectChange('anneeUniversitaireId', value)}
                >
                  <SelectTrigger className={errors.anneeUniversitaireId ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Sélectionnez une année" />
                  </SelectTrigger>
                  <SelectContent>
                    {academicYears.map((year) => (
                      <SelectItem key={year.id} value={String(year.id)}>
                        {year.annee}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.anneeUniversitaireId && <p className="text-sm text-red-500">{errors.anneeUniversitaireId}</p>}
              </div>
              
              {/* MODIFIÉ: Le champ Code Promotion est maintenant en lecture seule */}
              <div className="space-y-2">
                <Label htmlFor="codePromotion">Code Promotion (Généré automatiquement)</Label>
                <Input
                  id="codePromotion"
                  name="codePromotion"
                  value={promotion.codePromotion}
                  readOnly
                  className={`${errors.codePromotion ? 'border-red-500' : ''} bg-gray-100`}
                  placeholder="Généré après sélection..."
                />
                {errors.codePromotion && <p className="text-sm text-red-500">{errors.codePromotion}</p>}
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex justify-end space-x-3">
            <Button type="button" variant="outline" onClick={() => navigate('/espace-employe/admin/promotions')}>
              Annuler
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (isEditMode ? 'Mise à jour...' : 'Création...') : (isEditMode ? 'Mettre à jour' : 'Créer')}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}