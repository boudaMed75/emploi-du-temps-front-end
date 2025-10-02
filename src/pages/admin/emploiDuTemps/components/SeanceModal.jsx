// src/pages/admin/emploidutemps/components/SeanceModal.jsx

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { addSeance, updateSeance } from '../../../../api/apiServices/adminServices/EmploiDuTempsServices';
// MODIFIÉ : Import du service spécifique
import { getModulesByPromotionAndSemester } from '../../../../api/apiServices/adminServices/modulePromotionService';
import { getAllSalles } from '../../../../api/apiServices/adminServices/salleService';

const orderedDays = ["LUNDI", "MARDI", "MERCREDI", "JEUDI", "VENDREDI", "SAMEDI", "DIMANCHE"];
const seanceTypes = ["COURS", "TD", "TP", "EXAMEN"];

// MODIFIÉ : Accepter les nouveaux props
export const SeanceModal = ({ isOpen, onClose, onSuccess, currentSeance, emploiDuTempsId, promotionId, semestreId }) => {
    const [formData, setFormData] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const [modulePromotions, setModulePromotions] = useState([]);
    const [salles, setSalles] = useState([]);
    const [loadingDropdowns, setLoadingDropdowns] = useState(true);

    useEffect(() => {
        if (isOpen) {
            setLoadingDropdowns(true);
            const initialState = {
                jour: currentSeance?.jour || '',
                heureDebut: currentSeance?.heureDebut || '',
                heureFin: currentSeance?.heureFin || '',
                modulePromotionId: currentSeance?.modulePromotionId || '',
                salleId: currentSeance?.salleId || '',
                type: currentSeance?.type || '',
                emploiDuTempsId: emploiDuTempsId,
            };
            setFormData(initialState);

            Promise.all([
                // MODIFIÉ : Utiliser l'appel API spécifique avec les IDs reçus
                getModulesByPromotionAndSemester(promotionId, semestreId),
                getAllSalles({ page: 0, size: 200 })
            ]).then(([modulesData, sallesData]) => {
                // MODIFIÉ : Le service retourne directement un tableau, pas un objet .content
                setModulePromotions(modulesData || []);
                setSalles(sallesData.content || []);
            }).catch(err => {
                toast.error("Erreur de chargement des options du formulaire.");
            }).finally(() => {
                setLoadingDropdowns(false);
            });
        }
    }, [isOpen, currentSeance, emploiDuTempsId, promotionId, semestreId]); // MODIFIÉ : Ajouter les props aux dépendances
    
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
            // La logique de soumission reste la même
            if (currentSeance) {
                await updateSeance(currentSeance.id, formData);
                toast.success("Séance modifiée avec succès.");
            } else {
                await addSeance(formData);
                toast.success("Séance ajoutée avec succès.");
            }
            onSuccess();
            onClose();
        } catch (err) {
            toast.error(err.response?.data?.message || err.message || "Échec de l'enregistrement.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{currentSeance ? 'Modifier' : 'Ajouter'} une Séance</DialogTitle>
                </DialogHeader>
                {loadingDropdowns ? <div className="py-8 text-center">Chargement...</div> : (
                    <form onSubmit={handleSubmit} className="grid gap-4 py-4">
                        {/* Jour */}
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="jour" className="text-right">Jour</Label>
                            <Select value={formData.jour} onValueChange={(v) => handleSelectChange('jour', v)}><SelectTrigger className="col-span-3"><SelectValue /></SelectTrigger><SelectContent>{orderedDays.map(d=><SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent></Select>
                        </div>
                        {/* Heure Début */}
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="heureDebut" className="text-right">Début</Label>
                            <Input id="heureDebut" type="time" value={formData.heureDebut} onChange={handleChange} className="col-span-3" />
                        </div>
                        {/* Heure Fin */}
                         <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="heureFin" className="text-right">Fin</Label>
                            <Input id="heureFin" type="time" value={formData.heureFin} onChange={handleChange} className="col-span-3" />
                        </div>
                        {/* Module */}
                        <div className="grid grid-cols-4 items-center gap-4">
                             <Label htmlFor="modulePromotionId" className="text-right">Module</Label>
                             <Select value={String(formData.modulePromotionId)} onValueChange={(v) => handleSelectChange('modulePromotionId', v)}><SelectTrigger className="col-span-3"><SelectValue/></SelectTrigger><SelectContent>{modulePromotions.map(m=><SelectItem key={m.id} value={String(m.id)}>{m.moduleReferenceNom}</SelectItem>)}</SelectContent></Select>
                        </div>
                        {/* Salle */}
                        <div className="grid grid-cols-4 items-center gap-4">
                             <Label htmlFor="salleId" className="text-right">Salle</Label>
                             <Select value={String(formData.salleId)} onValueChange={(v) => handleSelectChange('salleId', v)}><SelectTrigger className="col-span-3"><SelectValue/></SelectTrigger><SelectContent>{salles.map(s=><SelectItem key={s.id} value={String(s.id)}>{s.code}</SelectItem>)}</SelectContent></Select>
                        </div>
                        {/* Type */}
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="type" className="text-right">Type</Label>
                            <Select value={formData.type} onValueChange={(v) => handleSelectChange('type', v)}><SelectTrigger className="col-span-3"><SelectValue /></SelectTrigger><SelectContent>{seanceTypes.map(t=><SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent></Select>
                        </div>

                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={onClose}>Annuler</Button>
                            <Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Enregistrement...' : 'Enregistrer'}</Button>
                        </DialogFooter>
                    </form>
                )}
            </DialogContent>
        </Dialog>
    );
};