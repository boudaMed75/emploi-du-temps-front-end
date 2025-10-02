import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { createEnseignant, getEnseignantById, updateEnseignant, assignChefDepartement } from '../../../api/apiServices/adminServices/enseignantService'
import { getAllDepartements } from '../../../api/apiServices/adminServices/departementService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { toast } from 'sonner';
import { z } from 'zod';

const enseignantSchema = z.object({
    nom: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
    prenom: z.string().min(2, "Le prénom doit contenir au moins 2 caractères"),
    email: z.string().email("Email invalide"),
    password: z.string().min(6, "Le mot de passe doit contenir au moins 6 caractères").optional(),
    specialite: z.string().optional(),
    estChefDepartement: z.boolean(),
    dateNominationChef: z.string().optional(),
    departementId: z.string().optional().transform(value => value ? Number(value) : undefined),
});

export default function EnseignantFormPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [enseignant, setEnseignant] = useState({
        nom: '',
        prenom: '',
        email: '',
        password: '',
        specialite: '',
        estChefDepartement: false,
        dateNominationChef: '',
        departementId: '',
    });
    const [departements, setDepartements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [errors, setErrors] = useState({});
    const [isEditMode, setIsEditMode] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const fetchDependencies = async () => {
            try {
                const deptResponse = await getAllDepartements({ page: 0, size: 100 });
                setDepartements(deptResponse.content);

                if (id) {
                    setIsEditMode(true);
                    const enseignantData = await getEnseignantById(id);
                    setEnseignant({
                        ...enseignantData,
                        password: '',
                        dateNominationChef: enseignantData.dateNominationChef ? new Date(enseignantData.dateNominationChef).toISOString().split('T')[0] : '',
                        departementId: enseignantData.departementId ? String(enseignantData.departementId) : '',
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
        const { name, value, type, checked } = e.target;
        setEnseignant((prevEnseignant) => ({
            ...prevEnseignant,
            [name]: type === 'checkbox' ? checked : value,
        }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    const handleSelectChange = (name, value) => {
        setEnseignant((prevEnseignant) => ({
            ...prevEnseignant,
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
            const dataToValidate = { ...enseignant };

            let currentEnseignantSchema = enseignantSchema;
            if (!isEditMode && !dataToValidate.password) {
                currentEnseignantSchema = currentEnseignantSchema.extend({
                    password: z.string().min(6, "Le mot de passe est obligatoire pour la création")
                });
            } else if (isEditMode && !dataToValidate.password) {
                delete dataToValidate.password;
            }

            if (!dataToValidate.estChefDepartement) {
                dataToValidate.dateNominationChef = '';
                dataToValidate.departementId = '';
            } else {
                if (dataToValidate.dateNominationChef) {
                    dataToValidate.dateNominationChef = new Date(dataToValidate.dateNominationChef);
                } else {
                    currentEnseignantSchema = currentEnseignantSchema.extend({
                        dateNominationChef: z.string().min(1, "La date de nomination est obligatoire pour un chef de département")
                    });
                }
                if (!dataToValidate.departementId) {
                    currentEnseignantSchema = currentEnseignantSchema.extend({
                        departementId: z.string().min(1, "Le département est obligatoire pour un chef de département").transform(Number)
                    });
                }
            }

            currentEnseignantSchema.parse(dataToValidate);

            const toastId = toast.loading(isEditMode ? 'Mise à jour de l\'enseignant...' : 'Enregistrement de l\'enseignant...');

            if (isEditMode) {
                await updateEnseignant(id, dataToValidate);
                if (dataToValidate.estChefDepartement && dataToValidate.departementId) {
                    await assignChefDepartement(id, {
                        estChefDepartement: true,
                        dateNominationChef: dataToValidate.dateNominationChef,
                        departementId: dataToValidate.departementId
                    });
                }
                toast.success('Enseignant mis à jour avec succès', { id: toastId });
            } else {
                const createdEnseignant = await createEnseignant(dataToValidate);
                if (createdEnseignant.estChefDepartement && dataToValidate.departementId) {
                    await assignChefDepartement(createdEnseignant.id, {
                        estChefDepartement: true,
                        dateNominationChef: dataToValidate.dateNominationChef,
                        departementId: dataToValidate.departementId
                    });
                }
                toast.success('Enseignant ajouté avec succès', { id: toastId });
                setEnseignant({
                    nom: '', prenom: '', email: '', password: '', specialite: '',
                    estChefDepartement: false, dateNominationChef: '', departementId: '',
                });
                setErrors({});
            }
            // FIX 1: Correction du chemin de redirection
            navigate('/espace-employe/admin/enseignants');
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
                        {isEditMode ? 'Modifier Enseignant' : 'Ajouter un Nouvel Enseignant'}
                    </CardTitle>
                </CardHeader>

                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-6 mt-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Nom */}
                            <div className="space-y-2">
                                <Label htmlFor="nom">Nom *</Label>
                                <Input id="nom" name="nom" value={enseignant.nom} onChange={handleChange} className={errors.nom ? 'border-red-500' : ''} />
                                {errors.nom && <p className="text-sm text-red-500">{errors.nom}</p>}
                            </div>

                            {/* Prénom */}
                            <div className="space-y-2">
                                <Label htmlFor="prenom">Prénom *</Label>
                                <Input id="prenom" name="prenom" value={enseignant.prenom} onChange={handleChange} className={errors.prenom ? 'border-red-500' : ''} />
                                {errors.prenom && <p className="text-sm text-red-500">{errors.prenom}</p>}
                            </div>

                            {/* Email */}
                            <div className="space-y-2">
                                <Label htmlFor="email">Email *</Label>
                                <Input id="email" name="email" type="email" value={enseignant.email} onChange={handleChange} className={errors.email ? 'border-red-500' : ''} />
                                {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                            </div>

                            {/* Password */}
                            <div className="space-y-2">
                                <Label htmlFor="password">{isEditMode ? 'Nouveau Mot de passe (optionnel)' : 'Mot de passe *'}</Label>
                                <Input id="password" name="password" type="password" value={enseignant.password} onChange={handleChange} className={errors.password ? 'border-red-500' : ''} placeholder={isEditMode ? "Laissez vide pour ne pas changer" : ""} />
                                {errors.password && <p className="text-sm text-red-500">{errors.password}</p>}
                            </div>

                            {/* Spécialité */}
                            <div className="space-y-2">
                                <Label htmlFor="specialite">Spécialité</Label>
                                <Input id="specialite" name="specialite" value={enseignant.specialite} onChange={handleChange} className={errors.specialite ? 'border-red-500' : ''} />
                                {errors.specialite && <p className="text-sm text-red-500">{errors.specialite}</p>}
                            </div>

                            {/* Est Chef de Département Checkbox */}
                            <div className="flex items-center space-x-2 md:col-span-2">
                                <input type="checkbox" name="estChefDepartement" id="estChefDepartement" checked={enseignant.estChefDepartement} onChange={handleChange} className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                                <Label htmlFor="estChefDepartement" className="text-sm font-medium text-gray-700">Est Chef de Département ?</Label>
                            </div>

                            {/* Champs conditionnels pour le chef */}
                            {enseignant.estChefDepartement && (
                                <>
                                    <div className="space-y-2">
                                        <Label htmlFor="dateNominationChef">Date de Nomination *</Label>
                                        <Input id="dateNominationChef" name="dateNominationChef" type="date" value={enseignant.dateNominationChef} onChange={handleChange} className={errors.dateNominationChef ? 'border-red-500' : ''} />
                                        {errors.dateNominationChef && <p className="text-sm text-red-500">{errors.dateNominationChef}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="departementId">Département *</Label>
                                        <Select name="departementId" value={enseignant.departementId} onValueChange={(value) => handleSelectChange('departementId', value)}>
                                            <SelectTrigger className={errors.departementId ? 'border-red-500' : ''}>
                                                <SelectValue placeholder="Sélectionnez un département" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="">Sélectionnez un département</SelectItem>
                                                {departements.map((dept) => (
                                                    <SelectItem key={dept.id} value={String(dept.id)}>
                                                        {dept.libelle}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        {errors.departementId && <p className="text-sm text-red-500">{errors.departementId}</p>}
                                    </div>
                                </>
                            )}
                        </div>
                    </CardContent>

                    <CardFooter className="flex justify-end space-x-3">
                        {/* FIX 2: Correction du chemin pour le bouton Annuler */}
                        <Button type="button" variant="outline" onClick={() => navigate('/espace-employe/admin/enseignants')}>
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