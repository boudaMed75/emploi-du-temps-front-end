"use client";

import { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import apiClient from '../../config/axiosConfig';
import { Skeleton } from "@/components/ui/skeleton";

const daysOfWeek = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
const hoursRange = Array.from({ length: 17 }, (_, i) => i + 7); // [7, 8, ..., 23]

// Map DayOfWeek from Java to French days
const dayOfWeekMap = {
  MONDAY: "Lundi",
  TUESDAY: "Mardi",
  WEDNESDAY: "Mercredi",
  THURSDAY: "Jeudi",
  FRIDAY: "Vendredi",
  SATURDAY: "Samedi",
  SUNDAY: "Dimanche"
};

// Map shift types to colors
const shiftTypeColors = {
  CONTINU: "bg-blue-500",      // Continuous shift
  COUPÉ: "bg-red-500",         // Split shift
  LOG: "bg-purple-500",        // Logistics shift
  MATIN: "bg-amber-300",       // Morning shift (lighter orange)
  ROTATIF: "bg-cyan-500",      // Rotating shift
  SOIR: "bg-orange-500",       // Evening shift
  // Default fallback
  DEFAULT: "bg-gray-300"
};

export function EmployeeTimetable() {
  const [showDetails, setShowDetails] = useState(false);
  const [shifts, setShifts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEmployeeShifts = async () => {
      try {
        const response = await apiClient.get("/user/emploi-du-temps");
        console.log(response.data);
        setShifts(response.data);
      } catch (err) {
        console.error("Error fetching employee shifts:", err);
        setError("Failed to load schedule data");
      } finally {
        setLoading(false);
      }
    };

    fetchEmployeeShifts();
  }, []);

  // Convert Java LocalTime to hours (number)
  const localTimeToHours = (localTime) => {
    if (!localTime) return 0;
    return localTime.split(':')[0];
  };

  // Vérifie si une heure donnée est dans un shift pour un jour donné
  const isWorkingHour = (day, hour) => {
    const shift = shifts.find(s => dayOfWeekMap[s.jourDeLaSemaine] === day);
    if (!shift) return false;
    
    const startHour = parseInt(localTimeToHours(shift.heureDebut));
    const endHour = parseInt(localTimeToHours(shift.heureFin));
    
    return hour >= startHour && hour < endHour;
  };

  // Trouve le shift pour un jour donné
  const getShiftForDay = (day) => {
    return shifts.find(s => dayOfWeekMap[s.jourDeLaSemaine] === day) || null;
  };

  if (loading) {
    return (
      <div className="p-6 max-w-6xl mx-auto">
        <Skeleton className="h-8 w-48 mb-6" />
        <div className="space-y-4">
          {[...Array(7)].map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 max-w-6xl mx-auto text-center text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto bg-white rounded-xl shadow-md">
      <h1 className="text-2xl font-bold mb-6">Emploi du Temps Hebdomadaire</h1>

      <div className="overflow-auto">
        <Table className="border">
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Jour/Heure</TableHead>
              {hoursRange.map((hour) => (
                <TableHead key={hour} className="text-center min-w-[40px]">
                  {hour}h
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {daysOfWeek.map((day) => {
              const shift = getShiftForDay(day);
              
              return (
                <TableRow key={day}>
                  <TableCell className="font-medium">
                    {day}
                    {shift && (
                      <div className="text-xs text-gray-500">
                        {shift.heureDebut}-{shift.heureFin} ({shift.type})
                      </div>
                    )}
                  </TableCell>
                  {hoursRange.map((hour) => {
                    const isWorking = isWorkingHour(day, hour);
                    const shift = getShiftForDay(day);
                    const color = shift ? shiftTypeColors[shift.type] : "bg-gray-50";
                    
                    return (
                      <TableCell
                        key={`${day}-${hour}`}
                        className={`p-0 h-8 ${isWorking ? `${color} text-white` : "bg-gray-50"}`}
                      >
                        <div className="h-full flex items-center justify-center">
                          {isWorking ? "•" : ""}
                        </div>
                      </TableCell>
                    );
                  })}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      <div className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Résumé des shifts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {daysOfWeek.map((day) => {
                const shift = getShiftForDay(day);
                return (
                  <div key={day} className="flex justify-between items-center">
                    <span>{day}</span>
                    {shift ? (
                      <div className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded-sm ${shiftTypeColors[shift.type]}`} />
                        <span>{shift.heureDebut} - {shift.heureFin} ({shift.type})</span>
                      </div>
                    ) : (
                      <span className="text-gray-400">Pas de shift</span>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Details Dialog */}
      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Légende des couleurs</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-500" />
              <span>Shift matin</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-green-500" />
              <span>Shift jour</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-orange-500" />
              <span>Shift soir</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-purple-500" />
              <span>Shift weekend</span>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}