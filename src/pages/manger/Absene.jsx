import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { getEmployeesByDayAndShift } from "../../api/apiServices/mangerServices/ManagerService";
import { format, isWithinInterval, addHours } from "date-fns";
import { fr } from "date-fns/locale";

export default function PointagePage() {
  const [currentShift, setCurrentShift] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [shifts, setShifts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiData, setApiData] = useState(null);
  const [canSubmitPointage, setCanSubmitPointage] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getEmployeesByDayAndShift();
        console.log("Data from API:", data);
        setApiData(data);
        
        const availableShifts = data.shifts.map(shift => ({
          id: shift.nom,
          name: shift.nom,
          heureDebut: shift.heureDebut,
          heureFin: shift.heureFin
        }));
        
        setShifts(availableShifts);
        
        if (availableShifts.length > 0) {
          setCurrentShift(availableShifts[0]);
          loadEmployeesForShift(availableShifts[0].nom, data);
          checkPointageTime(availableShifts[0]);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const checkPointageTime = (shift) => {
    const now = new Date();
    const today = format(now, 'yyyy-MM-dd');
    
    // Créer les dates de début (début + 1h) et fin du shift
    const startTime = new Date(`${today}T${shift.heureDebut}`);
    const startTimePlus1H = addHours(startTime, 1);
    const endTime = new Date(`${today}T${shift.heureFin}`);
    
    const isWithinPointageWindow = isWithinInterval(now, {
      start: startTimePlus1H,
      end: endTime
    });
    
    setCanSubmitPointage(isWithinPointageWindow);
    console.log("Can submit pointage:", isWithinPointageWindow);
  };

  const loadEmployeesForShift = (shiftName, data) => {
    const selectedShift = data.shifts.find(shift => shift.nom === shiftName);
    if (selectedShift) {
      setEmployees(selectedShift.employes.map(emp => ({
        ...emp,
        absent: false,
        statusMessage: getEmployeeStatusMessage(emp)
      })));
      checkPointageTime(selectedShift);
    } else {
      setEmployees([]);
      setCanSubmitPointage(false);
    }
  };

  const getEmployeeStatusMessage = (employee) => {
    if (employee.isEnConge) {
      return `En congé (${employee.typeConge})`;
    }
    if (employee.jourRepos === new Date().getDay()) {
      return "En repos aujourd'hui";
    }
    return null;
  };

  const handleAbsenceChange = (id, checked) => {
    setEmployees(employees.map(emp => 
      emp.id === id ? { ...emp, absent: checked } : emp
    ));
  };

  const handleShiftChange = (shiftName) => {
    const selectedShift = shifts.find(s => s.name === shiftName);
    if (selectedShift) {
      setCurrentShift(selectedShift);
      if (apiData) {
        loadEmployeesForShift(shiftName, apiData);
      }
    }
  };

  const handleSubmit = () => {
    if (!canSubmitPointage) return;
    
    const absentEmployees = employees.filter(emp => emp.absent);
    console.log("Employés absents:", absentEmployees);
    // Ici vous ajouterez la logique pour envoyer les données au serveur
    alert("Pointage enregistré avec succès !");
  };

  if (loading) return <div className="p-4 text-center">Chargement en cours...</div>;

  return (
    <div className="container mx-auto py-6 px-4">
      <h1 className="text-2xl font-bold tracking-tight mb-6">
        Gestion des pointages - {format(new Date(), 'EEEE dd MMMM yyyy', { locale: fr })}
      </h1>
      
      <div className="flex gap-3 mb-6">
        {shifts.map(shift => (
          <Button 
            key={shift.id}
            variant={currentShift?.name === shift.name ? "default" : "outline"}
            onClick={() => handleShiftChange(shift.name)}
            className="px-4 py-2"
          >
            {shift.name} 
          </Button>
        ))}
      </div>

      {currentShift && (
        <Card className="border shadow-sm">
          <CardHeader className="border-b px-6 py-4">
            <CardTitle className="text-lg font-semibold">
              Pointage - {currentShift.name} ({currentShift.heureDebut} - {currentShift.heureFin})
            </CardTitle>
          </CardHeader>
          
          <CardContent className="p-6">
            {!canSubmitPointage && (
              <div className="mb-4 p-3 bg-yellow-100 text-yellow-800 rounded-md">
                ⚠️ Le pointage n'est possible que entre {currentShift.heureDebut} +1h et {currentShift.heureFin}
              </div>
            )}

            <div className="space-y-6">
              <div className="grid grid-cols-6 gap-4 text-sm font-medium text-muted-foreground px-2">
                <div>Nom</div>
                <div>Prénom</div>
                <div>Service</div>
                <div>Poste</div>
                <div>Statut</div>
                <div className="text-right">Absent</div>
              </div>

              <div className="space-y-4">
                {employees.length > 0 ? (
                  employees.map((employee) => (
                    <div 
                      key={employee.id} 
                      className="grid grid-cols-6 gap-4 items-center p-3 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="font-medium">{employee.nom}</div>
                      <div>{employee.prenom}</div>
                      <div>{employee.service}</div>
                      <div>{employee.poste}</div>
                      <div>
                        {employee.statusMessage && (
                          <Badge variant={
                            employee.isEnConge ? "destructive" : 
                            employee.jourRepos === new Date().getDay() ? "warning" : "outline"
                          }>
                            {employee.statusMessage}
                          </Badge>
                        )}
                      </div>
                      <div className="flex justify-end">
                        <Checkbox
                          checked={employee.absent}
                          onCheckedChange={(checked) => 
                            handleAbsenceChange(employee.id, checked)
                          }
                          className="h-5 w-5"
                          disabled={employee.isEnConge || employee.jourRepos === new Date().getDay() || !canSubmitPointage}
                        />
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4 text-muted-foreground">
                    Aucun employé programmé pour ce shift
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8 flex justify-end">
              <Button 
                onClick={handleSubmit}
                className="px-6 py-3"
                disabled={employees.length === 0 || !canSubmitPointage}
              >
                Enregistrer les pointages
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}