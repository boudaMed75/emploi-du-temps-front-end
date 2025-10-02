import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Plus, Search, Filter, ChevronDown, Download } from "lucide-react";
import { getCandidatsByStatut } from "../../../api/apiServices/adminServices/CandidatServices";
import NotFound from "../../../componant/global/NotFound";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

const statusOptions = {
  NOUVEAU: "Nouveau",
  EN_REVUE: "En revue",
  ENTRETIEN: "Entretien",
  ACCEPTE: "Accepté",
  REFUSE: "Refusé"
};

const serviceOptions = {
  "Salle & Service": "Salle & Service",
  "Cuisine": "Cuisine",
  "Hygiène & Entretien": "Hygiène & Entretien",
  "Logistique": "Logistique",
  "Sécurité": "Sécurité",
  "Animations": "Animations",
  "RH": "RH"
};

const CondidatPage = () => {
  const [candidats, setCandidats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    statut: "NOUVEAU",
    service: "",
    search: ""
  });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCandidats = async () => {
      try {
        const data = await getCandidatsByStatut(filters.statut);
        setCandidats(data);
      } catch (error) {
        console.error("Erreur lors de la récupération des candidats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCandidats();
  }, [filters.statut]);

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
    if (filterName === "statut") setLoading(true);
  };

  const filteredCandidats = candidats.filter(candidat => {
    const matchesSearch = 
      candidat.nom.toLowerCase().includes(filters.search.toLowerCase()) ||
      candidat.prenom.toLowerCase().includes(filters.search.toLowerCase()) ||
      candidat.email.toLowerCase().includes(filters.search.toLowerCase());
    
    const matchesService = !filters.service || candidat.service === filters.service;
    
    return matchesSearch && matchesService;
  });

  const formatDate = (date) => {
    return format(new Date(date), "dd MMM yyyy HH:mm", { locale: fr });
  };

  return (
    <Card className="p-1 sm:p-5">
      <CardHeader>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <CardTitle>Gestion des candidats</CardTitle>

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
                          id={`statut-${key}`}
                          checked={filters.statut === key}
                          onCheckedChange={() => handleFilterChange("statut", key)}
                        />
                        <Label htmlFor={`statut-${key}`} className="text-sm font-medium">
                          {label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h6 className="mb-3 text-sm font-medium">Service</h6>
                  <div className="space-y-2">
                    {Object.entries(serviceOptions).map(([key, label]) => (
                      <div key={key} className="flex items-center space-x-2">
                        <Checkbox 
                          id={`service-${key}`}
                          checked={filters.service === key}
                          onCheckedChange={() => 
                            handleFilterChange("service", filters.service === key ? "" : key)
                          }
                        />
                        <Label htmlFor={`service-${key}`} className="text-sm font-medium">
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

            <Button onClick={() => navigate("/espace-employe/admin/candidats/add")}>
              <Plus className="mr-2 h-4 w-4" />
              Nouveau candidat
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nom & Prénom</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Téléphone</TableHead>
              <TableHead>Service</TableHead>
              <TableHead>Poste</TableHead>
              <TableHead>Statut</TableHead>
              <TableHead>Date candidature</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-4">
                  Chargement en cours...
                </TableCell>
              </TableRow>
            ) : filteredCandidats.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-4">
                  <NotFound message="Aucun candidat trouvé" />
                </TableCell>
              </TableRow>
            ) : (
              filteredCandidats.map((candidat) => (
                <TableRow key={candidat.id}>
                  <TableCell className="font-medium">
                    {candidat.prenom} {candidat.nom}
                  </TableCell>
                  <TableCell>{candidat.email}</TableCell>
                  <TableCell>{candidat.telephone}</TableCell>
                  <TableCell>{candidat.service}</TableCell>
                  <TableCell>{candidat.poste}</TableCell>
                  <TableCell>
                    <Badge 
                      variant={
                        candidat.statut === "ACCEPTE" ? "success" :
                        candidat.statut === "REFUSE" ? "destructive" : 
                        candidat.statut === "ENTRETIEN" ? "warning" : "secondary"
                      }
                    >
                      {statusOptions[candidat.statut]}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {candidat.dateCandidature ? formatDate(candidat.dateCandidature) : "N/A"}
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => navigate(`/espace-employe/admin/candidats/${candidat.id}`)}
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
          {filteredCandidats.length > 0 ? (
            <>
              Affichage <span className="font-medium">1-{filteredCandidats.length}</span> sur {" "}
              <span className="font-medium">{candidats.length}</span> candidats
            </>
          ) : (
            "Aucun candidat à afficher"
          )}
        </div>
      </CardFooter>
    </Card>
  );
};

export default CondidatPage;



