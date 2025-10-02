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
import { getAllEtudiants, deleteEtudiant } from '../../../api/apiServices/adminServices/etudiantService';
import NotFound from "../../../componant/global/NotFound";
import { toast } from 'sonner';

const EtudiantListPage = () => {
  const [etudiants, setEtudiants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [size] = useState(10);
  const [totalPages, setTotalPages] = useState(0);

  const navigate = useNavigate();

  const fetchEtudiants = async (currentPage) => {
    setLoading(true);
    try {
      const response = await getAllEtudiants({ page: currentPage, size, sort: 'id,asc' });
      setEtudiants(response.content);
      setTotalPages(response.totalPages);
      setError(null);
    } catch (err) {
      console.error("Error fetching students:", err);
      const errorMessage = err.message || "Erreur lors du chargement des étudiants.";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEtudiants(page);
  }, [page]);

  const handleDelete = async (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cet étudiant ?")) {
      try {
        await deleteEtudiant(id);
        toast.success("Étudiant supprimé avec succès.");
        if (etudiants.length === 1 && page > 0) {
          setPage(prevPage => prevPage - 1);
        } else {
          fetchEtudiants(page);
        }
      } catch (err) {
        console.error("Error deleting student:", err);
        const errorMessage = err.message || "Erreur lors de la suppression de l'étudiant.";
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
          <CardTitle>Liste des Étudiants</CardTitle>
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

            {/* FIX 1: Correction du chemin de navigation */}
            <Button onClick={() => navigate("/espace-employe/admin/etudiants/new")}>
              <Plus className="mr-2 h-4 w-4" />
              Ajouter un Étudiant
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {loading ? (
          <div className="text-center py-4">Chargement des étudiants...</div>
        ) : error ? (
          <div className="text-center text-red-500 py-4">Erreur: {error}</div>
        ) : etudiants.length === 0 ? (
          <div className="text-center py-4">
            <NotFound message="Aucun étudiant trouvé." />
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Nom</TableHead>
                <TableHead>Prénom</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Classe</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {etudiants.map((etudiant) => (
                <TableRow key={etudiant.id}>
                  <TableCell className="font-medium">{etudiant.id}</TableCell>
                  <TableCell>{etudiant.nom}</TableCell>
                  <TableCell>{etudiant.prenom}</TableCell>
                  <TableCell>{etudiant.email}</TableCell>
                  <TableCell>{etudiant.classeNom || 'N/A'}</TableCell>
                  <TableCell className="text-center space-x-2">
                    {/* FIX 2: Correction du chemin de navigation */}
                    <Link to={`/espace-employe/admin/etudiants/edit/${etudiant.id}`} asChild>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(etudiant.id)}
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
          {etudiants.length > 0 ? (
            <>
              Affichage de <span className="font-medium">{(page * size) + 1}</span> à <span className="font-medium">{(page * size) + etudiants.length}</span> sur un total approximatif de{" "}
              <span className="font-medium">{(totalPages * size)}</span> étudiants
            </>
          ) : (
            "Aucun étudiant à afficher"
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

export default EtudiantListPage;