import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, ChevronDown, Calendar } from "lucide-react";
import { 
  getCongesActuels, 
  getCongesParMois, 
  getCongesFuturs, 
  getCongesPasses 
} from "../../../api/apiServices/adminServices/CongueServices";
import NotFound from "../../../componant/global/NotFound";

const typeCongeOptions = {
  ANNUEL: "Congé annuel",
  MALADIE: "Congé maladie",
  MATERNITE: "Congé maternité",
  PATERNITE: "Congé paternité",
  SANS_SOLDE: "Congé sans solde"
};

const months = [
  { value: "all", label: "Tous les mois" },
  { value: "01", label: "Janvier" },
  { value: "02", label: "Février" },
  { value: "03", label: "Mars" },
  { value: "04", label: "Avril" },
  { value: "05", label: "Mai" },
  { value: "06", label: "Juin" },
  { value: "07", label: "Juillet" },
  { value: "08", label: "Août" },
  { value: "09", label: "Septembre" },
  { value: "10", label: "Octobre" },
  { value: "11", label: "Novembre" },
  { value: "12", label: "Décembre" }
];

const CongePage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("current");
  const [loading, setLoading] = useState({
    current: true,
    past: true,
    future: true
  });
  const [conges, setConges] = useState({
    current: [],
    past: [],
    future: []
  });
  const [filters, setFilters] = useState({
    search: "",
    month: "all",
    year: new Date().getFullYear()
  });

  useEffect(() => {
    const fetchConges = async () => {
      try {
        setLoading(prev => ({ ...prev, current: true }));
        const current = await getCongesActuels();

        console.log(current);
        setConges(prev => ({ ...prev, current }));
        
        setLoading(prev => ({ ...prev, past: true }));
        const past = await getCongesPasses();
        setConges(prev => ({ ...prev, past }));
        
        setLoading(prev => ({ ...prev, future: true }));
        const future = await getCongesFuturs();
        setConges(prev => ({ ...prev, future }));
      } catch (error) {
        console.error("Erreur lors de la récupération des congés:", error);
      } finally {
        setLoading({ current: false, past: false, future: false });
      }
    };

    fetchConges();
  }, []);

  useEffect(() => {
    if (filters.month !== "all") {
      const fetchCongesByMonth = async () => {
        try {
          setLoading(prev => ({ ...prev, [activeTab]: true }));
          const monthYear = `${filters.year}-${filters.month}`;
          const data = await getCongesParMois(monthYear);
          
          setConges(prev => ({
            ...prev,
            [activeTab]: data.filter(conge => {
              if (activeTab === "current") {
                const today = new Date();
                const start = new Date(conge.dateDebut);
                const end = new Date(conge.dateFin);
                return start <= today && end >= today;
              } else if (activeTab === "past") {
                const today = new Date();
                const end = new Date(conge.dateFin);
                return end < today;
              } else {
                const today = new Date();
                const start = new Date(conge.dateDebut);
                return start > today;
              }
            })
          }));
        } catch (error) {
          console.error("Erreur lors de la récupération des congés par mois:", error);
        } finally {
          setLoading(prev => ({ ...prev, [activeTab]: false }));
        }
      };

      fetchCongesByMonth();
    }
  }, [filters.month, filters.year, activeTab]);

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };

  const filteredConges = (tab) => {
    return conges[tab].filter(conge => {
      const matchesSearch = 
        conge.employeNom.toLowerCase().includes(filters.search.toLowerCase()) ||
        conge.employePrenom.toLowerCase().includes(filters.search.toLowerCase());
      
      return matchesSearch;
    });
  };

  const getStatusBadge = (startDate, endDate) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (start > today) {
      return <Badge variant="secondary">À venir</Badge>;
    } else if (end < today) {
      return <Badge variant="outline">Terminé</Badge>;
    } else {
      const daysLeft = Math.floor((end - today) / (1000 * 60 * 60 * 24)) + 1;
      return <Badge variant="default">En cours ({daysLeft} jour{daysLeft > 1 ? 's' : ''} restant{daysLeft > 1 ? 's' : ''})</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Carte pour les congés actuels */}
        <Card 
          className={`cursor-pointer transition-all ${activeTab === "current" ? "border-primary shadow-md" : ""}`}
          onClick={() => setActiveTab("current")}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Congés en cours
            </CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{conges.current.length}</div>
            <p className="text-xs text-muted-foreground">
              {conges.current.filter(c => {
                const end = new Date(c.dateFin);
                const today = new Date();
                return end >= today;
              }).length} en cours aujourd'hui
            </p>
          </CardContent>
        </Card>

        {/* Carte pour les congés passés */}
        <Card 
          className={`cursor-pointer transition-all ${activeTab === "past" ? "border-primary shadow-md" : ""}`}
          onClick={() => setActiveTab("past")}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Congés passés
            </CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{conges.past.length}</div>
            <p className="text-xs text-muted-foreground">
              {new Date().getFullYear()} - {new Date().getFullYear() - 1}
            </p>
          </CardContent>
        </Card>

        {/* Carte pour les congés futurs */}
        <Card 
          className={`cursor-pointer transition-all ${activeTab === "future" ? "border-primary shadow-md" : ""}`}
          onClick={() => setActiveTab("future")}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Congés à venir
            </CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{conges.future.length}</div>
            <p className="text-xs text-muted-foreground">
              Prochains 3 mois: {
                conges.future.filter(c => {
                  const start = new Date(c.dateDebut);
                  const in3Months = new Date();
                  in3Months.setMonth(in3Months.getMonth() + 3);
                  return start <= in3Months;
                }).length
              }
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="p-1 sm:p-5">
        <CardHeader>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <CardTitle>
              {activeTab === "current" && "Congés en cours"}
              {activeTab === "past" && "Congés passés"}
              {activeTab === "future" && "Congés à venir"}
            </CardTitle>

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
                    {filters.month === "all" ? "Tous les mois" : months.find(m => m.value === filters.month)?.label}
                    <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56">
                  {months.map((month) => (
                    <DropdownMenuItem 
                      key={month.value}
                      onSelect={() => handleFilterChange("month", month.value)}
                    >
                      {month.label}
                    </DropdownMenuItem>
                  ))}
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
                <TableHead>Service/Poste</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Période</TableHead>
                <TableHead>Durée</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading[activeTab] ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-4">
                    Chargement en cours...
                  </TableCell>
                </TableRow>
              ) : filteredConges(activeTab).length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-4">
                    <NotFound message="Aucun congé trouvé" />
                  </TableCell>
                </TableRow>
              ) : (
                filteredConges(activeTab).map((conge) => (
                  <TableRow key={conge.id}>
                    <TableCell className="font-medium">
                      {conge.employePrenom} {conge.employeNom}
                    </TableCell>
                    <TableCell>
                      {conge.service} / {conge.poste}
                    </TableCell>
                    <TableCell>{typeCongeOptions[conge.typeConge]}</TableCell>
                    <TableCell>
                      {new Date(conge.dateDebut).toLocaleDateString()} - {" "}
                      {new Date(conge.dateFin).toLocaleDateString()}
                    </TableCell>
                    <TableCell>{conge.nombreJours} jours</TableCell>
                    <TableCell>
                      {getStatusBadge(conge.dateDebut, conge.dateFin)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => navigate(`/conges/${conge.id}`)}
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
            {filteredConges(activeTab).length > 0 ? (
              <>
                Affichage <span className="font-medium">1-{filteredConges(activeTab).length}</span> sur {" "}
                <span className="font-medium">{conges[activeTab].length}</span> congés
              </>
            ) : (
              "Aucun congé à afficher"
            )}
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};

export default CongePage;