import React, { useState, useEffect } from "react";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getMesConge } from "../../../api/apiServices/userServices/CongeServices";
import NotFound from "../../../componant/global/NotFound";

const typeCongeOptions = {
  ANNUEL: "Congé annuel",
  MALADIE: "Congé maladie",
  MATERNITE: "Congé maternité",
  PATERNITE: "Congé paternité",
  SANS_SOLDE: "Congé sans solde"
};

const MesCongePage = () => {
  const [conges, setConges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMesConges = async () => {
      try {
        const data = await getMesConge();
        setConges(data);
      } catch (err) {
        console.error("Erreur lors de la récupération des congés:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMesConges();
  }, []);

  const getStatusBadge = (dateDebut, dateFin) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const debut = new Date(dateDebut);
    const fin = new Date(dateFin);

    if (fin < today) {
      return <Badge variant="outline">Terminé</Badge>;
    } else if (debut > today) {
      return <Badge variant="secondary">À venir</Badge>;
    } else {
      return <Badge variant="default">En cours</Badge>;
    }
  };

  return (
    <Card className="p-4">
      <CardHeader>
        <CardTitle>Mes congés</CardTitle>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Type</TableHead>
              <TableHead>Service</TableHead>
              <TableHead>Poste</TableHead>
              <TableHead>Période</TableHead>
              <TableHead>Durée</TableHead>
              <TableHead>Statut</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-4">
                  Chargement en cours...
                </TableCell>
              </TableRow>
            ) : error ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-4">
                  <NotFound message={`Erreur: ${error}`} />
                </TableCell>
              </TableRow>
            ) : conges.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-4">
                  <NotFound message="Aucun congé trouvé" />
                </TableCell>
              </TableRow>
            ) : (
              conges.map((conge) => (
                <TableRow key={conge.id}>
                  <TableCell>
                    {typeCongeOptions[conge.typeConge] || conge.typeConge}
                  </TableCell>
                  <TableCell>{conge.service}</TableCell>
                  <TableCell>{conge.poste}</TableCell>
                  <TableCell>
                    {new Date(conge.dateDebut).toLocaleDateString()} - {" "}
                    {new Date(conge.dateFin).toLocaleDateString()}
                  </TableCell>
                  <TableCell>{conge.nombreJours} jours</TableCell>
                  <TableCell>
                    {getStatusBadge(conge.dateDebut, conge.dateFin)}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default MesCongePage;