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
import { getAllModules, deleteModule } from '../../../api/apiServices/adminServices/moduleService';
import NotFound from "../../../componant/global/NotFound";
import { toast } from 'sonner';

const ModuleListPage = () => {
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [size] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');

  const navigate = useNavigate();

  const fetchModules = async (currentPage, search = '') => {
    setLoading(true);
    try {
      const params = { 
        page: currentPage, 
        size, 
        sort: 'id,asc',
        ...(search && { search })
      };
      
      const response = await getAllModules(params);
      setModules(response.content);
      setTotalPages(response.totalPages);
      setError(null);
    } catch (err) {
      console.error("Error fetching modules:", err);
      const errorMessage = err.message || "Erreur lors du chargement des modules.";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchModules(page, searchTerm);
  }, [page, searchTerm]);

  const handleDelete = async (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce module ?")) {
      try {
        await deleteModule(id);
        toast.success("Module supprimé avec succès.");
        if (modules.length === 1 && page > 0) {
          setPage(prevPage => prevPage - 1);
        } else {
          fetchModules(page, searchTerm);
        }
      } catch (err) {
        console.error("Error deleting module:", err);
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
          <CardTitle>Liste des Modules</CardTitle>

          <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par libellé..."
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
            <Button onClick={() => navigate("/espace-employe/admin/modules/new")}>
              <Plus className="mr-2 h-4 w-4" />
              Ajouter un Module
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {loading ? (
          <div className="text-center py-4">Chargement des modules...</div>
        ) : error ? (
          <div className="text-center text-red-500 py-4">Erreur: {error}</div>
        ) : modules.length === 0 ? (
          <div className="text-center py-4">
            <NotFound message="Aucun module trouvé." />
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Libellé</TableHead>
                <TableHead>Volume Horaire</TableHead>
                <TableHead>Séparé</TableHead>
                <TableHead>Mutualisé</TableHead>
                <TableHead>Semestre</TableHead>
                <TableHead>Filière</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {modules.map((module) => (
                <TableRow key={module.id}>
                  <TableCell className="font-medium">{module.libelle}</TableCell>
                  <TableCell>{module.volumeHoraire}h</TableCell>
                  <TableCell>{module.isSeperated ? 'Oui' : 'Non'}</TableCell>
                  <TableCell>{module.isMetuale ? 'Oui' : 'Non'}</TableCell>
                  <TableCell>{module.semestreReference || 'N/A'}</TableCell>
                  <TableCell>{module.filiereLibelle || 'N/A'}</TableCell>
                  <TableCell className="text-center space-x-2">
                    {/* FIX 2: Correction du chemin de navigation */}
                    <Link to={`/espace-employe/admin/modules/edit/${module.id}`} asChild>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(module.id)}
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
          {modules.length > 0 ? (
            <>
              Affichage de <span className="font-medium">{(page * size) + 1}</span> à <span className="font-medium">{(page * size) + modules.length}</span> sur un total approximatif de {" "}
              <span className="font-medium">{(totalPages * size)}</span> modules
            </>
          ) : (
            "Aucun module à afficher"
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

export default ModuleListPage;