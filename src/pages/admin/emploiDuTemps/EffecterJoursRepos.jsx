import { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getListEmployerWorked } from "../../../api/apiServices/adminServices/EmploiDuTempsServices";
import { updateEmployesDayOff } from "../../../api/apiServices/adminServices/EmployeServices";
import { toast } from "sonner";

const dayTranslations = {
  MONDAY: "Lundi",
  TUESDAY: "Mardi",
  WEDNESDAY: "Mercredi",
  THURSDAY: "Jeudi",
  FRIDAY: "Vendredi",
  SATURDAY: "Samedi",
  SUNDAY: "Dimanche"
};

const daysOfWeek = Object.values(dayTranslations);

export function EffecterJoursRepos() {
  const [employees, setEmployees] = useState([]);
  const [dayOffs, setDayOffs] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const fetchEmployees = async () => {
      setIsLoading(true);
      try {
        const response = await getListEmployerWorked();
        setEmployees(response || []);
        
        // Initialiser les jours de repos (undefined = pas de sélection)
        const initialDayOffs = {};
        response?.forEach(emp => {
          initialDayOffs[emp.id] = emp.dayOff || undefined;
        });
        setDayOffs(initialDayOffs);
      } catch (error) {
        toast.error("Échec du chargement des employés");
      } finally {
        setIsLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  const handleDayOffChange = (employeeId, value) => {
    setDayOffs(prev => ({
      ...prev,
      [employeeId]: value === "none" ? undefined : value
    }));
  };

  const hasSameShiftEveryday = (employee) => {
    if (!employee.listOfShiftEmploye?.length) return false;
    const firstShift = employee.listOfShiftEmploye[0].nom;
    return employee.listOfShiftEmploye.every(shift => shift.nom === firstShift);
  };

  const saveData = async () => {
    setIsSaving(true);
    try {
      // Préparer les données pour l'API
      const updates = Object.entries(dayOffs).map(([employeeId, dayOff]) => ({
        employeeId: Number(employeeId),
        jour: dayOff || null
      }));

      // Appel API pour enregistrer
      await updateEmployesDayOff(updates);
      
      toast.success("Jours de repos enregistrés avec succès");
    } catch (error) {
      toast.error("Échec de l'enregistrement");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return <div className="p-6 text-center">Chargement...</div>;
  }

  return (
    <div className="p-6 max-w-6xl mx-auto bg-white rounded-xl shadow-md">
      <h1 className="text-2xl font-bold mb-6">Planning des Employés</h1>
      
      <Table className="border rounded-lg">
        <TableHeader>
          <TableRow>
            <TableHead className="w-[200px]">Employé</TableHead>
            <TableHead>Poste</TableHead>
            <TableHead>Service</TableHead>
            <TableHead>Shifts</TableHead>
            <TableHead>Jour de Repos</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {employees.map((employee) => {
            const sameShift = hasSameShiftEveryday(employee);
            
            return (
              <TableRow key={employee.id}>
                <TableCell className="font-medium">
                  {employee.prenom} {employee.nom}
                </TableCell>
                <TableCell>{employee.poste}</TableCell>
                <TableCell>{employee.service}</TableCell>
                <TableCell>
                  {sameShift ? (
                    <div>
                      <strong>Tous les jours:</strong> {employee.listOfShiftEmploye[0].nom}
                    </div>
                  ) : (
                    <ul className="list-disc pl-5">
                      {employee.listOfShiftEmploye?.map((shift) => (
                        <li key={shift.id}>
                          {dayTranslations[shift.jour]}: {shift.nom}
                        </li>
                      ))}
                    </ul>
                  )}
                </TableCell>
                <TableCell>
                  <Select
                    value={dayOffs[employee.id] || "none"}
                    onValueChange={(value) => handleDayOffChange(employee.id, value)}
                  >
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Sélectionner un jour" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Aucun repos</SelectItem>
                      {daysOfWeek.map((day) => (
                        <SelectItem key={day} value={day}>
                          {day}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      <div className="flex justify-end mt-6">
        <Button 
          onClick={saveData}
          disabled={isSaving}
        >
          {isSaving ? "Enregistrement..." : "Enregistrer les modifications"}
        </Button>
      </div>
    </div>
  );
}