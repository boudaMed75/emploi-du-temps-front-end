// src/pages/admin/promotions/components/AssignEnseignantModal.jsx

import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { toast } from 'sonner';

// Assurez-vous que ces chemins d'importation sont corrects
import { getAllEnseignants } from '../../../../api/apiServices/adminServices/enseignantService';
import { assignEnseignantToModule } from '../../../../api/apiServices/adminServices/modulePromotionService';

export const AssignEnseignantModal = ({ modulePromotion, isOpen, onClose, onSuccess }) => {
    const [enseignants, setEnseignants] = useState([]);
    const [selectedEnseignantId, setSelectedEnseignantId] = useState('');
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setLoading(true);
            // Pré-remplir avec l'enseignant actuellement affecté, s'il y en a un
            setSelectedEnseignantId(modulePromotion.enseignantResponsable?.id ? String(modulePromotion.enseignantResponsable.id) : 'null');

            getAllEnseignants({ page: 0, size: 200 }) // Récupérer tous les enseignants
                .then(response => {
                    setEnseignants(response.content || []);
                })
                .catch(err => toast.error("Erreur lors du chargement des enseignants."))
                .finally(() => setLoading(false));
        }
    }, [isOpen, modulePromotion]);

    const handleSubmit = async () => {
        setIsSubmitting(true);
        const toastId = toast.loading("Affectation en cours...");

        // Convertir la chaîne "null" en une vraie valeur null pour l'API
        const finalEnseignantId = selectedEnseignantId === 'null' ? null : Number(selectedEnseignantId);

        try {
            // Utilisation du service pour affecter l'enseignant
            await assignEnseignantToModule(modulePromotion.id, finalEnseignantId);
            toast.success("Enseignant affecté avec succès !", { id: toastId });
            onSuccess(); // Déclencher un rafraîchissement sur le composant parent
            onClose();   // Fermer le modal
        } catch (err) {
            toast.error(err.message, { id: toastId });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Affecter un Enseignant</DialogTitle>
                    <DialogDescription>
                        Module: <strong>{modulePromotion?.moduleReference?.libelle}</strong>
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                    {loading ? (
                        <p>Chargement des enseignants...</p>
                    ) : (
                        <div className="grid gap-2">
                            <Label htmlFor="enseignant-select">Enseignant Responsable</Label>
                            <Select
                                value={selectedEnseignantId}
                                onValueChange={setSelectedEnseignantId}
                            >
                                <SelectTrigger id="enseignant-select">
                                    <SelectValue placeholder="Sélectionnez un enseignant" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="null">Aucun enseignant</SelectItem>
                                    {enseignants.map(ens => (
                                        <SelectItem key={ens.id} value={String(ens.id)}>
                                            {ens.prenom} {ens.nom}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    )}
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={onClose} disabled={isSubmitting}>Annuler</Button>
                    <Button onClick={handleSubmit} disabled={isSubmitting}>
                        {isSubmitting ? "Enregistrement..." : "Enregistrer"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};