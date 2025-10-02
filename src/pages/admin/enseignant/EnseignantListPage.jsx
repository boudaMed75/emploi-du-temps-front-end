import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAllEnseignants, deleteEnseignant } from '../../../api/apiServices/adminServices/enseignantService';
import { Button } from '@/components/ui/button';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Plus, Search, Filter, ChevronDown, Download, Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import NotFound from '../../../componant/global/NotFound';

const specialtyOptions = [
    "Informatique", "Mathématiques", "Physique", "Chimie", "Biologie",
    "Sciences Économiques", "Droit", "Gestion", "Communication", "Langues"
];

const EnseignantListPage = () => {
    const [enseignants, setEnseignants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(0);
    const [size] = useState(10);
    const [totalPages, setTotalPages] = useState(0);
    const [filters, setFilters] = useState({
        search: "",
        specialite: ""
    });
    const navigate = useNavigate();

    const fetchEnseignants = async (currentPage) => {
        setLoading(true);
        try {
            const response = await getAllEnseignants({ page: currentPage, size, sort: 'id,asc' });
            setEnseignants(response.content);
            setTotalPages(response.totalPages);
            setError(null);
        } catch (err) {
            setError(err.message);
            toast.error(err.message || "Erreur lors du chargement des enseignants.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEnseignants(page);
    }, [page]);

    const handleFilterChange = (filterName, value) => {
        setFilters(prev => ({ ...prev, [filterName]: value }));
    };

    const handleDelete = async (id) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer cet enseignant ?')) {
            try {
                await deleteEnseignant(id);
                toast.success('Enseignant supprimé avec succès.');
                fetchEnseignants(page);
            } catch (err) {
                setError(err.message);
                toast.error(err.message || "Erreur lors de la suppression de l'enseignant.");
            }
        }
    };

    const handleNextPage = () => {
        if (page < totalPages - 1) {
            setPage(page + 1);
        }
    };

    const handlePrevPage = () => {
        if (page > 0) {
            setPage(page - 1);
        }
    };

    const filteredEnseignants = enseignants.filter(enseignant => {
        const matchesSearch = 
            enseignant.nom.toLowerCase().includes(filters.search.toLowerCase()) ||
            enseignant.prenom.toLowerCase().includes(filters.search.toLowerCase()) ||
            enseignant.email.toLowerCase().includes(filters.search.toLowerCase());
        
        const matchesSpecialty = !filters.specialite || (enseignant.specialite && enseignant.specialite === filters.specialite);
        
        return matchesSearch && matchesSpecialty;
    });

    if (loading) return <div className="p-4 text-center">Chargement des enseignants...</div>;
    if (error) return <div className="p-4 text-center text-red-500">Erreur: {error}</div>;

    return (
        <Card className="p-1 sm:p-5">
            <CardHeader>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <CardTitle className="text-2xl">Liste des Enseignants</CardTitle>

                    <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
                        <div className="relative w-full md:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Rechercher..."
                                className="pl-8"
                                value={filters.search}
                                onChange={(e) => handleFilterChange("search", e.target.value)}
                            />
                        </div>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline">
                                    <Filter className="mr-2 h-4 w-4" />
                                    Filtres
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-56 p-3 space-y-4">
                                <div>
                                    <h6 className="mb-3 text-sm font-medium">Spécialité</h6>
                                    <div className="space-y-2">
                                        {specialtyOptions.map((specialty) => (
                                            <div key={specialty} className="flex items-center space-x-2">
                                                <Checkbox
                                                    id={`specialty-${specialty}`}
                                                    checked={filters.specialite === specialty}
                                                    onCheckedChange={() =>
                                                        handleFilterChange("specialite", filters.specialite === specialty ? "" : specialty)
                                                    }
                                                />
                                                <Label htmlFor={`specialty-${specialty}`} className="text-sm font-medium">
                                                    {specialty}
                                                </Label>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </DropdownMenuContent>
                        </DropdownMenu>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline">
                                    Actions <ChevronDown className="ml-2 h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuItem>
                                    <Download className="mr-2 h-4 w-4" />
                                    Exporter en Excel
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                    <Download className="mr-2 h-4 w-4" />
                                    Exporter en PDF
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>

                        {/* FIX 1: Correction du chemin de navigation */}
                        <Button onClick={() => navigate("/espace-employe/admin/enseignants/new")}>
                            <Plus className="mr-2 h-4 w-4" />
                            Ajouter un Enseignant
                        </Button>
                    </div>
                </div>
            </CardHeader>

            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>ID</TableHead>
                            <TableHead>Nom & Prénom</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Spécialité</TableHead>
                            <TableHead className="text-center">Chef Département</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredEnseignants.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-4">
                                    <NotFound message="Aucun enseignant trouvé" />
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredEnseignants.map((enseignant) => (
                                <TableRow key={enseignant.id}>
                                    <TableCell className="font-medium">{enseignant.id}</TableCell>
                                    <TableCell>{enseignant.prenom} {enseignant.nom}</TableCell>
                                    <TableCell>{enseignant.email}</TableCell>
                                    <TableCell>{enseignant.specialite || 'N/A'}</TableCell>
                                    <TableCell className="text-center">
                                        <Badge variant={enseignant.estChefDepartement ? "default" : "destructive"}>
                                            {enseignant.estChefDepartement ? "Oui" : "Non"}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right space-x-2">
                                        {/* FIX 2: Correction du chemin de navigation */}
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => navigate(`/espace-employe/admin/enseignants/edit/${enseignant.id}`)}
                                        >
                                            <Edit className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleDelete(enseignant.id)}
                                            className="text-red-600 hover:text-red-800"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </CardContent>

            <CardFooter className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="text-sm text-muted-foreground">
                    {/* Note: Pagination info might be slightly off due to client-side filtering.
                        For large datasets, server-side filtering would be more accurate. */}
                    Affichage de {filteredEnseignants.length} sur {enseignants.length} enseignants (Page {page + 1})
                </div>
                <div className="flex justify-center mt-4 space-x-2">
                    <Button
                        onClick={handlePrevPage}
                        disabled={page === 0}
                        variant="outline"
                    >
                        Précédent
                    </Button>
                    <span className="py-2 px-4 text-gray-700">Page {page + 1} sur {totalPages}</span>
                    <Button
                        onClick={handleNextPage}
                        disabled={page >= totalPages - 1}
                        variant="outline"
                    >
                        Suivant
                    </Button>
                </div>
            </CardFooter>
        </Card>
    );
};

export default EnseignantListPage;