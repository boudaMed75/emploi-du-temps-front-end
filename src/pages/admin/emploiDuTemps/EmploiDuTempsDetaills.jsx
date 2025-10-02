import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getEmploiDuTempsById } from '../../../api/apiServices/adminServices/EmploiDuTempsServices'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Skeleton } from '@/components/ui/skeleton'
import { CalendarDays, Edit, Download, ArrowLeft } from 'lucide-react'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import { useNavigate } from 'react-router-dom'
import { InitializeShiftsModal } from './InitializeShiftsModal'
import { effectuerAllShift } from '../../../api/apiServices/adminServices/EmploiDuTempsServices'
import { affecterShiftsPersonnalises } from '../../../api/apiServices/adminServices/EmploiDuTempsServices'

export default function EmploiDuTempsDetails() {
  const { id } = useParams()

  console.log(id);
  const navigate = useNavigate()
  const [emploiDuTemps, setEmploiDuTemps] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchEmploiDuTemps = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await getEmploiDuTempsById(id)
      console.log(response);
      setEmploiDuTemps(response)
    } catch (err) {
      console.error("Error fetching emploi du temps:", err)
      setError("Erreur lors du chargement de l'emploi du temps")
      setEmploiDuTemps(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (id) {
      fetchEmploiDuTemps()
    }
  }, [id])

  const formatDate = (dateString) => {
    return format(new Date(dateString), 'dd MMMM yyyy', { locale: fr })
  }

  const handleAutoAssignShifts = async () => {

    try {
      await effectuerAllShift(id)
      console.log("Affectation automatique des shifts réussie")
      // Redirection ou mise à jour de l'état après l'affectation
    } catch (error) {
      console.error("Erreur lors de l'affectation automatique des shifts:", error)
    }
    
  }

  const handleCustomAssignShifts = () => {
    // Logique pour l'affectation personnalisée
    console.log("Redirection vers la page d'affectation personnalisée")
    // navigate('/custom-assign-shifts')
  }

  const handleBack = () => {
    navigate(-1) // Retour à la page précédente
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-[200px]" />
        <Skeleton className="h-[300px] w-full" />
      </div>
    )
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTitle>Erreur</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
        <Button variant="outline" onClick={handleBack} className="mt-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour
        </Button>
      </Alert>
    )
  }

  if (!emploiDuTemps) {
    return (
      <div className="space-y-4">
        <Alert>
          <AlertTitle>Aucun emploi du temps trouvé</AlertTitle>
          <AlertDescription>
            L'emploi du temps demandé n'existe pas ou a été supprimé.
          </AlertDescription>
        </Alert>
        <Button onClick={handleBack}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <Button variant="outline" onClick={handleBack}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour
        </Button>
        <div className="flex gap-2">

        {emploiDuTemps.tousLesJoursSansShifts && (
        <InitializeShiftsModal 
          onAutoAssign={handleAutoAssignShifts}
          onCustomAssign={handleCustomAssignShifts}
        />
      )}
          <Button variant="outline">
            <Edit className="mr-2 h-4 w-4" />
            Modifier
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Exporter
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarDays className="h-6 w-6" />
            {emploiDuTemps.nom}
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Date de début</p>
              <p className="font-medium">{formatDate(emploiDuTemps.dateDebut)}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Date de fin</p>
              <p className="font-medium">{formatDate(emploiDuTemps.dateFin)}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">ID</p>
              <p className="font-medium">{emploiDuTemps.id}</p>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="font-semibold mb-4">Jours de travail</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {emploiDuTemps.jours.map((jour, index) => (
  <Card key={index} onClick={() => navigate('/espace-employe/admin/emploi-du-temps/jours/'+jour.id)} className="hover:bg-accent/50 transition-colors">
    <CardHeader className="pb-2">
      <CardTitle className="text-lg capitalize">
        {jour.jourDeLaSemaine?.toLowerCase()}
      </CardTitle>
    </CardHeader>
    <CardContent>
      {jour.heures ? (
        <div className="space-y-2 mb-4">
          <div>
            <p className="text-sm text-muted-foreground">Heure d'ouverture</p>
            <p>{jour.heures.debut}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Heure de fermeture</p>
            <p>{jour.heures.fin}</p>
          </div>
        </div>
      ) : (
        <p className="text-muted-foreground mb-4">Non travaillé</p>
      )}

      {jour.shifts?.length > 0 ? (
        <div className="space-y-3">
          {jour.shifts.map((js, i) => {
            // Vérification de l'existence de js et js.shift
            if (!js || !js.shift) return null;
            
            const colors = [
              'bg-blue-100 border-blue-200',
              'bg-green-100 border-green-200', 
              'bg-yellow-100 border-yellow-200',
              'bg-purple-100 border-purple-200',
              'bg-pink-100 border-pink-200',
              'bg-indigo-100 border-indigo-200',
            ];
            
            const colorClass = colors[i % colors.length];
            
            return (
              <div key={i} className={`border p-2 rounded ${colorClass}`}>
                <p className="font-medium">{js.shift.nom || "Shift sans nom"}</p>
                <p className="text-sm text-muted-foreground">
                  {js.shift.heureDebut} - {js.shift.heureFin} 
                  {js.shift.type && ` (${js.shift.type})`}
                </p>
                {js.shift.description && (
                  <p className="text-sm">{js.shift.description}</p>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-muted-foreground">Aucun shift affecté</p>
      )}
    </CardContent>
  </Card>
))}
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between border-t pt-4">
          <p className="text-sm text-muted-foreground">
            Créé le {formatDate(emploiDuTemps.createdAt || new Date())}
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              Modifier
            </Button>
            <Button size="sm">Exporter</Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}