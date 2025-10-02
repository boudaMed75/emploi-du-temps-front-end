// src/pages/admin/promotions/components/PromotionClasses.jsx

import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp } from "lucide-react";
import { getClassesByPromotionId } from "../../../../api/apiServices/adminServices/classesService";
import NotFound from "../../../../componant/global/NotFound";

const PromotionClasses = ({ promotionId }) => {
    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [expandedClasses, setExpandedClasses] = useState({});

    useEffect(() => {
        if (!promotionId) return;
        
        const fetchClasses = async () => {
            setLoading(true);
            try {
                const data = await getClassesByPromotionId(promotionId);
                setClasses(data);
            } catch (err) {
                setError("Erreur lors du chargement des classes.");
                console.error("Error fetching classes:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchClasses();
    }, [promotionId]);
    
    const toggleClassExpansion = (classId) => {
        setExpandedClasses(prev => ({ ...prev, [classId]: !prev[classId] }));
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Classes de la promotion ({classes.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                {loading ? (
                    <p className="text-center py-4">Chargement des classes...</p>
                ) : error ? (
                    <p className="text-center py-4 text-destructive">{error}</p>
                ) : classes.length === 0 ? (
                    <div className="p-4">
                        <NotFound message="Aucune classe trouvée. Utilisez le bouton 'Diviser en Classes'." />
                    </div>
                ) : (
                    <div className="space-y-4 p-4">
                        {classes.map((cls) => (
                            <Card key={cls.id} className="shadow-sm">
                                <CardHeader className="p-4 flex flex-row justify-between items-center bg-gray-50 dark:bg-gray-800 rounded-t-lg">
                                    <div>
                                        <CardTitle className="text-lg">{cls.code}</CardTitle>
                                        <p className="text-sm text-muted-foreground">Étudiants: {cls.nbrEleves}</p>
                                    </div>
                                    <Button variant="ghost" size="sm" onClick={() => toggleClassExpansion(cls.id)} aria-expanded={!!expandedClasses[cls.id]}>
                                        {expandedClasses[cls.id] ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                                    </Button>
                                </CardHeader>
                                {expandedClasses[cls.id] && (
                                    <CardContent className="p-4">
                                        {cls.etudiantDtos?.length > 0 ? (
                                            <ul className="list-disc pl-5 space-y-1 text-sm">
                                                {cls.etudiantDtos
                                                    .sort((a, b) => (a.nomComplet || "").localeCompare(b.nomComplet || ""))
                                                    .map(e => <li key={e.id}>{e.nomComplet}</li>)
                                                }
                                            </ul>
                                        ) : (
                                            <p className="text-sm italic text-muted-foreground">Aucun étudiant n'est assigné à cette classe.</p>
                                        )}
                                    </CardContent>
                                )}
                            </Card>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
};

export default PromotionClasses;