"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { format, isBefore } from 'date-fns';
import { fr } from 'date-fns/locale';
import { z } from 'zod';

import { creerDemandeConge } from '../../../api/apiServices/userServices/CongeServices';

// UI Components
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar as CalendarIcon } from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

import { toast } from "sonner";

// Validation schema
const formSchema = z.object({
  typeConge: z.enum(['ANNUEL', 'MALADIE', 'MATERNITE', 'PATERNITE', 'SANS_SOLDE', 'FORMATION'], {
    required_error: "Veuillez sélectionner un type de congé",
  }),
  dateDebut: z.date({
    required_error: "La date de début est requise",
  }).min(new Date(), "La date de début ne peut pas être dans le passé"),
  dateFin: z.date({
    required_error: "La date de fin est requise",
  }),
  motif: z.string().min(10, {
    message: "Le motif doit contenir au moins 10 caractères",
  }),
  commentaire: z.string().optional(),
}).refine(data => isBefore(data.dateDebut, data.dateFin), {
  message: "La date de fin doit être après la date de début",
  path: ["dateFin"],
});

const DemandeCongePage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      typeConge: undefined,
      motif: "",
      commentaire: "",
    },
  });

  const calculateDays = (start, end) => {
    if (!start || !end) return 0;
    const diffTime = Math.abs(end.getTime() - start.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  };

  const onSubmit = async (values) => {
    setIsSubmitting(true);
    
    try {
      const demandeData = {
        dateDebut: values.dateDebut.toISOString().split('T')[0],
        dateFin: values.dateFin.toISOString().split('T')[0],
        typeConge: values.typeConge,
        motif: values.motif,
        commentaire: values.commentaire,
      };

      await creerDemandeConge(demandeData);
      form.reset();
      
      toast.success("Demande envoyée", {
        description: "Votre demande de congé a été soumise avec succès.",
      });
      
    } catch (error) {
      console.error("Erreur lors de la demande de congé:", error);
      
      toast.error("Erreur", {
        description: error?.message || "Une erreur est survenue lors de l'envoi de votre demande.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8">Demande de congé</h1>
      
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Nouvelle demande</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="typeConge"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Type de congé</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez un type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="ANNUEL">Congé annuel</SelectItem>
                        <SelectItem value="MALADIE">Congé maladie</SelectItem>
                        <SelectItem value="MATERNITE">Congé maternité</SelectItem>
                        <SelectItem value="PATERNITE">Congé paternité</SelectItem>
                        <SelectItem value="SANS_SOLDE">Congé sans solde</SelectItem>
                        <SelectItem value="FORMATION">Congé formation</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="dateDebut"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Date de début</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant="outline"
                              className={cn(
                                'w-full pl-3 text-left font-normal',
                                !field.value && 'text-muted-foreground'
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {field.value ? (
                                format(field.value, 'PPP', { locale: fr })
                              ) : (
                                <span>Choisir une date</span>
                              )}
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) => date < new Date()}
                            initialFocus
                            locale={fr}
                            fromDate={new Date()}
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="dateFin"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Date de fin</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant="outline"
                              className={cn(
                                'w-full pl-3 text-left font-normal',
                                !field.value && 'text-muted-foreground'
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {field.value ? (
                                format(field.value, 'PPP', { locale: fr })
                              ) : (
                                <span>Choisir une date</span>
                              )}
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) => {
                              const startDate = form.getValues('dateDebut');
                              return !startDate || isBefore(date, startDate);
                            }}
                            initialFocus
                            locale={fr}
                            fromDate={form.getValues('dateDebut') || new Date()}
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {form.watch('dateDebut') && form.watch('dateFin') && (
                <div className="text-sm">
                  Durée: {calculateDays(form.watch('dateDebut'), form.watch('dateFin'))} jours
                </div>
              )}

              <FormField
                control={form.control}
                name="motif"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Motif</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Décrivez la raison de votre demande..."
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="commentaire"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Commentaire (optionnel)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Ajoutez un commentaire si nécessaire..."
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <CardFooter className="flex justify-end p-0 pt-4">
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Envoi en cours...' : 'Soumettre la demande'}
                </Button>
              </CardFooter>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
};

export default DemandeCongePage;