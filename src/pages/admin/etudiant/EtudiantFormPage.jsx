import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { createEtudiant, getEtudiantById, updateEtudiant } from '../../../api/apiServices/adminServices/etudiantService';
import { getAllClasses } from '../../../api/apiServices/adminServices/classesService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { toast } from 'sonner';
import { z } from 'zod';

const etudiantSchema = z.object({
    nom: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
    prenom: z.string().min(2, "Le prénom doit contenir au moins 2 caractères"),
    email: z.string().email("Email invalide"),
    password: z.string().min(6, "Le mot de passe doit contenir au moins 6 caractères").optional(),
    numCarte: z.string().min(1, "Le numéro de carte est obligatoire"),
    codeMassar: z.string().min(1, "Le code Massar est obligatoire"),
});

export default function EtudiantFormPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [etudiant, setEtudiant] = useState({
        nom: '',
        prenom: '',
        email: '',
        password: '',
        numCarte: '',
        codeMassar: '',
        classeId: '',
    });
    const [classes, setClasses] = useState([]);
    // FIX: Initial loading state should be true to show loading indicator
    const [loading, setLoading] = useState(true);
    const [errors, setErrors] = useState({});
    const [isEditMode, setIsEditMode] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // FIX: Uncommented useEffect to allow data fetching
    useEffect(() => {
        const fetchDependencies = async () => {
            setLoading(true);
            try {
                // Fetch classes for dropdown
                const classResponse = await getAllClasses({ page: 0, size: 100 });
                setClasses(classResponse.content);

                if (id) {
                    setIsEditMode(true);
                    const etudiantData = await getEtudiantById(id);
                    setEtudiant({
                        ...etudiantData,
                        classeId: etudiantData.classeId ? String(etudiantData.classeId) : '',
                        password: '' // Never pre-fill password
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
        setEtudiant((prevEtudiant) => ({
            ...prevEtudiant,
            [name]: value,
        }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    const handleSelectChange = (name, value) => {
        setEtudiant((prevEtudiant) => ({
            ...prevEtudiant,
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
            const dataToValidate = { ...etudiant };
            let currentSchema = etudiantSchema;

            if (isEditMode && !dataToValidate.password) {
                delete dataToValidate.password;
            } else if (!isEditMode) {
                 currentSchema = currentSchema.extend({
                    password: z.string().min(6, "Le mot de passe est obligatoire pour la création")
                });
            }
            
            currentSchema.parse(dataToValidate);

            const toastId = toast.loading(isEditMode ? 'Mise à jour de l\'étudiant...' : 'Enregistrement de l\'étudiant...');

            if (isEditMode) {
                await updateEtudiant(id, dataToValidate);
                toast.success('Étudiant mis à jour avec succès', { id: toastId });
            } else {
                await createEtudiant(dataToValidate);
                toast.success('Étudiant ajouté avec succès', { id: toastId });
                setEtudiant({
                    nom: '', prenom: '', email: '', password: '', numCarte: '', codeMassar: '', classeId: ''
                });
                setErrors({});
            }
            // FIX 1: Correction du chemin de redirection
            navigate('/espace-employe/admin/etudiants');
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
                        {isEditMode ? 'Modifier Étudiant' : 'Ajouter un Nouvel Étudiant'}
                    </CardTitle>
                </CardHeader>

                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-6 mt-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Nom */}
                            <div className="space-y-2">
                                <Label htmlFor="nom">Nom *</Label>
                                <Input id="nom" name="nom" value={etudiant.nom} onChange={handleChange} className={errors.nom ? 'border-red-500' : ''} />
                                {errors.nom && <p className="text-sm text-red-500">{errors.nom}</p>}
                            </div>

                            {/* Prénom */}
                            <div className="space-y-2">
                                <Label htmlFor="prenom">Prénom *</Label>
                                <Input id="prenom" name="prenom" value={etudiant.prenom} onChange={handleChange} className={errors.prenom ? 'border-red-500' : ''} />
                                {errors.prenom && <p className="text-sm text-red-500">{errors.prenom}</p>}
                            </div>

                            {/* Email */}
                            <div className="space-y-2">
                                <Label htmlFor="email">Email *</Label>
                                <Input id="email" name="email" type="email" value={etudiant.email} onChange={handleChange} className={errors.email ? 'border-red-500' : ''} />
                                {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                            </div>
                            
                            {/* Password */}
                             <div className="space-y-2">
                                <Label htmlFor="password">{isEditMode ? 'Nouveau Mot de passe (optionnel)' : 'Mot de passe *'}</Label>
                                <Input id="password" name="password" type="password" value={etudiant.password} onChange={handleChange} className={errors.password ? 'border-red-500' : ''} placeholder={isEditMode ? "Laissez vide pour ne pas changer" : ""} />
                                {errors.password && <p className="text-sm text-red-500">{errors.password}</p>}
                            </div>


                            {/* Numéro de Carte */}
                            <div className="space-y-2">
                                <Label htmlFor="numCarte">Numéro de Carte *</Label>
                                <Input id="numCarte" name="numCarte" value={etudiant.numCarte} onChange={handleChange} className={errors.numCarte ? 'border-red-500' : ''} />
                                {errors.numCarte && <p className="text-sm text-red-500">{errors.numCarte}</p>}
                            </div>

                            {/* Code Massar */}
                            <div className="space-y-2">
                                <Label htmlFor="codeMassar">Code Massar *</Label>
                                <Input id="codeMassar" name="codeMassar" value={etudiant.codeMassar} onChange={handleChange} className={errors.codeMassar ? 'border-red-500' : ''} />
                                {errors.codeMassar && <p className="text-sm text-red-500">{errors.codeMassar}</p>}
                            </div>

                            {/* Classe (Laissé commenté comme dans votre code original) */}
                            {/* <div className="space-y-2">
                                <Label htmlFor="classeId">Classe *</Label>
                                <Select name="classeId" value={etudiant.classeId} onValueChange={(value) => handleSelectChange('classeId', value)}>
                                    <SelectTrigger className={errors.classeId ? 'border-red-500' : ''}>
                                        <SelectValue placeholder="Sélectionnez une classe" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="">Sélectionnez une classe</SelectItem>
                                        {classes.map((classe) => (
                                            <SelectItem key={classe.id} value={String(classe.id)}>
                                                {classe.nom}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.classeId && <p className="text-sm text-red-500">{errors.classeId}</p>}
                            </div> */}
                        </div>
                    </CardContent>

                    <CardFooter className="flex justify-end space-x-3">
                        {/* FIX 2: Correction du chemin pour le bouton Annuler */}
                        <Button type="button" variant="outline" onClick={() => navigate('/espace-employe/admin/etudiants')}>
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