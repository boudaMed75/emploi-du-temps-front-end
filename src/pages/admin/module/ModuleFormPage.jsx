import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { createModule, getModuleById, updateModule } from '../../../api/apiServices/adminServices/moduleService';
import { getAllFilieres } from '../../../api/apiServices/adminServices/filiereService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { z } from 'zod';

const moduleSchema = z.object({
  libelle: z.string().min(3, "Le libellé doit contenir au moins 3 caractères"),
  volumeHoraire: z.number().min(1, "Le volume horaire doit être d'au moins 1 heure"),
  isSeperated: z.boolean(),
  isMetuale: z.boolean(),
  semestreReference: z.string().min(1, "Un semestre doit être sélectionné"),
  filiereId: z.number().min(1, "Une filière doit être sélectionnée")
});

export default function ModuleFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [module, setModule] = useState({
    libelle: '',
    volumeHoraire: 30,
    isSeperated: false,
    isMetuale: false,
    semestreReference: '',
    filiereId: ''
  });
  const [availableSemestres, setAvailableSemestres] = useState([]);
  const [filieres, setFilieres] = useState([]);
  const [loading, setLoading] = useState(true); // Set to true initially
  const [errors, setErrors] = useState({});
  const [isEditMode, setIsEditMode] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchDependencies = async () => {
      setLoading(true);
      try {
        const filiereResponse = await getAllFilieres({ page: 0, size: 100 });
        const filieresData = filiereResponse.content || [];
        setFilieres(filieresData);

        if (id) {
          setIsEditMode(true);
          const moduleData = await getModuleById(id);
          setModule({
            ...moduleData,
            filiereId: moduleData.filiereId ? String(moduleData.filiereId) : '',
            semestreReference: moduleData.semestreReference || '',
          });
          // Also set available semesters for edit mode
          const selectedFiliere = filieresData.find(f => f.id === moduleData.filiereId);
          if (selectedFiliere && selectedFiliere.semestres) {
            setAvailableSemestres(selectedFiliere.semestres.split(','));
          }
        }
      } catch (err) {
        toast.error(err.message || "Erreur lors du chargement des données.");
      } finally {
        setLoading(false);
      }
    };
    fetchDependencies();
  }, [id]);

  useEffect(() => {
    if (module.filiereId) {
      const selectedFiliere = filieres.find(f => f.id === parseInt(module.filiereId));
      if (selectedFiliere && selectedFiliere.semestres) {
        setAvailableSemestres(selectedFiliere.semestres.split(','));
      } else {
        setAvailableSemestres([]);
      }
    } else {
      setAvailableSemestres([]);
    }
  }, [module.filiereId, filieres]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setModule(prev => ({ ...prev, [name]: value }));
  };

  const handleSwitchChange = (name, checked) => {
    setModule(prev => ({ ...prev, [name]: checked }));
  };

  const handleSelectChange = (name, value) => {
    const isFiliereChange = name === 'filiereId';
    setModule(prev => ({
      ...prev,
      [name]: value,
      semestreReference: isFiliereChange ? '' : prev.semestreReference,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    try {
      const formData = {
        ...module,
        volumeHoraire: parseInt(module.volumeHoraire),
        filiereId: parseInt(module.filiereId),
      };

      moduleSchema.parse(formData);

      const toastId = toast.loading(isEditMode ? 'Mise à jour...' : 'Création...');

      if (isEditMode) {
        await updateModule(id, formData);
        toast.success('Module mis à jour', { id: toastId });
      } else {
        await createModule(formData);
        toast.success('Module créé', { id: toastId });
      }
      // FIX 1: Correction du chemin de redirection
      navigate('/espace-employe/admin/modules');
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors = {};
        error.errors.forEach(err => { fieldErrors[err.path[0]] = err.message; });
        setErrors(fieldErrors);
        toast.error('Veuillez corriger les erreurs');
      } else {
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
        <CardHeader><CardTitle className="text-2xl text-center">{isEditMode ? 'Modifier Module' : 'Ajouter un Nouveau Module'}</CardTitle></CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="libelle">Libellé *</Label>
                <Input id="libelle" name="libelle" value={module.libelle} onChange={handleChange} className={errors.libelle ? 'border-red-500' : ''} placeholder="Ex: Algorithmique"/>
                {errors.libelle && <p className="text-sm text-red-500">{errors.libelle}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="volumeHoraire">Volume Horaire (heures) *</Label>
                <Input id="volumeHoraire" name="volumeHoraire" type="number" min="1" value={module.volumeHoraire} onChange={handleChange} className={errors.volumeHoraire ? 'border-red-500' : ''}/>
                {errors.volumeHoraire && <p className="text-sm text-red-500">{errors.volumeHoraire}</p>}
              </div>
              <div className="flex items-center space-x-4"><Label htmlFor="isSeperated">Séparé</Label><Switch id="isSeperated" checked={module.isSeperated} onCheckedChange={(c) => handleSwitchChange('isSeperated', c)}/></div>
              <div className="flex items-center space-x-4"><Label htmlFor="isMetuale">Mutualisé</Label><Switch id="isMetuale" checked={module.isMetuale} onCheckedChange={(c) => handleSwitchChange('isMetuale', c)}/></div>
              
              <div className="space-y-2">
                <Label htmlFor="filiereId">Filière *</Label>
                <Select name="filiereId" value={module.filiereId} onValueChange={(value) => handleSelectChange('filiereId', value)}>
                  <SelectTrigger className={errors.filiereId ? 'border-red-500' : ''}><SelectValue placeholder="Sélectionnez une filière" /></SelectTrigger>
                  <SelectContent>
                    {filieres.map((filiere) => (
                      <SelectItem key={filiere.id} value={String(filiere.id)}>
                        {filiere.libelle}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.filiereId && <p className="text-sm text-red-500">{errors.filiereId}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="semestreReference">Semestre de Référence *</Label>
                <Select
                  name="semestreReference"
                  value={module.semestreReference}
                  onValueChange={(value) => handleSelectChange('semestreReference', value)}
                  disabled={!module.filiereId || availableSemestres.length === 0}
                >
                  <SelectTrigger className={errors.semestreReference ? 'border-red-500' : ''}>
                    <SelectValue placeholder={!module.filiereId ? "Sélectionnez d'abord une filière" : "Sélectionnez un semestre"} />
                  </SelectTrigger>
                  <SelectContent>
                    {availableSemestres.map((semestre) => (
                      <SelectItem key={semestre} value={semestre}>
                        {semestre}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.semestreReference && <p className="text-sm text-red-500">{errors.semestreReference}</p>}
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex justify-end space-x-3">
            {/* FIX 2: Correction du chemin de navigation */}
            <Button type="button" variant="outline" onClick={() => navigate('/espace-employe/admin/modules')}>Annuler</Button>
            <Button type="submit" disabled={isSubmitting}>{isSubmitting ? (isEditMode ? 'Mise à jour...' : 'Création...') : (isEditMode ? 'Mettre à jour' : 'Créer le module')}</Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}