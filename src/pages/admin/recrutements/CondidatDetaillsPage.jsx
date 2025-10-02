
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose
} from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

import { CalendarIcon, ChevronDown, Download, Edit } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { toast } from 'sonner';
import CandidatService from '../../../api/apiServices/adminServices/CandidatServices';

const statusOptions = {
  NOUVEAU: "Nouveau",
  EN_REVUE: "En revue",
  ENTRETIEN: "Entretien",
  ACCEPTE: "Accepté",
  REFUSE: "Refusé"
};

// Générer les heures de 8h à 18h
const hours = Array.from({ length: 11 }, (_, i) => i + 8);
const minutes = ['00', '15', '30', '45'];

const CandidatDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [candidat, setCandidat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [entretienDate, setEntretienDate] = useState(new Date());
  const [selectedHour, setSelectedHour] = useState('9');
  const [selectedMinute, setSelectedMinute] = useState('00');
  const [presenceConfirmee, setPresenceConfirmee] = useState(false);
  const [modifDateMode, setModifDateMode] = useState(false);
  const [openCalendar, setOpenCalendar] = useState(false);

  useEffect(() => {
    const fetchCandidat = async () => {
      try {
        const data = await CandidatService.getCandidatById(id);
        setCandidat(data);
        if (data.entretienTime) {
          const date = new Date(data.entretienTime);
          setEntretienDate(date);
          setSelectedHour(date.getHours().toString());
          setSelectedMinute(date.getMinutes().toString().padStart(2, '0'));
        }
      } catch (error) {
        toast.error(`Erreur: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchCandidat();
  }, [id]);

  const handleDownloadCV = () => {
    if (candidat?.cvContent) {
      const byteCharacters = atob(candidat.cvContent);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'application/pdf' });

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = candidat.cvFileName || 'cv_candidat.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  };

  const handleChangeStatut = async (newStatut) => {
    try {
      switch (newStatut) {
        case 'EN_REVUE':
          await CandidatService.examinerCandidat(id);
          break;
        case 'ACCEPTE':
          await CandidatService.validerCandidat(id);
          break;
        case 'REFUSE':
          await CandidatService.refuserCandidat(id);
          break;
        default:
          await CandidatService.updateCandidatStatut(id, newStatut);
      }

      setCandidat(prev => ({ ...prev, statut: newStatut }));
      toast.success(`Statut changé à ${statusOptions[newStatut]}`);
    } catch (error) {
      toast.error(`Erreur: ${error.message}`);
    }
  };

  const handlePlanifierEntretien = async () => {
    try {
      // Créer une nouvelle date avec l'heure sélectionnée
      const dateWithTime = new Date(entretienDate);
      dateWithTime.setHours(parseInt(selectedHour));
      dateWithTime.setMinutes(parseInt(selectedMinute));
      dateWithTime.setSeconds(0);

      const isoDate = dateWithTime.toISOString();

      if (modifDateMode) {
        await CandidatService.changerDateEntretien(id, isoDate);
        toast.success('Date d\'entretien modifiée avec succès');
        setModifDateMode(false);
      } else {
        await CandidatService.planifierEntretien(id, isoDate);
        toast.success('Entretien planifié avec succès');
      }

      setCandidat(prev => ({
        ...prev,
        statut: 'ENTRETIEN',
        entretienTime: isoDate
      }));
    } catch (error) {
      toast.error(`Erreur: ${error.message}`);
    }
  };




  const handleDeleteCandidat = async () => {
    try {
      await CandidatService.deleteCandidat(id);
      toast.success('Candidat supprimé avec succès');
      navigate('/espace-employe/admin/candidats');
    } catch (error) {
      toast.error(`Erreur: ${error.message}`);
    }
  };

  const handleEditCandidat = () => {
    if (!candidat) return;

    // Préparer les données à passer à la page de modification
    const candidatData = {
      id: candidat.id,
      nom: candidat.nom,
      prenom: candidat.prenom,
      email: candidat.email,
      telephone: candidat.telephone,
      cni: candidat.cni,
      service: candidat.service,
      poste: candidat.poste,
      cvFileName: candidat.cvFileName,
      cvContent: candidat.cvContent
    };

    // Naviguer vers la page de modification avec les données
    navigate(`/espace-employe/admin/candidats/modifier/${id}`, { state: { candidat: candidatData } });
  };

  const formatDateTime = (dateString) => {
    return format(new Date(dateString), 'PPPp', { locale: fr });
  };

  const formatDate = (dateString) => {
    return format(new Date(dateString), 'PPPp', { locale: fr });
  };

  if (loading) {
    return <div className="p-4 text-center">Chargement...</div>;
  }

  if (!candidat) {
    return <div className="p-4 text-center">Candidat non trouvé</div>;
  }

  const entretienPasse = candidat.entretienTime && new Date(candidat.entretienTime) < new Date();

  return (
    <div className="container mx-auto py-8 px-4 max-w-4xl">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>
              Détails du candidat: {candidat.prenom} {candidat.nom}
            </CardTitle>
            <Badge
              variant={
                candidat.statut === "ACCEPTE" ? "success" :
                  candidat.statut === "REFUSE" ? "destructive" :
                    candidat.statut === "ENTRETIEN" ? "warning" : "secondary"
              }
              className="text-sm"
            >
              {statusOptions[candidat.statut]}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={handleEditCandidat}
              className="flex items-center gap-1"
            >
              <Edit className="h-4 w-4" />
              Modifier
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Informations personnelles */}
            <div className="space-y-4">
              <h3 className="font-medium">Informations personnelles</h3>
              <div className="space-y-2">
                <Label>Nom complet</Label>
                <Input value={`${candidat.prenom} ${candidat.nom}`} readOnly />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input value={candidat.email} readOnly />
              </div>
              <div className="space-y-2">
                <Label>Téléphone</Label>
                <Input value={candidat.telephone} readOnly />
              </div>
              <div className="space-y-2">
                <Label>CNI</Label>
                <Input value={candidat.cni} readOnly />
              </div>
            </div>

            {/* Informations professionnelles */}
            <div className="space-y-4">
              <h3 className="font-medium">Informations professionnelles</h3>
              <div className="space-y-2">
                <Label>Service</Label>
                <Input value={candidat.service} readOnly />
              </div>
              <div className="space-y-2">
                <Label>Poste</Label>
                <Input value={candidat.poste} readOnly />
              </div>
              <div className="space-y-2">
                <Label>Date de candidature</Label>
                <Input
                  value={candidat.dateCandidature ? formatDate(candidat.dateCandidature) : 'N/A'}
                  readOnly
                />
              </div>
              {candidat.statut === 'ENTRETIEN' && (
                <div className="space-y-2">
                  <Label>Date d'entretien</Label>
                  <Input
                    value={candidat.entretienTime ? formatDate(candidat.entretienTime) : 'N/A'}
                    readOnly
                  />
                </div>
              )}
            </div>
          </div>

          {/* CV */}
          <div className="space-y-2">
            <Label>CV</Label>
            <div className="border rounded-md p-4 flex justify-between items-center">
              <div className="flex gap-4">
                <Button
                  variant="link"
                  onClick={handleDownloadCV}
                  className="text-blue-600 hover:underline p-0"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Télécharger
                </Button>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="link" className="text-blue-600 hover:underline p-0">
                      Afficher
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl h-[90vh]">
                    <DialogHeader>
                      <DialogTitle>{candidat.cvFileName || 'CV du candidat'}</DialogTitle>
                    </DialogHeader>
                    <div className="h-full overflow-hidden">
                      {candidat.cvContent ? (
                        <iframe
                          src={`data:application/pdf;base64,${candidat.cvContent}`}
                          title="CV PDF"
                          className="w-full h-full rounded-md border"
                        />
                      ) : (
                        <p>CV non disponible</p>
                      )}
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
              <span className="text-sm text-muted-foreground">
                {candidat.cvFileName || 'cv_candidat.pdf'}
              </span>
            </div>
          </div>


          {/* Actions selon le statut */}
          <div className="space-y-4 pt-4">
            <h3 className="font-medium">Actions</h3>
            {candidat.statut === 'NOUVEAU' && (
              <div className="flex gap-4">
                <Button onClick={() => handleChangeStatut('EN_REVUE')}>
                  Passer en revue
                </Button>
              </div>
            )}

            {candidat.statut === 'EN_REVUE' && (
              <div className="space-y-4">
                <div className="flex flex-col md:flex-row gap-4 items-start md:items-end">
                  <div className="space-y-2">
                    <Label>Date de l'entretien</Label>
                    <Popover open={openCalendar} onOpenChange={setOpenCalendar}>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-[280px] justify-start text-left font-normal"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {entretienDate ? format(entretienDate, 'PPP', { locale: fr }) : "Choisir une date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={entretienDate}
                          onSelect={(date) => {
                            setEntretienDate(date);
                            setOpenCalendar(false);
                          }}
                          initialFocus
                          locale={fr}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label>Heure de l'entretien</Label>
                    <div className="flex gap-2">
                      <Select value={selectedHour} onValueChange={setSelectedHour}>
                        <SelectTrigger className="w-[100px]">
                          <SelectValue placeholder="Heure" />
                        </SelectTrigger>
                        <SelectContent>
                          {hours.map(hour => (
                            <SelectItem key={hour} value={hour.toString()}>
                              {hour.toString().padStart(2, '0')}h
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      <Select value={selectedMinute} onValueChange={setSelectedMinute}>
                        <SelectTrigger className="w-[100px]">
                          <SelectValue placeholder="Minute" />
                        </SelectTrigger>
                        <SelectContent>
                          {minutes.map(minute => (
                            <SelectItem key={minute} value={minute}>
                              {minute}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Button onClick={handlePlanifierEntretien}>
                    Planifier l'entretien
                  </Button>
                </div>
              </div>
            )}

            {candidat.statut === 'ENTRETIEN' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="presence"
                    checked={presenceConfirmee}
                    onChange={() => setPresenceConfirmee(!presenceConfirmee)}
                  />
                  <label htmlFor="presence" className="text-sm">Le candidat s'est présenté à l'entretien</label>
                </div>

                <div className="flex flex-col md:flex-row gap-4 items-start md:items-end">
                  {!modifDateMode ? (
                    <>
                      <div className="space-y-2 w-full md:w-auto">
                        <Label>Date et heure de l'entretien</Label>
                        <Input 
                          value={candidat.entretienTime ? formatDateTime(candidat.entretienTime) : 'Non défini'} 
                          readOnly 
                          className="w-full md:w-[300px]"
                        />
                      </div>
                      <Button onClick={() => setModifDateMode(true)}>Modifier</Button>
                    </>
                  ) : (
                    <>
                      <div className="space-y-2">
                        <Label>Nouvelle date</Label>
                        <Popover open={openCalendar} onOpenChange={setOpenCalendar}>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className="w-[280px] justify-start text-left font-normal"
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {entretienDate ? format(entretienDate, 'PPP', { locale: fr }) : "Choisir une date"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                            <Calendar
                              mode="single"
                              selected={entretienDate}
                              onSelect={(date) => {
                                setEntretienDate(date);
                                setOpenCalendar(false);
                              }}
                              initialFocus
                              locale={fr}
                            />
                          </PopoverContent>
                        </Popover>
                      </div>

                      <div className="space-y-2">
                        <Label>Nouvelle heure</Label>
                        <div className="flex gap-2">
                          <Select value={selectedHour} onValueChange={setSelectedHour}>
                            <SelectTrigger className="w-[100px]">
                              <SelectValue placeholder="Heure" />
                            </SelectTrigger>
                            <SelectContent>
                              {hours.map(hour => (
                                <SelectItem key={hour} value={hour.toString()}>
                                  {hour.toString().padStart(2, '0')}h
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>

                          <Select value={selectedMinute} onValueChange={setSelectedMinute}>
                            <SelectTrigger className="w-[100px]">
                              <SelectValue placeholder="Minute" />
                            </SelectTrigger>
                            <SelectContent>
                              {minutes.map(minute => (
                                <SelectItem key={minute} value={minute}>
                                  {minute}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button onClick={handlePlanifierEntretien}>Enregistrer</Button>
                        <Button variant="ghost" onClick={() => setModifDateMode(false)}>Annuler</Button>
                      </div>
                    </>
                  )}
                </div>

                {new Date(candidat.entretienTime) < new Date() && presenceConfirmee && (
                  <div className="flex gap-4 pt-4">
                    <Button 
                      variant="success" 
                      onClick={() => handleChangeStatut('ACCEPTE')}
                    >
                      Accepter le candidat
                    </Button>
                    <Button 
                      variant="destructive" 
                      onClick={() => handleChangeStatut('REFUSE')}
                    >
                      Refuser le candidat
                    </Button>
                  </div>
                )}
              </div>
            )}

            <div className="flex justify-between pt-4">
              <Button 
                variant="destructive" 
                onClick={handleDeleteCandidat}
              >
                Supprimer ce candidat
              </Button>
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex justify-end">
          <Button variant="outline" onClick={() => navigate(-1)}>
            Retour à la liste
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default CandidatDetailsPage;

