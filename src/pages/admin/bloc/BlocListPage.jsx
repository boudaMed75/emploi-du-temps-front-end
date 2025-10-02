import React, { useState, useEffect, useMemo } from "react";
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
import { getAllBlocs, deleteBloc } from '../../../api/apiServices/adminServices/blocService';
import NotFound from "../../../componant/global/NotFound";

const BlocListPage = () => {
  const [allBlocs, setAllBlocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [size] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');

  const navigate = useNavigate();

  const filteredBlocs = useMemo(() => {
    if (!searchTerm) return allBlocs;
    
    return allBlocs.filter(bloc => 
      bloc.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bloc.localisation.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [allBlocs, searchTerm]);

  const paginatedBlocs = useMemo(() => {
    const startIndex = page * size;
    return filteredBlocs.slice(startIndex, startIndex + size);
  }, [filteredBlocs, page, size]);

  const totalPages = useMemo(() => {
    return Math.ceil(filteredBlocs.length / size);
  }, [filteredBlocs, size]);

  const fetchBlocs = async () => {
    setLoading(true);
    try {
      const response = await getAllBlocs();
      setAllBlocs(response);
      setError(null);
    } catch (err) {
      console.error("Error fetching blocs:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlocs();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce bloc ?")) {
      try {
        await deleteBloc(id);
        fetchBlocs();
      } catch (err) {
        console.error("Error deleting bloc:", err);
        setError(err.message);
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
          <CardTitle>Liste des Blocs</CardTitle>

          <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par nom ou localisation..."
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

            {/* Ce chemin est correct */}
            <Button onClick={() => navigate("/espace-employe/admin/blocs/new")}>
              <Plus className="mr-2 h-4 w-4" />
              Ajouter un Bloc
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {loading ? (
          <div className="text-center py-4">Chargement des blocs...</div>
        ) : error ? (
          <div className="text-center text-red-500 py-4">Erreur: {error}</div>
        ) : allBlocs.length === 0 ? (
          <div className="text-center py-4">
            <NotFound message="Aucun bloc trouvé." />
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nom</TableHead>
                <TableHead>Localisation</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedBlocs.map((bloc) => (
                <TableRow key={bloc.id}>
                  <TableCell className="font-medium">{bloc.nom}</TableCell>
                  <TableCell>{bloc.localisation}</TableCell>
                  <TableCell className="text-center space-x-2">
                    {/* Ce chemin est correct */}
                    <Link to={`/espace-employe/admin/blocs/edit/${bloc.id}`} asChild>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(bloc.id)}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                    {/* Ce chemin est correct */}
                    <Link to={`/espace-employe/admin/blocs/${bloc.id}`} asChild>
                      <Button variant="ghost" size="sm">
                        Voir détails
                      </Button>
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>

      <CardFooter className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="text-sm text-muted-foreground">
          {filteredBlocs.length > 0 ? (
            <>
              Affichage <span className="font-medium">{(page * size) + 1}</span>-
              <span className="font-medium">
                {Math.min((page * size) + size, filteredBlocs.length)}
              </span> sur{" "}
              <span className="font-medium">{filteredBlocs.length}</span> blocs
            </>
          ) : (
            "Aucun bloc à afficher"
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
            disabled={page >= totalPages - 1 || filteredBlocs.length === 0}
            variant="outline"
          >
            Suivant
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default BlocListPage;