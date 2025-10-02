import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Plus, Search, Filter, ChevronDown } from "lucide-react";
import { getAllDemandeConge } from "../../../api/apiServices/adminServices/DemandeCongeServices";
import NotFound from "../../../componant/global/NotFound";
import { Badge } from "@/components/ui/badge";

const statusOptions = {
  EN_ATTENTE: "En attente",
  APPROUVEE: "Approuvée",
  REJETEE: "Rejetée"
};

const typeCongeOptions = {
  ANNUEL: "Congé annuel",
  MALADIE: "Congé maladie",
  MATERNITE: "Congé maternité",
  PATERNITE: "Congé paternité",
  SANS_SOLDE: "Congé sans solde"
};

const DemandeCongePage = () => {
  const [demandes, setDemandes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: "EN_ATTENTE",
    type: "",
    search: ""
  });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDemandes = async () => {
      try {
        const data = await getAllDemandeConge(filters.status);
        setDemandes(data);
      } catch (error) {
        console.error("Erreur lors de la récupération des demandes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDemandes();
  }, [filters.status]);

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
    if (filterName === "status") setLoading(true);
  };

  const filteredDemandes = demandes.filter(demande => {
    const matchesSearch = 
      demande.employeNom.toLowerCase().includes(filters.search.toLowerCase()) ||
      demande.employeprenom.toLowerCase().includes(filters.search.toLowerCase());
    
    const matchesType = !filters.type || demande.type === filters.type;
    
    return matchesSearch && matchesType;
  });

  return (
    <Card className="p-1 sm:p-5">
      <CardHeader>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <CardTitle>Gestion des demandes de congé</CardTitle>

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
                  <h6 className="mb-3 text-sm font-medium">Statut</h6>
                  <div className="space-y-2">
                    {Object.entries(statusOptions).map(([key, label]) => (
                      <div key={key} className="flex items-center space-x-2">
                        <Checkbox 
                          id={`status-${key}`}
                          checked={filters.status === key}
                          onCheckedChange={() => handleFilterChange("status", key)}
                        />
                        <Label htmlFor={`status-${key}`} className="text-sm font-medium">
                          {label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h6 className="mb-3 text-sm font-medium">Type de congé</h6>
                  <div className="space-y-2">
                    {Object.entries(typeCongeOptions).map(([key, label]) => (
                      <div key={key} className="flex items-center space-x-2">
                        <Checkbox 
                          id={`type-${key}`}
                          checked={filters.type === key}
                          onCheckedChange={() => 
                            handleFilterChange("type", filters.type === key ? "" : key)
                          }
                        />
                        <Label htmlFor={`type-${key}`} className="text-sm font-medium">
                          {label}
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
                <DropdownMenuItem>Exporter en Excel</DropdownMenuItem>
                <DropdownMenuItem>Exporter en PDF</DropdownMenuItem>
                <DropdownMenuItem className="text-destructive">
                  Supprimer sélection
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Employé</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Période</TableHead>
              <TableHead>Durée</TableHead>
              <TableHead>Statut</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-4">
                  Chargement en cours...
                </TableCell>
              </TableRow>
            ) : filteredDemandes.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-4">
                  <NotFound message="Aucune demande trouvée" />
                </TableCell>
              </TableRow>
            ) : (
              filteredDemandes.map((demande) => (
                <TableRow key={demande.id}>
                  <TableCell className="font-medium">
                    {demande.employePrenom} {demande.employeNom}
                  </TableCell>
                  
                  <TableCell>{typeCongeOptions[demande.typeConge]}</TableCell>
                  <TableCell>
                    {new Date(demande.dateDebut).toLocaleDateString()} - {" "}
                    {new Date(demande.dateFin).toLocaleDateString()}
                  </TableCell>
                  <TableCell>{demande.duree} jours</TableCell>
                  <TableCell>
                    <Badge 
                      variant={
                        demande.statut === "APPROUVEE" ? "success" :
                        demande.statut === "REJETEE" ? "destructive" : "warning"
                      }
                    >
                      {statusOptions[demande.statut]}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => navigate(`/espace-employe/admin/demande-conge/${demande.id}`)}
                    >
                      Détails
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
          {filteredDemandes.length > 0 ? (
            <>
              Affichage <span className="font-medium">1-{filteredDemandes.length}</span> sur {" "}
              <span className="font-medium">{demandes.length}</span> demandes
            </>
          ) : (
            "Aucune demande à afficher"
          )}
        </div>
        {/* Pagination pourrait être ajoutée ici */}
      </CardFooter>
    </Card>
  );
};

export default DemandeCongePage;