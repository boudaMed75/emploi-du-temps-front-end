import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getDepartementById } from '../../../api/apiServices/adminServices/departementService';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import NotFound from "../../../componant/global/NotFound"; // Adjust path if necessary
import { format } from "date-fns"; // For date formatting
import { fr } from "date-fns/locale"; // For French locale

export default function DepartementDetailsPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [departement, setDepartement] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDepartementDetails = async () => {
            try {
                const data = await getDepartementById(id);
                setDepartement(data);
                setError(null);
            } catch (err) {
                console.error("Error fetching department details:", err);
                setError(err.message || "Erreur lors du chargement des détails du département.");
                toast.error(err.message || "Erreur lors du chargement des détails du département.");
            } finally {
                setLoading(false);
            }
        };

        fetchDepartementDetails();
    }, [id]);

    if (loading) return <div className="p-4 text-center">Chargement des détails du département...</div>;
    if (error) return <div className="p-4 text-center text-red-500">Erreur: {error}</div>;
    if (!departement) return <div className="p-4 text-center"><NotFound message="Département non trouvé." /></div>;

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        try {
            return format(new Date(dateString), "dd MMMM yyyy", { locale: fr });
        } catch (e) {
            console.error("Invalid date format:", dateString);
            return dateString; // Return original if formatting fails
        }
    };

    return (
        <div className="container mx-auto py-8 px-4 max-w-xl">
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl text-center">Détails du Département</CardTitle>
                    <CardDescription className="text-center">{departement.libelle}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label className="font-semibold">ID:</Label>
                        <p>{departement.id}</p>
                    </div>
                    <div>
                        <Label className="font-semibold">Code:</Label>
                        <p>{departement.code}</p>
                    </div>
                    <div>
                        <Label className="font-semibold">Libellé:</Label>
                        <p>{departement.libelle}</p>
                    </div>
                    <div>
                        <Label className="font-semibold">Chef de Département:</Label>
                        <p>{departement.chefNom || 'Non assigné'}</p>
                    </div>
                    {departement.chefNom && departement.dateNominationChef && (
                        <div>
                            <Label className="font-semibold">Date de Nomination Chef:</Label>
                            <p>{formatDate(departement.dateNominationChef)}</p>
                        </div>
                    )}
                </CardContent>
                <CardFooter className="flex justify-end space-x-3">
                    {/* FIX 1: Correction du chemin de navigation */}
                    <Button variant="outline" onClick={() => navigate('/espace-employe/admin/departements')}>
                        Retour à la liste
                    </Button>
                    {/* FIX 2: Correction du chemin de navigation */}
                    <Button onClick={() => navigate(`/espace-employe/admin/departements/edit/${departement.id}`)}>
                        Modifier
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}