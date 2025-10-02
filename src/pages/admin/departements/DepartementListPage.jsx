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
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Plus, Edit, Trash2, ChevronDown, Download } from "lucide-react";
import { getAllDepartements, deleteDepartement } from '../../../api/apiServices/adminServices/departementService';
import NotFound from "../../../componant/global/NotFound";
import { toast } from 'sonner';

const DepartementListPage = () => {
  const [departements, setDepartements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [size] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);

  const navigate = useNavigate();

  const fetchDepartements = async (currentPage) => {
    setLoading(true);
    try {
      const response = await getAllDepartements({ page: currentPage, size, sort: 'id,asc' });
      setDepartements(response.content);
      setTotalPages(response.totalPages);
      setTotalElements(response.totalElements); 
      setError(null);
    } catch (err) {
      console.error("Error fetching departments:", err);
      const errorMessage = err.message || "Erreur lors du chargement des départements.";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartements(page);
  }, [page]);

  const handleDelete = async (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce département ?")) {
      try {
        await deleteDepartement(id);
        toast.success("Département supprimé avec succès.");
        // Gère le cas où l'on supprime le dernier élément d'une page
        if (departements.length === 1 && page > 0) {
          setPage(prevPage => prevPage - 1);
        } else {
          fetchDepartements(page);
        }
      } catch (err) {
        console.error("Error deleting department:", err);
        const errorMessage = err.message || "Erreur lors de la suppression du département.";
        setError(errorMessage);
        toast.error(errorMessage);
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
      setPage(prevPage => prevPage - 1);
    }
  };

  return (
    <Card className="p-1 sm:p-5">
      <CardHeader>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <CardTitle>Liste des Départements</CardTitle>
          <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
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

            {/* Ce chemin est correct */}
            <Button onClick={() => navigate("/espace-employe/admin/departements/new")}>
              <Plus className="mr-2 h-4 w-4" />
              Ajouter un Département
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {loading ? (
          <div className="text-center py-4">Chargement des départements...</div>
        ) : error ? (
          <div className="text-center text-red-500 py-4">Erreur: {error}</div>
        ) : departements.length === 0 ? (
          <div className="text-center py-4">
            <NotFound message="Aucun département trouvé." />
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Libellé</TableHead>
                <TableHead>Chef</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {departements.map((departement) => (
                <TableRow key={departement.id}>
                  <TableCell className="font-medium">{departement.code}</TableCell>
                  <TableCell>{departement.libelle}</TableCell>
                  <TableCell>{departement.chefNom || 'Non assigné'}</TableCell>
                  <TableCell className="text-center space-x-2">
                    {/* Ce chemin est correct */}
                    <Link to={`/espace-employe/admin/departements/edit/${departement.id}`} asChild>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(departement.id)}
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
          {departements.length > 0 ? (
            <>
              Affichage de <span className="font-medium">{(page * size) + 1}</span> à <span className="font-medium">{(page * size) + departements.length}</span> sur{" "}
              <span className="font-medium">{totalElements}</span> départements
            </>
          ) : (
            "Aucun département à afficher"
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

export default DepartementListPage;