import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { createDepartement, getDepartementById, updateDepartement, assignChefToDepartement } from '../../../api/apiServices/adminServices/departementService';
import { getAllEnseignants } from '../../../api/apiServices/adminServices/enseignantService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { toast } from 'sonner';
import { z } from 'zod';

const departementSchema = z.object({
    code: z.string().min(2, "Le code doit contenir au moins 2 caractères"),
    libelle: z.string().min(2, "Le libellé doit contenir au moins 2 caractères"),
    chefId: z.string().optional().transform(value => value ? Number(value) : undefined),
    dateNominationChef: z.string().optional(),
});

export default function DepartementFormPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [departement, setDepartement] = useState({
        code: '',
        libelle: '',
        chefId: '', 
        dateNominationChef: '',
    });
    const [enseignants, setEnseignants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [errors, setErrors] = useState({});
    const [isEditMode, setIsEditMode] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const fetchDependencies = async () => {
            try {
                const enseignantsResponse = await getAllEnseignants({ page: 0, size: 100 });
                setEnseignants(enseignantsResponse.content);

                if (id) {
                    setIsEditMode(true);
                    const departementData = await getDepartementById(id);
                    setDepartement({
                        ...departementData,
                        chefId: departementData.chefId ? String(departementData.chefId) : '',
                        dateNominationChef: departementData.dateNominationChef ? new Date(departementData.dateNominationChef).toISOString().split('T')[0] : '',
                    });
                }
            } catch (err) {
                console.error("Error fetching dependencies:", err);
                toast.error(err.message || "Erreur lors du chargement des données.");
            } finally {
                setLoading(false);
            }
        };
        fetchDependencies();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setDepartement((prevDepartement) => ({
            ...prevDepartement,
            [name]: value,
        }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    const handleSelectChange = (name, value) => {
        setDepartement((prevDepartement) => ({
            ...prevDepartement,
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
            const dataToValidate = { ...departement };
            
            // Note: La logique de validation dynamique avec Zod est complexe mais semble correcte.
            let currentSchema = departementSchema;
            if (dataToValidate.chefId && dataToValidate.dateNominationChef) {
                currentSchema = currentSchema.extend({
                    chefId: z.string().min(1, "Veuillez sélectionner un chef."),
                    dateNominationChef: z.string().min(1, "La date de nomination est obligatoire pour un chef."),
                });
            } else if (dataToValidate.chefId || dataToValidate.dateNominationChef) {
                currentSchema = currentSchema.extend({
                    chefId: z.string().min(1, "Veuillez sélectionner un chef et une date de nomination."),
                    dateNominationChef: z.string().min(1, "La date de nomination est obligatoire pour un chef."),
                });
            }

            currentSchema.parse(dataToValidate);

            const toastId = toast.loading(isEditMode ? 'Mise à jour du département...' : 'Enregistrement du département...');

            const commonDepartementData = {
                code: dataToValidate.code,
                libelle: dataToValidate.libelle,
            };

            if (isEditMode) {
                await updateDepartement(id, commonDepartementData);
                if (dataToValidate.chefId && dataToValidate.dateNominationChef) {
                    await assignChefToDepartement(id, {
                        departementId: Number(id),
                        estChefDepartement: true,
                        enseignantId: Number(dataToValidate.chefId),
                        dateNominationChef: new Date(dataToValidate.dateNominationChef),
                    });
                }
                toast.success('Département mis à jour avec succès', { id: toastId });
            } else {
                const createdDept = await createDepartement(commonDepartementData);
                if (dataToValidate.chefId && dataToValidate.dateNominationChef) {
                    await assignChefToDepartement(createdDept.id, {
                        departementId: createdDept.id,
                        estChefDepartement: true,
                        enseignantId: Number(dataToValidate.chefId),
                        dateNominationChef: new Date(dataToValidate.dateNominationChef),
                    });
                }
                toast.success('Département ajouté avec succès', { id: toastId });
                setDepartement({ code: '', libelle: '', chefId: '', dateNominationChef: '' });
                setErrors({});
            }
            
            // FIX 1: Correction du chemin de redirection après soumission
            navigate('/espace-employe/admin/departements');

        } catch (error) {
            if (error instanceof z.ZodError) {
                const fieldErrors = {};
                error.errors.forEach(err => {
                    fieldErrors[err.path[0]] = err.message;
                });
                setErrors(fieldErrors);
                toast.error('Veuillez corriger les erreurs dans le formulaire');
            } else {
                console.error('Full error:', error);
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
                        {isEditMode ? 'Modifier Département' : 'Ajouter un Nouveau Département'}
                    </CardTitle>
                </CardHeader>

                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-6 mt-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Code */}
                            <div className="space-y-2">
                                <Label htmlFor="code">Code *</Label>
                                <Input
                                    id="code"
                                    name="code"
                                    value={departement.code}
                                    onChange={handleChange}
                                    className={errors.code ? 'border-red-500' : ''}
                                />
                                {errors.code && <p className="text-sm text-red-500">{errors.code}</p>}
                            </div>

                            {/* Libellé */}
                            <div className="space-y-2">
                                <Label htmlFor="libelle">Libellé *</Label>
                                <Input
                                    id="libelle"
                                    name="libelle"
                                    value={departement.libelle}
                                    onChange={handleChange}
                                    className={errors.libelle ? 'border-red-500' : ''}
                                />
                                {errors.libelle && <p className="text-sm text-red-500">{errors.libelle}</p>}
                            </div>
                        </div>

                        {/* Les champs pour le chef sont commentés comme dans votre original, je les laisse ainsi. */}
                    </CardContent>

                    <CardFooter className="flex justify-end space-x-3">
                        {/* FIX 2: Correction du chemin pour le bouton Annuler */}
                        <Button type="button" variant="outline" onClick={() => navigate('/espace-employe/admin/departements')}>
                            Annuler
                        </Button>
                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? (isEditMode ? 'Mise à jour...' : 'Création...') : (isEditMode ? 'Mettre à jour' : 'Ajouter')}
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}