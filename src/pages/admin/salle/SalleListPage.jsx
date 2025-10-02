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
import { Plus, Edit, Trash2, Search } from "lucide-react";
import { getAllSalles, deleteSalle } from '../../../api/apiServices/adminServices/salleService';
import NotFound from "../../../componant/global/NotFound";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

const SalleListPage = () => {
  const [salles, setSalles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [size] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('');

  const navigate = useNavigate();

  const fetchSalles = async (currentPage, search = '', type = '') => {
    setLoading(true);
    try {
      const params = { 
        page: currentPage, 
        size, 
        ...(search && { code: search }),
        ...(type && { type })
      };
      
      const response = await getAllSalles(params);
      setSalles(response.content);
      setTotalPages(response.totalPages);
      setError(null);
    } catch (err) {
      console.error("Error fetching salles:", err);
      const errorMessage = err.message || "Erreur lors du chargement des salles.";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSalles(page, searchTerm, typeFilter);
  }, [page, searchTerm, typeFilter]);

  const handleDelete = async (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cette salle ?")) {
      try {
        await deleteSalle(id);
        toast.success("Salle supprimée avec succès.");
        if (salles.length === 1 && page > 0) {
          setPage(prevPage => prevPage - 1);
        } else {
          fetchSalles(page, searchTerm, typeFilter);
        }
      } catch (err) {
        console.error("Error deleting salle:", err);
        const errorMessage = err.message || "Erreur lors de la suppression de la salle.";
        setError(errorMessage);
        toast.error(errorMessage);
      }
    }
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setPage(0);
  };

  const handleTypeFilter = (value) => {
    setTypeFilter(value);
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

  const typeOptions = [
    { value: '', label: 'Tous les types' },
    { value: 'TP', label: 'TP' },
    { value: 'PETITE_AMPHI', label: 'Petit Amphi' },
    { value: 'GRANDE_AMPHI', label: 'Grand Amphi' },
    { value: 'COURS_NORMAL', label: 'Salle de cours' }
  ];

  const getTypeLabel = (typeValue) => {
    const type = typeOptions.find(opt => opt.value === typeValue);
    return type ? type.label : typeValue;
  };

  return (
    <Card className="p-1 sm:p-5">
      <CardHeader>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <CardTitle>Liste des Salles</CardTitle>

          <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par code..."
                className="pl-8"
                value={searchTerm}
                onChange={handleSearch}
              />
            </div>

            <Select onValueChange={handleTypeFilter} value={typeFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Filtrer par type" />
              </SelectTrigger>
              <SelectContent>
                {typeOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* FIX 1: Correction du chemin de navigation */}
            <Button onClick={() => navigate("/espace-employe/admin/salles/new")}>
              <Plus className="mr-2 h-4 w-4" />
              Ajouter une Salle
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {loading ? (
          <div className="text-center py-4">Chargement des salles...</div>
        ) : error ? (
          <div className="text-center text-red-500 py-4">Erreur: {error}</div>
        ) : salles.length === 0 ? (
          <div className="text-center py-4">
            <NotFound message="Aucune salle trouvée." />
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Capacité</TableHead>
                <TableHead>Bloc</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {salles.map((salle) => (
                <TableRow key={salle.id}>
                  <TableCell className="font-medium">{salle.code}</TableCell>
                  <TableCell>{getTypeLabel(salle.type)}</TableCell>
                  <TableCell>{salle.capacite}</TableCell>
                  <TableCell>{salle.blocNom || 'N/A'}</TableCell>
                  <TableCell className="text-center space-x-2">
                    {/* FIX 2: Correction du chemin de navigation */}
                    <Link to={`/espace-employe/admin/salles/edit/${salle.id}`} asChild>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(salle.id)}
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
          {salles.length > 0 ? (
            <>
              Affichage de <span className="font-medium">{(page * size) + 1}</span> à <span className="font-medium">{(page * size) + salles.length}</span> sur un total approximatif de {" "}
              <span className="font-medium">{(totalPages * size)}</span> salles
            </>
          ) : (
            "Aucune salle à afficher"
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

export default SalleListPage;