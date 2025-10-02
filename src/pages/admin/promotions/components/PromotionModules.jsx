// src/pages/admin/promotions/components/PromotionModules.jsx

import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { RefreshCw, UserPlus, Edit } from "lucide-react"; // MODIFIÉ : Ajout de l'icône 'Edit'
import { toast } from "sonner";
import { generateModulesForPromotion, getModulesByPromotionAndSemester } from "../../../../api/apiServices/adminServices/modulePromotionService";
import NotFound from "../../../../componant/global/NotFound";
import { AssignEnseignantModal } from './AssignEnseignantModal';

const semestreIdMap = { S1: 1, S2: 4, S3: 2, S4: 5, S5: 3, S6: 6, S7: 7, S8: 8, S9: 9, S10: 10 };

const PromotionModules = ({ promotion }) => {
    const [modules, setModules] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedModule, setSelectedModule] = useState(null);

    const determineTargetSemestres = (promo) => {
        if (!promo || !promo.dureeAnnees) {
            return [];
        }
        if (promo.dureeAnnees === 3) {
            return { 1: ["S1", "S2"], 2: ["S3", "S4"], 3: ["S5", "S6"] }[promo.annee] || [];
        } else if (promo.dureeAnnees === 2) {
            return { 1: ["S7", "S8"], 2: ["S9", "S10"] }[promo.annee] || [];
        }
        return [];
    };

    const targetSemestres = determineTargetSemestres(promotion);

    const fetchModules = async () => {
        if (targetSemestres.length === 0) {
            setLoading(false);
            setModules({});
            return;
        }
        setLoading(true);
        try {
            const promises = targetSemestres.map(semName => 
                getModulesByPromotionAndSemester(promotion.id, semestreIdMap[semName])
                    .then(data => ({ [semName]: data }))
            );
            const results = await Promise.all(promises);
            setModules(Object.assign({}, ...results));
        } catch (err) {
            setError("Erreur chargement modules.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (promotion) {
            fetchModules();
        }
    }, [promotion]);

    const handleGenerateModules = async () => {
        setIsGenerating(true);
        const toastId = toast.loading("Génération des modules...");
        try {
            await generateModulesForPromotion(promotion.id);
            toast.success("Modules générés avec succès !", { id: toastId });
            fetchModules();
        } catch (err) {
            toast.error(err.message || "Échec de la génération.", { id: toastId });
        } finally {
            setIsGenerating(false);
        }
    };

    const openAssignModal = (module) => {
        setSelectedModule(module);
        setIsModalOpen(true);
    };

    const handleAssignmentSuccess = () => {
        fetchModules();
    };

    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>Modules de la Promotion</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {loading ? <p>Chargement des modules...</p> : 
                     error ? <p className="text-destructive">{error}</p> :
                     targetSemestres.length === 0 ? <NotFound message="Aucun semestre à afficher." /> :
                     targetSemestres.map(semestreName => (
                        <div key={semestreName}>
                            <h3 className="text-lg font-semibold mb-2 border-b pb-1">Semestre {semestreName}</h3>
                            {modules[semestreName]?.length > 0 ? (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Code</TableHead>
                                            <TableHead>Libellé</TableHead>
                                            <TableHead>Enseignant Responsable</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {modules[semestreName].map(mod => (
                                            <TableRow key={mod.id}>
                                                <TableCell>{mod.code}</TableCell>
                                                {/* MODIFIÉ : Utilise les champs directs du DTO */}
                                                <TableCell>{mod.moduleReferenceNom || 'N/A'}</TableCell>
                                                <TableCell>
                                                    {mod.enseignantResponsableNomComplet ? (
                                                        mod.enseignantResponsableNomComplet
                                                    ) : (
                                                        <span className="text-xs italic text-muted-foreground">Non assigné</span>
                                                    )}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    {/* MODIFIÉ : Logique d'affichage conditionnel pour le bouton */}
                                                    {mod.enseignantResponsableNomComplet ? (
                                                        <Button variant="outline" size="sm" onClick={() => openAssignModal(mod)} title="Modifier l'enseignant">
                                                            <Edit className="h-4 w-4" />
                                                        </Button>
                                                    ) : (
                                                        <Button variant="secondary" size="sm" onClick={() => openAssignModal(mod)} title="Affecter un enseignant">
                                                            <UserPlus className="h-4 w-4" />
                                                        </Button>
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            ) : (
                                <div className="text-center py-4 px-2 border rounded-md">
                                    <p className="text-sm text-muted-foreground mb-3">Aucun module n'a été généré pour ce semestre.</p>
                                    <Button onClick={handleGenerateModules} disabled={isGenerating} size="sm">
                                        <RefreshCw className={`mr-2 h-4 w-4 ${isGenerating ? 'animate-spin' : ''}`} />
                                        Générer les Modules
                                    </Button>
                                </div>
                            )}
                        </div>
                     ))
                    }
                </CardContent>
            </Card>

            {selectedModule && (
                <AssignEnseignantModal 
                    modulePromotion={selectedModule}
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onSuccess={handleAssignmentSuccess}
                />
            )}
        </>
    );
};

export default PromotionModules;