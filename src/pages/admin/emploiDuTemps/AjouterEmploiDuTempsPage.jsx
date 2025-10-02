import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { CalendarIcon, PlusCircle } from 'lucide-react'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
// import { useToast } from '@/components/ui/use-toast'

import { ajouterEmploiDuTemps } from '../../../api/apiServices/adminServices/EmploiDuTempsServices'

export default function AjouterEmploiDuTemps() {
    // const { toast } = useToast()
    const [formData, setFormData] = useState({
        nom: '',
        dateDebut: undefined,
        dateFin: undefined
    })
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)

        try {
            if (!formData.dateDebut || !formData.dateFin) {
                throw new Error('Les dates sont requises')
            }

            // Simuler l'appel API
            console.log('Données à envoyer:', {
                nom: formData.nom,
                dateDebut: formData.dateDebut.toISOString().split('T')[0],
                dateFin: formData.dateFin.toISOString().split('T')[0]
            })


            const response = await ajouterEmploiDuTemps({
                nom: formData.nom,
                dateDebut: formData.dateDebut.toISOString().split('T')[0],
                dateFin: formData.dateFin.toISOString().split('T')[0]
            })
            console.log('Réponse de l\'API:', response);

           

            // toast({
            //     title: 'Succès',
            //     description: 'Emploi du temps ajouté avec succès',
            //     variant: 'default'
            // })

            // Reset form
            setFormData({
                nom: '',
                dateDebut: undefined,
                dateFin: undefined
            })
        } catch (error) {
            // toast({
            //     title: 'Erreur',
            //     description: error.message || 'Une erreur est survenue',
            //     variant: 'destructive'
            // })
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="container mx-auto py-8">
            <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <PlusCircle className="h-6 w-6" />
                        Ajouter un nouvel emploi du temps
                    </CardTitle>
                </CardHeader>

                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="nom">Nom de l'emploi du temps</Label>
                            <Input
                                id="nom"
                                placeholder="Ex: Emploi du temps 2024-2025"
                                value={formData.nom}
                                onChange={(e) => setFormData({...formData, nom: e.target.value})}
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Date de début</Label>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant="outline"
                                            className="w-full justify-start text-left font-normal"
                                        >
                                            <CalendarIcon className="mr-2 h-4 w-4" />
                                            {formData.dateDebut ? format(formData.dateDebut, 'PPP', { locale: fr }) : 'Sélectionner une date'}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0">
                                        <Calendar
                                            mode="single"
                                            selected={formData.dateDebut}
                                            onSelect={(date) => setFormData({...formData, dateDebut: date})}
                                            initialFocus
                                            locale={fr}
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>

                            <div className="space-y-2">
                                <Label>Date de fin</Label>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant="outline"
                                            className="w-full justify-start text-left font-normal"
                                        >
                                            <CalendarIcon className="mr-2 h-4 w-4" />
                                            {formData.dateFin ? format(formData.dateFin, 'PPP', { locale: fr }) : 'Sélectionner une date'}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0">
                                        <Calendar
                                            mode="single"
                                            selected={formData.dateFin}
                                            onSelect={(date) => setFormData({...formData, dateFin: date})}
                                            initialFocus
                                            locale={fr}
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>
                        </div>
                    </CardContent>

                    <CardFooter className="flex justify-end gap-2">
                        <Button type="button" variant="outline">
                            Annuler
                        </Button>
                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? 'Enregistrement...' : 'Enregistrer'}
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    )
}