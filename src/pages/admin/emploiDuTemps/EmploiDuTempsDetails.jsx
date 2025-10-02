import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Plus, Edit, Trash2, CalendarPlus } from 'lucide-react';
import { toast } from 'sonner';

import { getEmploiDuTempsById, generateEmploiDuTemps, deleteSeance } from '../../../api/apiServices/adminServices/EmploiDuTempsServices';
import NotFound from '../../../componant/global/NotFound';
import { SeanceModal } from './components/SeanceModal';

const EmploiDuTempsDetails = () => {
    const { id } = useParams();
    const [emploiDuTemps, setEmploiDuTemps] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [modalState, setModalState] = useState({ isOpen: false, seance: null });

    const fetchData = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const edtData = await getEmploiDuTempsById(id);
            setEmploiDuTemps(edtData);
        } catch (err) {
            const errorMessage = err.response?.data?.message || 'Erreur lors du chargement de l\'emploi du temps.';
            setError(errorMessage);
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        if (id) {
            fetchData();
        } else {
            setLoading(false);
            setError("ID de l'emploi du temps manquant dans l'URL.");
        }
    }, [id, fetchData]);

    const handleGenerateTimetable = useCallback(async () => {
        if (!emploiDuTemps) return;
        setIsGenerating(true);
        const toastId = toast.loading("Génération de l'emploi du temps en cours...");
        try {
            const result = await generateEmploiDuTemps(emploiDuTemps.classeId, emploiDuTemps.semestreId);
            setEmploiDuTemps(result);
            toast.success("Emploi du temps généré avec succès !", { id: toastId });
        } catch (err) {
            toast.error(err.response?.data?.message || "Échec de la génération.", { id: toastId });
        } finally {
            setIsGenerating(false);
        }
    }, [emploiDuTemps]);
    
    const handleDeleteSeance = useCallback(async (seanceId) => {
        if (window.confirm("Êtes-vous sûr de vouloir supprimer cette séance ?")) {
            try {
                await deleteSeance(seanceId);
                toast.success("Séance supprimée avec succès.");
                fetchData();
            } catch (err) {
                toast.error(err.response?.data?.message || "Échec de la suppression.");
            }
        }
    }, [fetchData]);

    const handleModalSuccess = useCallback(() => {
        setModalState({ isOpen: false, seance: null });
        fetchData();
    }, [fetchData]);

    const seancesByDay = useMemo(() => {
        if (!emploiDuTemps?.seanceDtos) return {};
        const sorted = [...emploiDuTemps.seanceDtos].sort((a,b) => a.heureDebut.localeCompare(b.heureDebut));
        return sorted.reduce((acc, seance) => {
            (acc[seance.jour] = acc[seance.jour] || []).push(seance);
            return acc;
        }, {});
    }, [emploiDuTemps]);

    const orderedDays = ["LUNDI", "MARDI", "MERCREDI", "JEUDI", "VENDREDI", "SAMEDI", "DIMANCHE"];

    if (loading) return <div className="p-4 text-center">Chargement...</div>;
    if (error) return <div className="p-4 text-center text-destructive">{error}</div>;
    if (!emploiDuTemps) return <NotFound message="Emploi du temps non trouvé" />;

    return (
        <>
            <div className="container mx-auto py-6 px-4 space-y-6">
                <Card>
                    <CardHeader className="border-b">
                        <div className="flex justify-between items-center">
                            <CardTitle>{emploiDuTemps.nom}</CardTitle>
                            <div className="flex gap-2">
                                <Button onClick={handleGenerateTimetable} disabled={isGenerating} variant="outline"><CalendarPlus className="mr-2 h-4 w-4" />{isGenerating ? "Génération..." : "Générer Auto"}</Button>
                                <Button onClick={() => setModalState({ isOpen: true, seance: null })}><Plus className="mr-2 h-4 w-4" /> Ajouter Séance</Button>
                            </div>
                        </div>
                        <p className="text-sm text-muted-foreground">Classe: {emploiDuTemps.classeCode} | Semestre: {emploiDuTemps.semestreNum}</p>
                    </CardHeader>
                    <CardContent className="p-4">
                        {Object.keys(seancesByDay).length === 0 ? (
                            <NotFound message="Aucune séance planifiée." />
                        ) : (
                            <div className="space-y-6">
                                {orderedDays.map(day => seancesByDay[day] && (
                                    <div key={day} className="border rounded-lg shadow-sm">
                                        <h3 className="bg-gray-100 dark:bg-gray-800 p-3 font-semibold text-lg border-b">{day}</h3>
                                        <Table>
                                            <TableHeader><TableRow><TableHead>Heure</TableHead><TableHead>Module</TableHead><TableHead>Enseignant</TableHead><TableHead>Salle</TableHead><TableHead>Type</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
                                            <TableBody>
                                                {seancesByDay[day].map(seance => (
                                                    <TableRow key={seance.id}>
                                                        <TableCell>{seance.heureDebut} - {seance.heureFin}</TableCell>
                                                        <TableCell>{seance.modulePromotionLibelle}</TableCell>
                                                        <TableCell>{seance.enseignantNomComplet || 'N/A'}</TableCell>
                                                        <TableCell>{seance.salleCode}</TableCell>
                                                        <TableCell>{seance.type}</TableCell>
                                                        <TableCell className="text-right space-x-1">
                                                            <Button variant="ghost" size="icon" onClick={() => setModalState({ isOpen: true, seance: seance })}><Edit className="h-4 w-4" /></Button>
                                                            <Button variant="ghost" size="icon" onClick={() => handleDeleteSeance(seance.id)}><Trash2 className="h-4 w-4 text-red-500" /></Button>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {emploiDuTemps && (
                <SeanceModal 
                    isOpen={modalState.isOpen}
                    onClose={() => setModalState({ isOpen: false, seance: null })}
                    onSuccess={handleModalSuccess}
                    currentSeance={modalState.seance}
                    emploiDuTempsId={id}
                    promotionId={emploiDuTemps.promotionId}
                    semestreId={emploiDuTemps.semestreId}
                />
            )}
        </>
    );
};

export default EmploiDuTempsDetails;