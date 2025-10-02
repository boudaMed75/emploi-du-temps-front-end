import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { getJoursById } from '../../../api/apiServices/adminServices/EmploiDuTempsServices';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion"

import { EmployeeSearchModal } from '../emploiDuTemps/EmployeeSearchModal';
import { useSelector } from 'react-redux';

export default function JoursDetails() {
  const { id } = useParams();
  const [jours, setJours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const mockEmployees = useSelector((state) => state.employe.list);

  

  const formatHeure = (heure) => heure?.slice(0, 5) || '';

  const getFrenchDayName = (day) => {
    const daysMap = {
      MONDAY: "Lundi",
      TUESDAY: "Mardi",
      WEDNESDAY: "Mercredi",
      THURSDAY: "Jeudi",
      FRIDAY: "Vendredi",
      SATURDAY: "Samedi",
      SUNDAY: "Dimanche"
    };
    return daysMap[day] || day;
  };

  const getShiftColor = (type) => {
    const colors = {
      CONTINU: "bg-blue-100 text-blue-800",
      NUIT: "bg-purple-100 text-purple-800",
      JOURNEE: "bg-green-100 text-green-800",
      SOIR: "bg-orange-100 text-orange-800"
    };
    return colors[type] || "bg-gray-100 text-gray-800";
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getJoursById(id);
        console.log(response);
        setJours(response);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

   

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-[200px]" />
        {[...Array(3)].map((_, i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-6 w-[150px]" />
            </CardHeader>
            <CardContent>
              {[...Array(2)].map((_, j) => (
                <div key={j} className="mb-6">
                  <div className="flex justify-between mb-4">
                    <Skeleton className="h-5 w-[200px]" />
                    <Skeleton className="h-5 w-[100px]" />
                  </div>
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-[80%] mb-4" />
                  <Skeleton className="h-4 w-[150px] mb-2" />
                  <Skeleton className="h-8 w-[250px]" />
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-destructive">Erreur: {error}</p>
      </div>
    );
  }

  if (!jours || jours.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">Aucune donnée disponible</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Planning Hebdomadaire</h2>
      
     
        <Card key={jours.id} className="overflow-hidden">
          <CardHeader className="bg-secondary px-6 py-3">
            <div className="flex justify-between items-center">
              <CardTitle className="text-lg font-semibold">
                {getFrenchDayName(jours.jourDeLaSemaine)}
              </CardTitle>
              {jours.emploiDuTemps?.nom && (
                <Badge variant="outline" className="ml-2">
                  {jours.emploiDuTemps.nom}
                </Badge>
              )}
            </div>
          </CardHeader>
          
          <CardContent className="p-0">
            {jours.shifts && jours.shifts.length > 0 ? (
              <ScrollArea className="h-[300px]">
                <div className="divide-y">
                {jours.shifts.map((jourShift) => {
  const shift = jourShift.shift;
 

  return (
    <div key={jourShift.id} className="p-6 cursor-pointer" onClick={() => setIsModalOpen(true)}>
      {/* Modal pour assigner des employés */}

      {mockEmployees && (
        <EmployeeSearchModal 
        open={isModalOpen} 
        onOpenChange={setIsModalOpen}
        selectedShift={jourShift} // Passez les données du shift si nécessaire
        jours={jours.emploiDuTempsJours}
        employeId={jours.emploiDuTempsId}
        jourId={jours.id}
        shiftId={shift.id}
        mockEmployees={mockEmployees}
      />
      )}
      

      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-medium flex items-center gap-2">
            {shift.nom}
            <Badge className={getShiftColor(shift.type)}>
              {shift.type}
            </Badge>
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            {shift.description}
          </p>
        </div>
        <div className="text-right">
          <p className="font-medium">
            {formatHeure(shift.heureDebut)} - {formatHeure(shift.heureFin)}
          </p>
          <p className="text-sm text-muted-foreground">
            {shift.dureeHeures} heures
          </p>
        </div>
      </div>

      <Separator className="my-4" />

      <div onClick={(e) => e.stopPropagation()}>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="employes-assignes">
            <AccordionTrigger className="text-sm font-medium py-2 hover:no-underline">
              Employés assignés ({jourShift.employes?.length || 0})
            </AccordionTrigger>
            <AccordionContent>
              {jourShift.employes?.length > 0 ? (
                <div className="flex flex-wrap gap-2 pt-2">
                  {jourShift.employes.map((employe) => (
                    <Badge 
                      key={employe.id} 
                      variant="outline"
                      className="px-3 py-1"
                    >
                      {employe.prenom} {employe.nom}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground pt-2">
                  Aucun employé assigné à ce shift
                </p>
              )}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
})}
                </div>
              </ScrollArea>
            ) : (
              <div className="p-6 text-center text-muted-foreground">
                Aucun shift prévu ce jour
              </div>
            )}
          </CardContent>
        </Card>
      
    </div>
  );
}


  