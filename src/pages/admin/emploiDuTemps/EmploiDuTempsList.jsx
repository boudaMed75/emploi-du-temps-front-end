import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Plus, Eye, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { getAllEmploiDuTemps, deleteEmploiDuTemps } from '../../../api/apiServices/adminServices/EmploiDuTempsServices';
import NotFound from '../../../componant/global/NotFound';

const EmploiDuTempsList = () => {
    const [emploisDuTemps, setEmploisDuTemps] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchEmploisDuTemps = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getAllEmploiDuTemps();
            setEmploisDuTemps(data);
        } catch (err) {
            setError('Erreur lors du chargement des emplois du temps.');
            toast.error('Erreur lors du chargement des emplois du temps.');
            console.error('Error fetching emplois du temps:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEmploisDuTemps();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Êtes-vous sûr de vouloir supprimer cet emploi du temps ?")) {
            try {
                await deleteEmploiDuTemps(id);
                setEmploisDuTemps(prev => prev.filter(edt => edt.id !== id));
                toast.success('Emploi du temps supprimé avec succès.');
            } catch (err) {
                toast.error('Échec de la suppression de l\'emploi du temps.');
                console.error('Error deleting emploi du temps:', err);
            }
        }
    };

    if (loading) return <div className="p-4 text-center">Chargement des emplois du temps...</div>;
    if (error) return <div className="p-4 text-center text-destructive">{error}</div>;

    return (
        <div className="container mx-auto py-6 px-4 space-y-6">
            <Card>
                <CardHeader className="border-b flex-row justify-between items-center">
                    <CardTitle>Gestion des Emplois du Temps</CardTitle>
                    <Button asChild>
                        {/* FIX 1: Correction du chemin de navigation pour la création */}
                        <Link to="/espace-employe/admin/emploi-du-temps/add">
                            <Plus className="mr-2 h-4 w-4" /> Créer Emploi du Temps
                        </Link>
                    </Button>
                </CardHeader>
                <CardContent className="p-4">
                    {emploisDuTemps.length === 0 ? (
                        <NotFound message="Aucun emploi du temps trouvé. Créez-en un nouveau." />
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Nom</TableHead>
                                    <TableHead>Classe</TableHead>
                                    <TableHead>Semestre</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {emploisDuTemps.map((edt) => (
                                    <TableRow key={edt.id}>
                                        <TableCell className="font-medium">{edt.nom}</TableCell>
                                        <TableCell>{edt.classeCode}</TableCell>
                                        <TableCell>{edt.semestreNum}</TableCell>
                                        <TableCell className="text-right space-x-2">
                                            <Button variant="ghost" size="sm" asChild>
                                                {/* FIX 2: Correction du chemin de navigation pour voir les détails */}
                                                <Link to={`/espace-employe/admin/emploi-du-temps/${edt.id}`}>
                                                    <Eye className="h-4 w-4" />
                                                </Link>
                                            </Button>
                                            <Button variant="ghost" size="sm" onClick={() => handleDelete(edt.id)}>
                                                <Trash2 className="h-4 w-4 text-red-500" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

export default EmploiDuTempsList;