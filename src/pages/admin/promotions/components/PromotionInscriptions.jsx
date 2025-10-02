// src/pages/admin/promotions/components/PromotionInscriptions.jsx

import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Search, Plus, Edit, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { getInscriptionsByPromotion, deleteInscription } from "../../../../api/apiServices/adminServices/InscriptionServices";
import NotFound from "../../../../componant/global/NotFound";

const PromotionInscriptions = ({ promotionId }) => {
    const navigate = useNavigate();
    const [inscriptions, setInscriptions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [page, setPage] = useState(0);
    const pageSize = 5;

    const fetchInscriptions = async () => {
        if (!promotionId) return;
        setLoading(true);
        try {
            const data = await getInscriptionsByPromotion(promotionId);
            setInscriptions(data);
        } catch (err) {
            setError("Erreur lors du chargement des inscriptions.");
            console.error("Error fetching inscriptions:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInscriptions();
    }, [promotionId]);

    const handleDelete = async (inscriptionId) => {
        if (window.confirm("Êtes-vous sûr de vouloir supprimer cette inscription ?")) {
            try {
                await deleteInscription(inscriptionId);
                toast.success("Inscription supprimée avec succès.");
                fetchInscriptions(); // Refresh the list
            } catch (err) {
                toast.error(`Échec de la suppression: ${err.message}`);
            }
        }
    };

    const filteredInscriptions = useMemo(() => {
        if (!searchTerm) return inscriptions;
        return inscriptions.filter(i => 
            i.etudiantNomComplet?.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [inscriptions, searchTerm]);

    const paginatedInscriptions = useMemo(() => {
        return filteredInscriptions.slice(page * pageSize, (page + 1) * pageSize);
    }, [filteredInscriptions, page, pageSize]);

    const totalPages = Math.ceil(filteredInscriptions.length / pageSize);

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <span>Liste des Inscriptions ({filteredInscriptions.length})</span>
                    <div className="flex items-center gap-2 w-full md:w-auto">
                        <div className="relative flex-grow">
                           <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                           <Input placeholder="Rechercher par nom..." className="pl-8" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                        </div>
                        <Button onClick={() => navigate(`/admin/inscriptions/new`)}><Plus className="mr-2 h-4 w-4" /> Ajouter</Button>
                    </div>
                </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                {loading ? (
                    <p className="text-center py-4">Chargement des inscriptions...</p>
                ) : error ? (
                    <p className="text-center py-4 text-destructive">{error}</p>
                ) : inscriptions.length === 0 ? (
                    <div className="p-4"><NotFound message="Aucune inscription trouvée pour cette promotion." /></div>
                ) : (
                    <Table>
                        <TableHeader><TableRow><TableHead>ID</TableHead><TableHead>Étudiant</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
                        <TableBody>
                            {paginatedInscriptions.map(ins => (
                                <TableRow key={ins.id}>
                                    <TableCell>{ins.id}</TableCell>
                                    <TableCell>{ins.etudiantNomComplet}</TableCell>
                                    <TableCell className="text-right space-x-1">
                                        <Button asChild variant="ghost" size="icon"><Link to={`/admin/inscriptions/edit/${ins.id}`} title="Modifier"><Edit className="h-4 w-4" /></Link></Button>
                                        <Button variant="ghost" size="icon" onClick={() => handleDelete(ins.id)} title="Supprimer"><Trash2 className="h-4 w-4 text-red-500" /></Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </CardContent>
            {totalPages > 1 && (
                <CardFooter className="flex justify-between items-center pt-4">
                    <div className="text-sm text-muted-foreground">Page {page + 1} sur {totalPages}</div>
                    <div className="space-x-2">
                        <Button onClick={() => setPage(p => p - 1)} disabled={page === 0} variant="outline">Précédent</Button>
                        <Button onClick={() => setPage(p => p + 1)} disabled={page >= totalPages - 1} variant="outline">Suivant</Button>
                    </div>
                </CardFooter>
            )}
        </Card>
    );
};

export default PromotionInscriptions;