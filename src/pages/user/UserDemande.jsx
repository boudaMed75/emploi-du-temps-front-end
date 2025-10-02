import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { format, addDays, isBefore, differenceInDays } from 'date-fns';
import { fr } from 'date-fns/locale';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

// Schéma de validation avec Zod
const leaveRequestSchema = z.object({
  leaveType: z.string().min(1, 'Le type de congé est requis'),
  startDate: z.date({
    required_error: 'La date de début est requise',
  }),
  endDate: z.date({
    required_error: 'La date de fin est requise',
  }),
  reason: z.string().min(10, 'La raison doit contenir au moins 10 caractères'),
  comment: z.string().optional(),
}).refine(data => data.endDate >= data.startDate, {
  message: "La date de fin doit être après la date de début",
  path: ["endDate"]
});

export default function LeaveRequestPage() {
  const navigate = useNavigate();
  const [dateRange, setDateRange] = useState({
    from: undefined,
    to: undefined,
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Historique des demandes de congé
  const [leaveHistory, setLeaveHistory] = useState([
    {
      id: '1',
      type: 'Congé annuel',
      startDate: '2023-10-15',
      endDate: '2023-10-20',
      status: 'Approuvé',
      days: 5,
      requestedAt: '2023-09-30',
    },
    {
      id: '2',
      type: 'Maladie',
      startDate: '2023-09-01',
      endDate: '2023-09-03',
      status: 'Approuvé',
      days: 2,
      requestedAt: '2023-08-30',
    },
    {
      id: '3',
      type: 'Congé sans solde',
      startDate: '2023-11-10',
      endDate: '2023-11-12',
      status: 'En attente',
      days: 2,
      requestedAt: '2023-10-25',
    }
  ]);

  const form = useForm({
    resolver: zodResolver(leaveRequestSchema),
    defaultValues: {
      leaveType: '',
      startDate: undefined,
      endDate: undefined,
      reason: '',
      comment: '',
    },
  });

  const onSubmit = async (values) => {
    setSubmitting(true);
    try {
      // Simulation d'appel API
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Ajout de la nouvelle demande à l'historique
      const newLeave = {
        id: Date.now().toString(),
        type: getLeaveTypeLabel(values.leaveType),
        startDate: format(values.startDate, 'yyyy-MM-dd'),
        endDate: format(values.endDate, 'yyyy-MM-dd'),
        status: 'En attente',
        days: calculateDays(values.startDate, values.endDate),
        requestedAt: format(new Date(), 'yyyy-MM-dd'),
      };
      
      setLeaveHistory(prev => [newLeave, ...prev]);
      setSuccess(true);
      form.reset();
      setDateRange({ from: undefined, to: undefined });
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const getLeaveTypeLabel = (value) => {
    const types = {
      annual: 'Congé annuel',
      sick: 'Congé maladie',
      unpaid: 'Congé sans solde',
      parental: 'Congé parental',
      other: 'Autre'
    };
    return types[value] || value;
  };

  const calculateDays = (start, end) => {
    return differenceInDays(end, start) + 1;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Demande de congé</h1>
        <Button variant="outline" onClick={() => navigate(-1)}>
          Retour
        </Button>
      </div>

      {success && (
        <Alert className="mb-6">
          <AlertTitle>Demande envoyée !</AlertTitle>
          <AlertDescription>
            Votre demande de congé a été soumise avec succès.
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Formulaire de demande */}
        <Card>
          <CardHeader>
            <CardTitle>Nouvelle demande</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="leaveType"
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
                          <SelectItem value="annual">Congé annuel</SelectItem>
                          <SelectItem value="sick">Congé maladie</SelectItem>
                          <SelectItem value="unpaid">Congé sans solde</SelectItem>
                          <SelectItem value="parental">Congé parental</SelectItem>
                          <SelectItem value="other">Autre</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="startDate"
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
                                {field.value ? (
                                  format(field.value, 'PPP', { locale: fr })
                                ) : (
                                  <span>Choisir une date</span>
                                )}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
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
                            />
                          </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="endDate"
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
                                {field.value ? (
                                  format(field.value, 'PPP', { locale: fr })
                                ) : (
                                  <span>Choisir une date</span>
                                )}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={field.value}
                              onSelect={field.onChange}
                              disabled={(date) => {
                                const startDate = form.getValues('startDate');
                                return !startDate || isBefore(date, startDate);
                              }}
                              initialFocus
                              locale={fr}
                            />
                          </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {form.watch('startDate') && form.watch('endDate') && (
                  <div className="text-sm">
                    Durée: {calculateDays(form.watch('startDate'), form.watch('endDate'))} jours
                  </div>
                )}

                <FormField
                  control={form.control}
                  name="reason"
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
                  name="comment"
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
                  <Button type="submit" disabled={submitting}>
                    {submitting ? 'Envoi en cours...' : 'Soumettre la demande'}
                  </Button>
                </CardFooter>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Calendrier et historique */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Calendrier des congés</CardTitle>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="range"
                selected={{
                  from: form.watch('startDate'),
                  to: form.watch('endDate'),
                }}
                onSelect={(range) => {
                  if (range?.from) form.setValue('startDate', range.from);
                  if (range?.to) form.setValue('endDate', range.to);
                }}
                numberOfMonths={1}
                className="rounded-md border"
                locale={fr}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Historique des demandes</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Période</TableHead>
                    <TableHead>Jours</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead>Date demande</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leaveHistory.map((leave) => (
                    <TableRow key={leave.id}>
                      <TableCell>{leave.type}</TableCell>
                      <TableCell>
                        {format(new Date(leave.startDate), 'dd/MM')} -{' '}
                        {format(new Date(leave.endDate), 'dd/MM/yyyy')}
                      </TableCell>
                      <TableCell>{leave.days}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            leave.status === 'Approuvé'
                              ? 'default'
                              : leave.status === 'Refusé'
                              ? 'destructive'
                              : 'secondary'
                          }
                        >
                          {leave.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {format(new Date(leave.requestedAt), 'dd/MM/yyyy')}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}