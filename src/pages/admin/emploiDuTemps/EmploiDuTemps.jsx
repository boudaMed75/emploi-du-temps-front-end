import React, { useEffect, useState } from 'react'
import { getEmploiDuTempsActif } from '../../../api/apiServices/adminServices/EmploiDuTempsServices'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Skeleton } from '@/components/ui/skeleton'
import { PlusCircle, CalendarDays } from 'lucide-react'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import { useNavigate } from 'react-router-dom'

export default function EmploiDuTemps() {
    const [emploiDuTemps, setEmploiDuTemps] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const navigate = useNavigate();

    const fetchEmploiDuTemps = async () => {
        try {
            setLoading(true)
            setError(null)
            const response = await getEmploiDuTempsActif()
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
        fetchEmploiDuTemps()
    }, [])

    const handleAddEmploiDuTemps = () => {
        // Logique pour ajouter un nouvel emploi du temps
        console.log("Ajouter un nouvel emploi du temps")
    }

    const formatDate = (dateString) => {
        return format(new Date(dateString), 'dd MMMM yyyy', { locale: fr })
    }

    if (loading) {
        return (
            <div className="space-y-4">
                <Skeleton className="h-8 w-[200px]" />
                <Skeleton className="h-[300px] w-full" />
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {emploiDuTemps ? (
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <CalendarDays className="h-6 w-6" />
                            {emploiDuTemps.nom}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">Date de début</p>
                                <p className="font-medium">{formatDate(emploiDuTemps.dateDebut)}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">Date de fin</p>
                                <p className="font-medium">{formatDate(emploiDuTemps.dateFin)}</p>
                            </div>
                        </div>

                        <div className="mt-4">
                            <h3 className="font-semibold mb-2">Jours de travail</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                                {emploiDuTemps.jours.map((jour, index) => (
                                    <div key={index} className="border rounded-md p-3">
                                        <p className="font-medium">{jour.nom}</p>
                                        {jour.heures && (
                                            <p className="text-sm text-muted">
                                                {jour.heures.debut} - {jour.heures.fin}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="flex justify-end">
                        <Button onClick = {() => navigate('/espace-employe/admin/emploi-du-temps/' + emploiDuTemps.id)} variant="outline" className="mr-2">
                            Modifier
                        </Button>
                        <Button>Exporter</Button>
                    </CardFooter>
                </Card>
            ) : (
                <div className="space-y-4">
                    <Alert variant="destructive">
                        <AlertTitle>Aucun emploi du temps trouvé</AlertTitle>
                        <AlertDescription>
                            Aucun emploi du temps actif n'a été trouvé dans le système.
                        </AlertDescription>
                    </Alert>

                    <Button onClick={handleAddEmploiDuTemps}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Ajouter un emploi du temps
                    </Button>
                </div>
            )}
        </div>
    )
}