import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Plus, Edit, Trash2, Search, ChevronDown, Download } from "lucide-react";
import { getAllFilieres, deleteFiliere } from '../../../api/apiServices/adminServices/filiereService';
import NotFound from "../../../componant/global/NotFound";
import { toast } from 'sonner';

const FiliereListPage = () => {
  const [filieres, setFilieres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [size] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');

  const navigate = useNavigate();

  const fetchFilieres = async (currentPage, search = '') => {
    setLoading(true);
    try {
      const params = { 
        page: currentPage, 
        size, 
        sort: 'id,asc',
        ...(search && { search })
      };
      
      const response = await getAllFilieres(params);
      setFilieres(response.content);
      setTotalPages(response.totalPages);
      setError(null);
    } catch (err) {
      console.error("Error fetching filieres:", err);
      const errorMessage = err.message || "Erreur lors du chargement des filières.";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFilieres(page, searchTerm);
  }, [page, searchTerm]);

  const handleDelete = async (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cette filière ?")) {
      try {
        await deleteFiliere(id);
        toast.success("Filière supprimée avec succès.");
        if (filieres.length === 1 && page > 0) {
          setPage(prevPage => prevPage - 1);
        } else {
          fetchFilieres(page, searchTerm);
        }
      } catch (err) {
        console.error("Error deleting filiere:", err);
        const errorMessage = err.message || "Erreur lors de la suppression.";
        setError(errorMessage);
        toast.error(errorMessage);
      }
    }
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setPage(0);
  };

  const handleNextPage = () => {
    if (page < totalPages - 1) {
      setPage(page + 1);
    }
  };

  const handlePrevPage = () => {
    if (page > 0) {
      setPage(prevPage => prevPage - 1);
    }
  };

  return (
    <Card className="p-1 sm:p-5">
      <CardHeader>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <CardTitle>Liste des Filières</CardTitle>

          <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par nom..."
                className="pl-8"
                value={searchTerm}
                onChange={handleSearch}
              />
            </div>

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
            <Button onClick={() => navigate("/espace-employe/admin/filiere/new")}>
              <Plus className="mr-2 h-4 w-4" />
              Ajouter une Filière
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {loading ? (
          <div className="text-center py-4">Chargement des filières...</div>
        ) : error ? (
          <div className="text-center text-red-500 py-4">Erreur: {error}</div>
        ) : filieres.length === 0 ? (
          <div className="text-center py-4">
            <NotFound message="Aucune filière trouvée." />
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Libellé</TableHead>
                <TableHead>Durée</TableHead>
                <TableHead>Département</TableHead>
                <TableHead>Chef</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filieres.map((filiere) => (
                <TableRow key={filiere.id}>
                  <TableCell className="font-medium">{filiere.code}</TableCell>
                  <TableCell>{filiere.libelle}</TableCell>
                  <TableCell>{filiere.dureeAnnees}</TableCell>
                  <TableCell>{filiere.departementNom || 'N/A'}</TableCell>
                  <TableCell>{filiere.chefFiliereNomComplet || 'Non assigné'}</TableCell>
                  <TableCell className="text-center space-x-2">
                    {/* FIX 2: Correction du chemin de navigation */}
                    <Link to={`/espace-employe/admin/filiere/edit/${filiere.id}`} asChild>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(filiere.id)}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>

      <CardFooter className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="text-sm text-muted-foreground">
          {filieres.length > 0 ? (
            <>
              Affichage de <span className="font-medium">{(page * size) + 1}</span> à <span className="font-medium">{(page * size) + filieres.length}</span> sur un total approximatif de {" "}
              <span className="font-medium">{(totalPages * size)}</span> filières
            </>
          ) : (
            "Aucune filière à afficher"
          )}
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

export default FiliereListPage;