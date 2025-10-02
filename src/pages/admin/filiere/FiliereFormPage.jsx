import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { createFiliere, getFiliereById, updateFiliere } from '../../../api/apiServices/adminServices/filiereService';
import { getAllDepartements } from '../../../api/apiServices/adminServices/departementService';
import { getAllEnseignants } from '../../../api/apiServices/adminServices/enseignantService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { toast } from 'sonner';
import { z } from 'zod';
import { Checkbox } from '@/components/ui/checkbox';

const filiereSchema = z.object({
  code: z.string().min(2, "Le code doit contenir au moins 2 caractères"),
  libelle: z.string().min(3, "Le libellé doit contenir au moins 3 caractères"),
  dureeAnnees: z.number().min(1, "La durée doit être d'au moins 1 an"),
  departementId: z.number().min(1, "Un département doit être sélectionné"),
  chefFiliereId: z.number().nullable().optional(),
  semestres: z.array(z.string()).min(1, "Au moins un semestre doit être sélectionné"),
});

const semestresAnnee1 = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'];
const semestresAnnee2 = ['S7', 'S8', 'S9', 'S10'];

export default function FiliereFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [filiere, setFiliere] = useState({
    code: '',
    libelle: '',
    dureeAnnees: '',
    departementId: '',
    chefFiliereId: null,
    semestres: [],
  });
  const [departements, setDepartements] = useState([]);
  const [enseignants, setEnseignants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [isEditMode, setIsEditMode] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchDependencies = async () => {
      try {
        setLoading(true);
        const [departementResponse, enseignantResponse] = await Promise.all([
          getAllDepartements(),
          getAllEnseignants({ page: 0, size: 100 })
        ]);
        
        setDepartements(departementResponse?.content || []);
        setEnseignants(enseignantResponse?.content || []);

        if (id) {
          setIsEditMode(true);
          const filiereData = await getFiliereById(id);
          setFiliere({
            ...filiereData,
            departementId: filiereData.departementId ? String(filiereData.departementId) : '',
            chefFiliereId: filiereData.chefFiliereId ? String(filiereData.chefFiliereId) : null,
            dureeAnnees: filiereData.dureeAnnees || '',
            semestres: filiereData.semistere ? filiereData.semistere.split(',') : []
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
    setFiliere((prevFiliere) => ({
      ...prevFiliere,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSelectChange = (name, value) => {
    const isDurationChange = name === 'dureeAnnees';
    const finalValue = value === 'null' ? null : (value ? parseInt(value) : null);

    setFiliere((prevFiliere) => ({
      ...prevFiliere,
      [name]: finalValue,
      semestres: isDurationChange ? [] : prevFiliere.semestres,
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSemestreChange = (semestre) => {
    setFiliere(prev => {
      const currentSemestres = prev.semestres;
      const newSemestres = currentSemestres.includes(semestre)
        ? currentSemestres.filter(s => s !== semestre)
        : [...currentSemestres, semestre];
      return { ...prev, semestres: newSemestres };
    });
     if (errors.semestres) {
      setErrors(prev => ({ ...prev, semestres: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    try {
      const dataToValidate = {
        ...filiere,
        dureeAnnees: parseInt(filiere.dureeAnnees),
        departementId: parseInt(filiere.departementId),
        chefFiliereId: filiere.chefFiliereId ? parseInt(filiere.chefFiliereId) : null,
      };
      
      filiereSchema.parse(dataToValidate);

      const formDataForApi = {
        ...dataToValidate,
        semistere: dataToValidate.semestres.join(','),
      };
      delete formDataForApi.semestres;

      const toastId = toast.loading(isEditMode ? 'Mise à jour...' : 'Création...');

      if (isEditMode) {
        await updateFiliere(id, formDataForApi);
        toast.success('Filière mise à jour', { id: toastId });
      } else {
        await createFiliere(formDataForApi);
        toast.success('Filière créée', { id: toastId });
      }
      
      // FIX 1: Correction du chemin de redirection
      navigate('/espace-employe/admin/filiere');

    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors = {};
        error.errors.forEach(err => {
          fieldErrors[err.path[0]] = err.message;
        });
        setErrors(fieldErrors);
        toast.error('Veuillez corriger les erreurs');
      } else {
        toast.error(error.message || "Erreur lors de l'envoi");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const availableSemestres = 
    filiere.dureeAnnees === 1 ? semestresAnnee1 :
    filiere.dureeAnnees === 2 ? semestresAnnee2 : [];

  if (loading) return <div className="p-4 text-center">Chargement...</div>;

  return (
    <div className="container mx-auto py-8 px-4 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl text-center">
            {isEditMode ? 'Modifier Filière' : 'Ajouter une Nouvelle Filière'}
          </CardTitle>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="code">Code *</Label>
                <Input id="code" name="code" value={filiere.code} onChange={handleChange} className={errors.code ? 'border-red-500' : ''} placeholder="Ex: GI"/>
                {errors.code && <p className="text-sm text-red-500">{errors.code}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="libelle">Libellé *</Label>
                <Input id="libelle" name="libelle" value={filiere.libelle} onChange={handleChange} className={errors.libelle ? 'border-red-500' : ''} placeholder="Ex: Génie Informatique"/>
                {errors.libelle && <p className="text-sm text-red-500">{errors.libelle}</p>}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="dureeAnnees">Durée (années) *</Label>
                <Select name="dureeAnnees" value={filiere.dureeAnnees ? String(filiere.dureeAnnees) : ""} onValueChange={(value) => handleSelectChange('dureeAnnees', value)}>
                  <SelectTrigger className={errors.dureeAnnees ? 'border-red-500' : ''}><SelectValue placeholder="Sélectionnez la durée" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 an (Cycle Ingénieur)</SelectItem>
                    <SelectItem value="2">2 ans (Cycle Master)</SelectItem>
                  </SelectContent>
                </Select>
                {errors.dureeAnnees && <p className="text-sm text-red-500">{errors.dureeAnnees}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="departementId">Département *</Label>
                <Select name="departementId" value={filiere.departementId ? String(filiere.departementId) : ""} onValueChange={(value) => handleSelectChange('departementId', value)} disabled={departements.length === 0}>
                  <SelectTrigger className={errors.departementId ? 'border-red-500' : ''}><SelectValue placeholder={departements.length === 0 ? "Aucun département" : "Sélectionnez un département"} /></SelectTrigger>
                  <SelectContent>
                    {departements.map((d) => (<SelectItem key={d.id} value={String(d.id)}>{d.libelle}</SelectItem>))}
                  </SelectContent>
                </Select>
                {errors.departementId && <p className="text-sm text-red-500">{errors.departementId}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="chefFiliereId">Chef de filière</Label>
                <Select name="chefFiliereId" value={filiere.chefFiliereId ? String(filiere.chefFiliereId) : "null"} onValueChange={(value) => handleSelectChange('chefFiliereId', value)} disabled={enseignants.length === 0}>
                  <SelectTrigger><SelectValue placeholder={enseignants.length === 0 ? "Aucun enseignant" : "Sélectionnez un chef"} /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="null">Aucun chef assigné</SelectItem>
                    {enseignants.map((e) => (<SelectItem key={e.id} value={String(e.id)}>{e.prenom} {e.nom}</SelectItem>))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            {availableSemestres.length > 0 && (
              <div className="space-y-4 pt-4 border-t">
                <Label className="font-semibold">Sélectionnez les semestres *</Label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {availableSemestres.map((semestre) => (
                    <div key={semestre} className="flex items-center space-x-2">
                      <Checkbox
                        id={semestre}
                        checked={filiere.semestres.includes(semestre)}
                        onCheckedChange={() => handleSemestreChange(semestre)}
                      />
                      <Label htmlFor={semestre} className="font-normal">{semestre}</Label>
                    </div>
                  ))}
                </div>
                {errors.semestres && <p className="text-sm text-red-500">{errors.semestres}</p>}
              </div>
            )}
          </CardContent>

          <CardFooter className="flex justify-end space-x-3">
            {/* FIX 2: Correction du chemin de navigation */}
            <Button type="button" variant="outline" onClick={() => navigate('/espace-employe/admin/filiere')}>
              Annuler
            </Button>
            <Button type="submit" disabled={isSubmitting || departements.length === 0}>
              {isSubmitting ? (isEditMode ? 'Mise à jour...' : 'Création...') : (isEditMode ? 'Mettre à jour' : 'Créer la filière')}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}