import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  getDemandeCongeById,
  approveDemandeConge,
  rejectDemandeConge 
} from "../../../api/apiServices/adminServices/DemandeCongeServices";
import { formatDate } from "../../../utils/dateUtils";
import { Printer, Check, X } from "lucide-react";
import { toast } from "sonner";

const statutBadgeVariant = {
  EN_ATTENTE: "warning",
  APPROUVEE: "success",
  REJETEE: "destructive"
};

const statutLabels = {
  EN_ATTENTE: "En attente",
  APPROUVEE: "Approuvée",
  REJETEE: "Rejetée"
};

const typeCongeLabels = {
  ANNUEL: "Congé annuel",
  MALADIE: "Congé maladie",
  MATERNITE: "Congé maternité",
  PATERNITE: "Congé paternité",
  SANS_SOLDE: "Congé sans solde"
};

const DemandeCongeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [demande, setDemande] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState(false);

  const fetchDemandeDetails = async () => {
    try {
      const data = await getDemandeCongeById(id);
      setDemande(data);
    } catch (err) {
      setError("Erreur lors du chargement de la demande");
      console.error(err);
      toast.error("Erreur lors du chargement de la demande");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDemandeDetails();
  }, [id]);

  const handleValider = async () => {
    setProcessing(true);
    try {
      await approveDemandeConge(id);
      toast.success("Demande approuvée avec succès", {
        description: `La demande de congé #${id} a été validée`,
        duration: 5000,
      });
      // Recharger les données après validation
      await fetchDemandeDetails();
    } catch (error) {
      toast.error("Erreur lors de la validation", {
        description: error.message,
        duration: 5000,
      });
    } finally {
      setProcessing(false);
    }
  };

  const handleRejeter = async () => {
    setProcessing(true);
    try {
      await rejectDemandeConge(id);
      toast.success("Demande rejetée avec succès", {
        description: `La demande de congé #${id} a été rejetée`,
        duration: 5000,
      });
      // Recharger les données après rejet
      await fetchDemandeDetails();
    } catch (error) {
      toast.error("Erreur lors du rejet", {
        description: error.message,
        duration: 5000,
      });
    } finally {
      setProcessing(false);
    }
  };

  const handleImprimer = () => {
    toast.info("Impression en cours...");
    setTimeout(() => {
      window.print();
    }, 500);
  };

  if (loading) return <div className="p-4 text-center">Chargement en cours...</div>;
  if (error) return <div className="p-4 text-center text-destructive">{error}</div>;
  if (!demande) return <div className="p-4 text-center">Demande non trouvée</div>;

  return (
    <div className="container mx-auto py-6 px-4">
      <Card>
        <CardHeader className="border-b">
          <div className="flex justify-between items-center">
            <CardTitle>Détails de la demande de congé #{id}</CardTitle>
            <Badge variant={statutBadgeVariant[demande.statut]}>
              {statutLabels[demande.statut]}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8 py-6">
          {/* Section Informations Employé */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Informations de l'employé</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Nom complet</p>
                <p className="font-medium">{demande.employee.prenom} {demande.employee.nom}</p>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground">CIN</p>
                <p className="font-medium">{demande.employee.cin}</p>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground">Service</p>
                <p className="font-medium">{demande.employee.service}</p>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground">Poste</p>
                <p className="font-medium">{demande.employee.poste}</p>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{demande.employee.email}</p>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground">Téléphone</p>
                <p className="font-medium">{demande.employee.telephone}</p>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground">Date d'embauche</p>
                <p className="font-medium">{formatDate(demande.employee.dateEmbauche)}</p>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground">Jours congés pris</p>
                <p className="font-medium">{demande.employee.joursCongesPris}</p>
              </div>
            </div>
          </div>

          {/* Section Détails Congé */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Détails du congé</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Type de congé</p>
                <p className="font-medium">{typeCongeLabels[demande.typeConge]}</p>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground">Date de demande</p>
                <p className="font-medium">{formatDate(demande.dateDemande)}</p>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground">Date début</p>
                <p className="font-medium">{formatDate(demande.dateDebut)}</p>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground">Date fin</p>
                <p className="font-medium">{formatDate(demande.dateFin)}</p>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground">Durée</p>
                <p className="font-medium">{demande.nombreJours} jours</p>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground">Jour de repos</p>
                <p className="font-medium">{demande.employee.jourRepos}</p>
              </div>
            </div>
            
            <div className="mt-4">
              <p className="text-sm text-muted-foreground">Motif</p>
              <p className="font-medium whitespace-pre-line">{demande.motif}</p>
            </div>
            
            {demande.commentaire && (
              <div className="mt-4">
                <p className="text-sm text-muted-foreground">Commentaire</p>
                <p className="font-medium whitespace-pre-line">{demande.commentaire}</p>
              </div>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex justify-between border-t pt-4">
          <Button variant="outline" onClick={() => navigate(-1)}>
            Retour
          </Button>
          
          <div className="space-x-2">
            {demande.statut === "EN_ATTENTE" ? (
              <>
                <Button 
                  variant="success" 
                  onClick={handleValider}
                  disabled={processing}
                >
                  <Check className="mr-2 h-4 w-4" />
                  {processing ? "Traitement..." : "Valider"}
                </Button>
                <Button 
                  variant="destructive" 
                  onClick={handleRejeter}
                  disabled={processing}
                >
                  <X className="mr-2 h-4 w-4" />
                  {processing ? "Traitement..." : "Rejeter"}
                </Button>
              </>
            ) : (
              <Button onClick={handleImprimer}>
                <Printer className="mr-2 h-4 w-4" />
                Imprimer
              </Button>
            )}
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};

export default DemandeCongeDetails;