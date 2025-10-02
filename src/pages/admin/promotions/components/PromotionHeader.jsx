// src/pages/admin/promotions/components/PromotionHeader.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Printer, Divide } from "lucide-react";
import { toast } from "sonner";
import { assignStudentsToClasses } from "../../../../api/apiServices/adminServices/classesService";

const PromotionHeader = ({ promotion }) => {
    const navigate = useNavigate();
    const [assigningClasses, setAssigningClasses] = useState(false);

    const handleAssignClasses = async () => {
        if (!promotion || !promotion.id) return;
        setAssigningClasses(true);
        const toastId = toast.loading("Division en classes en cours...");
        try {
            const result = await assignStudentsToClasses(promotion.id);
            toast.success(result || "Promotion divisée en classes avec succès !", { id: toastId });
            // Note: Re-fetching should be handled by the parent or relevant component
            window.location.reload(); // Simple solution to refresh all data
        } catch (err) {
            toast.error(err.message || "Échec de la division en classes.", { id: toastId });
        } finally {
            setAssigningClasses(false);
        }
    };

    const handleImprimer = () => {
        window.print();
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Détails de la promotion : {promotion.codePromotion}</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><p className="text-sm text-muted-foreground">Filière</p><p className="font-medium">{promotion.filiereNom || 'N/A'}</p></div>
                <div><p className="text-sm text-muted-foreground">Année Universitaire</p><p className="font-medium">{promotion.anneeUniversitaireNom || 'N/A'}</p></div>
                <div><p className="text-sm text-muted-foreground">Année dans la filière</p><p className="font-medium">{promotion.annee}</p></div>
                <div><p className="text-sm text-muted-foreground">Durée de la filière</p><p className="font-medium">{promotion.dureeAnnees} ans</p></div>
            </CardContent>
            <CardFooter className="flex justify-between border-t pt-4">
                <Button variant="outline" onClick={() => navigate(-1)}>Retour</Button>
                <div className="flex gap-2">
                    <Button onClick={handleAssignClasses} disabled={assigningClasses} className="bg-blue-500 hover:bg-blue-600">
                        {assigningClasses ? "Division..." : <><Divide className="mr-2 h-4 w-4" /> Diviser en Classes</>}
                    </Button>
                    <Button onClick={handleImprimer}><Printer className="mr-2 h-4 w-4" /> Imprimer</Button>
                </div>
            </CardFooter>
        </Card>
    );
};

export default PromotionHeader;