import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { createEmploiDuTemps } from '../../../api/apiServices/adminServices/EmploiDuTempsServices'; 
import { getAllClasses } from '../../../api/apiServices/adminServices/classesService';

const localSemestres = [
  { id: 1, numero: 'S1', anneeUniversitaireNom: '2024-2025' },
  { id: 2, numero: 'S3', anneeUniversitaireNom: '2024-2025' },
  { id: 3, numero: 'S5', anneeUniversitaireNom: '2024-2025' },
  { id: 4, numero: 'S2', anneeUniversitaireNom: '2024-2025' },
  { id: 5, numero: 'S4', anneeUniversitaireNom: '2024-2025' },
  { id: 6, numero: 'S6', anneeUniversitaireNom: '2024-2025' },
];

const EmploiDuTempsCreate = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        nom: '',
        classeId: '',
        semestreId: '',
    });
    const [classes, setClasses] = useState([]);
    const [semestres, setSemestres] = useState(localSemestres);
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDependencies = async () => {
            try {
                const classesData = await getAllClasses();
                console.log('Classes fetched:', classesData);
                setClasses(classesData.content);
            } catch (err) {
                setError('Erreur lors du chargement des classes.');
                toast.error('Erreur de chargement des données requises.');
                console.error('Error fetching dependencies for EDT creation:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchDependencies();
    }, []);

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSelectChange = (id, value) => {
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const newEmploiDuTemps = await createEmploiDuTemps(formData);
            toast.success('Emploi du temps créé avec succès !');
            navigate(`/espace-employe/admin/emploi-du-temps/${newEmploiDuTemps.id}`);
        } catch (err) {
            const errorMessage = err.response?.data?.message || err.message || "Échec de la création de l'emploi du temps.";
            toast.error(errorMessage);
            console.error('Error creating emploi du temps:', err);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (loading) return <div className="p-4 text-center">Chargement des options...</div>;
    if (error) return <div className="p-4 text-center text-destructive">{error}</div>;

    return (
        <div className="container mx-auto py-6 px-4">
            <Card className="max-w-lg mx-auto">
                <CardHeader>
                    <CardTitle>Créer un Nouvel Emploi du Temps</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="grid gap-4">
                        <div className="grid w-full items-center gap-1.5">
                            <Label htmlFor="nom">Nom de l'Emploi du Temps</Label>
                            <Input id="nom" type="text" value={formData.nom} onChange={handleChange} required />
                        </div>
                        <div className="grid w-full items-center gap-1.5">
                            <Label htmlFor="classeId">Classe</Label>
                            <Select
                                onValueChange={(value) => handleSelectChange('classeId', value)}
                                value={formData.classeId}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Sélectionner une classe" />
                                </SelectTrigger>
                                <SelectContent>
                                    {classes.map(cls => (
                                        <SelectItem key={cls.id} value={String(cls.id)}>
                                            {cls.code} (Promotion: {cls.promotionCode})
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid w-full items-center gap-1.5">
                            <Label htmlFor="semestreId">Semestre</Label>
                            <Select
                                onValueChange={(value) => handleSelectChange('semestreId', value)}
                                value={formData.semestreId}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Sélectionner un semestre" />
                                </SelectTrigger>
                                <SelectContent>
                                    {semestres.map(sem => (
                                        <SelectItem key={sem.id} value={String(sem.id)}>
                                            {sem.numero} ({sem.anneeUniversitaireNom})
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <CardFooter className="flex justify-end p-0 pt-4">
                            <Button type="submit" disabled={isSubmitting}>
                                {isSubmitting ? 'Création...' : 'Créer'}
                            </Button>
                        </CardFooter>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
};

export default EmploiDuTempsCreate;