import React, { useState, useEffect } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Drawer, DrawerClose, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger, DrawerFooter } from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { affecterEmployesUnJour, affecterEmployesTousLesJours, affecterEmployesJoursSpecifiques } from "../../../api/apiServices/adminServices/EmployeServices";

export function EmployeeSearchModal({ jours, jourId, employeId, shiftId, mockEmployees }) {
  const [open, setOpen] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="outline">Rechercher un employé</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Recherche d'employés</DialogTitle>
          </DialogHeader>
          <EmployeeSearchForm 
            daysOfWeek={jours} 
            jourId={jourId} 
            employeId={employeId} 
            shiftId={shiftId} 
            mockEmployees={mockEmployees}
          />
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <Button variant="outline">Rechercher un employé</Button>
      </DrawerTrigger>
      <DrawerContent className="h-[90vh]">
        <DrawerHeader className="text-left">
          <DrawerTitle>Recherche d'employés</DrawerTitle>
        </DrawerHeader>
        <div className="px-4 pb-4">
          <EmployeeSearchForm 
            daysOfWeek={jours} 
            jourId={jourId} 
            employeId={employeId} 
            shiftId={shiftId} 
            mockEmployees={mockEmployees}
            className="px-0"
          />
        </div>
        <DrawerFooter className="pt-2">
          <DrawerClose asChild>
            <Button variant="outline">Fermer</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

// function EmployeeSearchForm({ className, daysOfWeek, jourId, employeId, shiftId, mockEmployees }) {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [searchResults, setSearchResults] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [selectedEmployees, setSelectedEmployees] = useState([]);
//   const [assignmentType, setAssignmentType] = useState("currentDay");
//   const [showDaysSelector, setShowDaysSelector] = useState(false);
//   const [selectedDays, setSelectedDays] = useState([]);
//   const isMobile = !useMediaQuery("(min-width: 768px)");

//   useEffect(() => {
//     if (searchTerm.trim() === "") {
//       setSearchResults([]);
//       return;
//     }
  
//     setIsLoading(true);
    
//     const timer = setTimeout(() => {
//       const results = mockEmployees.filter(employee => {
//         const searchTermLower = searchTerm.toLowerCase();
//         const fullName = `${employee.prenom} ${employee.nom}`.toLowerCase();
//         const poste = employee.poste?.toLowerCase() || '';
//         const service = employee.service?.toLowerCase() || ''; // Assurez-vous que `service` existe dans vos données
  
//         return (
//           fullName.includes(searchTermLower) ||
//           poste.includes(searchTermLower) ||
//           service.includes(searchTermLower) &&
//           !selectedEmployees.some(selected => selected.id === employee.id)
//         );
//       });
      
//       setSearchResults(results);
//       setIsLoading(false);
//     }, 500);
  
//     return () => clearTimeout(timer);
//   }, [searchTerm, selectedEmployees, mockEmployees]);

//   const handleSelectEmployee = (employee) => {
//     setSelectedEmployees([...selectedEmployees, employee]);
//     if (isMobile) {
//       setSearchTerm("");
//     }
//   };

//   const handleRemoveEmployee = (employeeId) => {
//     setSelectedEmployees(selectedEmployees.filter(emp => emp.id !== employeeId));
//   };

//   const handleAssignEmployees = async () => {
//     try {
//       const employeIds = selectedEmployees.map(emp => emp.id);
      
//       if (assignmentType === "currentDay") {
//         await affecterEmployesUnJour(employeIds, shiftId, jourId);
//       } else if (assignmentType === "allDays") {
//         await affecterEmployesTousLesJours(employeIds, employeId, shiftId);
//       } else if (assignmentType === "selectedDays" && selectedDays.length > 0) {
//         await affecterEmployesJoursSpecifiques(employeIds, shiftId, selectedDays);
//       }
  
//       setSelectedEmployees([]);
//       setSelectedDays([]);
//       setAssignmentType("currentDay");
      
//       // Fix: Call toast function directly with parameters
//       toast.success("Affectation réussie !");
      
//     } catch (error) {
//       // Fix: Call toast function directly with error message
//       toast.error(error.message || "Une erreur est survenue");
//       console.error("Erreur lors de l'affectation:", error);
//     }
//   };
//   const toggleDaySelection = (dayId) => {
//     setSelectedDays(prev => 
//       prev.includes(dayId) 
//         ? prev.filter(id => id !== dayId) 
//         : [...prev, dayId]
//     );
//   };

//   return (
//     <div className={className ? `space-y-4 ${className}` : "space-y-4"}>
//       {/* Liste des employés sélectionnés */}
//       {selectedEmployees.length > 0 && (
//         <div className="border rounded-lg p-4 space-y-3">
//           <h3 className="font-medium">Employés sélectionnés ({selectedEmployees.length})</h3>
          
//           <ScrollArea className={`${isMobile ? "max-h-[150px]" : ""} w-full`}>
//             <div className="flex flex-wrap gap-2">
//               {selectedEmployees.map((employee) => (
//                 <Badge 
//                   key={employee.id} 
//                   variant="outline"
//                   className="px-3 py-1 flex items-center gap-1"
//                 >
//                   {employee.prenom} {employee.nom}
//                   <button 
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       handleRemoveEmployee(employee.id);
//                     }}
//                     className="text-muted-foreground hover:text-destructive"
//                   >
//                     ×
//                   </button>
//                 </Badge>
//               ))}
//             </div>
//           </ScrollArea>

//           {/* Options d'assignation */}
//           <div className="space-y-3 pt-2">
//             <div className={`flex ${isMobile ? "flex-col gap-3" : "items-center space-x-4"}`}>
//               <label className="flex items-center space-x-2">
//                 <input
//                   type="radio"
//                   checked={assignmentType === "currentDay"}
//                   onChange={() => setAssignmentType("currentDay")}
//                   className="h-4 w-4"
//                 />
//                 <span>Jour actuel</span>
//               </label>
//               <label className="flex items-center space-x-2">
//                 <input
//                   type="radio"
//                   checked={assignmentType === "allDays"}
//                   onChange={() => setAssignmentType("allDays")}
//                   className="h-4 w-4"
//                 />
//                 <span>Tous les jours</span>
//               </label>
//               <label className="flex items-center space-x-2">
//                 <input
//                   type="radio"
//                   checked={assignmentType === "selectedDays"}
//                   onChange={() => setAssignmentType("selectedDays")}
//                   className="h-4 w-4"
//                 />
//                 <span>Jours spécifiques</span>
//               </label>
//             </div>

//             {assignmentType === "selectedDays" && (
//               <div className="relative">
//                 <Button
//                   variant="outline"
//                   className="w-full justify-start"
//                   onClick={() => setShowDaysSelector(!showDaysSelector)}
//                 >
//                   {selectedDays.length > 0 
//                     ? `${selectedDays.length} jour(s) sélectionné(s)`
//                     : "Choisir les jours"}
//                 </Button>
                
//                 {showDaysSelector && (
//                   <div className={`absolute z-10 mt-1 w-full bg-background border rounded-md shadow-lg p-2 ${isMobile ? "left-0" : ""}`}>
//                     <div className="grid grid-cols-2 gap-2">
//                       {daysOfWeek.map(day => (
//                         <label key={day.id} className="flex items-center space-x-2">
//                           <input
//                             type="checkbox"
//                             checked={selectedDays.includes(day.id)}
//                             onChange={() => toggleDaySelection(day.id)}
//                             className="h-4 w-4"
//                           />
//                           <span>{day.nom}</span>
//                         </label>
//                       ))}
//                     </div>
//                     <Button
//                       size="sm"
//                       className="mt-2 w-full"
//                       onClick={() => setShowDaysSelector(false)}
//                     >
//                       Valider
//                     </Button>
//                   </div>
//                 )}
//               </div>
//             )}

//             <Button
//               className="w-full"
//               onClick={handleAssignEmployees}
//               disabled={assignmentType === "selectedDays" && selectedDays.length === 0}
//             >
//               Assigner les employés
//             </Button>
//           </div>
//         </div>
//       )}

//       {/* Champ de recherche */}
//       <div className="relative">
//         <Input
//           type="text"
//           placeholder="Rechercher par nom ou poste..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="pr-10"
//         />
//         {isLoading && (
//           <div className="absolute right-3 top-2.5">
//             <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
//           </div>
//         )}
//       </div>

//       {/* Résultats de recherche */}
//       {searchTerm && (
//         <div className="border rounded-lg">
//           <ScrollArea className={`${isMobile ? "h-[200px]" : "h-[300px]"} p-4`}>
//             {searchResults.length > 0 ? (
//               <div className="space-y-4">
//                 {searchResults.map((employee) => (
//                   <div 
//                     key={employee.id} 
//                     className="flex items-center gap-4 p-3 hover:bg-accent rounded-lg transition-colors cursor-pointer"
//                     onClick={() => handleSelectEmployee(employee)}
//                   >
//                     <Avatar>
//                       <AvatarImage src={employee.photo} />
//                       <AvatarFallback>{employee.prenom[0]}{employee.nom[0]}</AvatarFallback>
//                     </Avatar>
//                     <div className="flex-1">
//                       <h3 className="font-medium">{employee.prenom} {employee.nom}</h3>
//                       <p className="text-sm text-muted-foreground">{employee.poste}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <div className="text-center py-8">
//                 {isLoading ? (
//                   <p>Recherche en cours...</p>
//                 ) : (
//                   <p>Aucun employé trouvé pour "{searchTerm}"</p>
//                 )}
//               </div>
//             )}
//           </ScrollArea>
//         </div>
//       )}
//     </div>
//   );
// }

// function EmployeeSearchForm({ className, daysOfWeek, jourId, employeId, shiftId, mockEmployees }) {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [searchResults, setSearchResults] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [selectedEmployees, setSelectedEmployees] = useState([]);
//   const [assignmentType, setAssignmentType] = useState("currentDay");
//   const [showDaysSelector, setShowDaysSelector] = useState(false);
//   const [selectedDays, setSelectedDays] = useState([]);
//   const isMobile = !useMediaQuery("(min-width: 768px)");

//   // Vérifier si l'employé a déjà un shift ce jour ou si c'est son jour de repos
//   const isEmployeeUnavailable = (employee, dayId) => {
//     const currentDay = daysOfWeek.find(day => day.id === dayId);

//     console.log(currentDay);
//     if (!currentDay) return false;
    
//     // Vérifier si c'est le jour de repos de l'employé

//     console.log(employee.jourRepos === currentDay.nom.toUpperCase())
//     if (employee.jourRepos === currentDay.nom.toUpperCase()) {
//       return true;
//     }
    
//     // Vérifier si l'employé a déjà un shift ce jour
//     if (employee.joursWoker) {
//       const workDay = employee.joursWoker.find(j => j.jours === currentDay.nom.toUpperCase());
//       console.log(workDay);
//       return workDay?.isWork;
//     }
    
//     return false;
//   };

//   // Vérifier si l'employé travaille tous les jours
//   const isEmployeeWorkingAllDays = (employee) => {
//     if (!employee.joursWoker || employee.joursWoker.length === 0) return false;
    
//     return employee.joursWoker.every(jour => 
//       jour.isWork || jour.jours === employee.jourRepos
//     );
//   };

//   useEffect(() => {
//     if (searchTerm.trim() === "") {
//       setSearchResults([]);
//       return;
//     }
  
//     setIsLoading(true);
    
//     const timer = setTimeout(() => {
//       const results = mockEmployees.filter(employee => {
//         const searchTermLower = searchTerm.toLowerCase();
//         const fullName = `${employee.prenom} ${employee.nom}`.toLowerCase();
//         const poste = employee.poste?.toLowerCase() || '';
//         const service = employee.service?.toLowerCase() || '';

//         return (
//           (fullName.includes(searchTermLower) ||
//           poste.includes(searchTermLower) ||
//           service.includes(searchTermLower)) &&
//           !selectedEmployees.some(selected => selected.id === employee.id)
//         );
//       });
      
//       setSearchResults(results);
//       setIsLoading(false);
//     }, 500);
  
//     return () => clearTimeout(timer);
//   }, [searchTerm, selectedEmployees, mockEmployees]);

//   const handleSelectEmployee = (employee) => {
//     setSelectedEmployees([...selectedEmployees, employee]);
//     if (isMobile) {
//       setSearchTerm("");
//     }
//   };

//   const handleRemoveEmployee = (employeeId) => {
//     setSelectedEmployees(selectedEmployees.filter(emp => emp.id !== employeeId));
//   };

//   const handleAssignEmployees = async () => {
//     try {
//       const employeIds = selectedEmployees.map(emp => emp.id);
      
//       if (assignmentType === "currentDay") {
//         await affecterEmployesUnJour(employeIds, shiftId, jourId);
//       } else if (assignmentType === "allDays") {
//         await affecterEmployesTousLesJours(employeIds, employeId, shiftId);
//       } else if (assignmentType === "selectedDays" && selectedDays.length > 0) {
//         await affecterEmployesJoursSpecifiques(employeIds, shiftId, selectedDays);
//       }
  
//       setSelectedEmployees([]);
//       setSelectedDays([]);
//       setAssignmentType("currentDay");
      
//       toast.success("Affectation réussie !");
      
//     } catch (error) {
//       toast.error(error.message || "Une erreur est survenue");
//       console.error("Erreur lors de l'affectation:", error);
//     }
//   };

//   const toggleDaySelection = (dayId) => {
//     setSelectedDays(prev => 
//       prev.includes(dayId) 
//         ? prev.filter(id => id !== dayId) 
//         : [...prev, dayId]
//     );
//   };

//   // Vérifier si le jour actuel est dimanche
//   const isCurrentDaySunday = daysOfWeek.some(day => 
//     day.id === jourId && day.nom.toLowerCase() === 'dimanche'
//   );

//   return (
//     <div className={className ? `space-y-4 ${className}` : "space-y-4"}>
//       {/* Liste des employés sélectionnés */}
//       {selectedEmployees.length > 0 && (
//         <div className="border rounded-lg p-4 space-y-3">
//           <h3 className="font-medium">Employés sélectionnés ({selectedEmployees.length})</h3>
          
//           <ScrollArea className={`${isMobile ? "max-h-[150px]" : ""} w-full`}>
//             <div className="flex flex-wrap gap-2">
//               {selectedEmployees.map((employee) => (
//                 <Badge 
//                   key={employee.id} 
//                   variant="outline"
//                   className="px-3 py-1 flex items-center gap-1"
//                 >
//                   {employee.prenom} {employee.nom}
//                   <button 
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       handleRemoveEmployee(employee.id);
//                     }}
//                     className="text-muted-foreground hover:text-destructive"
//                   >
//                     ×
//                   </button>
//                 </Badge>
//               ))}
//             </div>
//           </ScrollArea>

//           {/* Options d'assignation */}
//           <div className="space-y-3 pt-2">
//             <div className={`flex ${isMobile ? "flex-col gap-3" : "items-center space-x-4"}`}>
//               {!isCurrentDaySunday && (
//                 <label className="flex items-center space-x-2">
//                   <input
//                     type="radio"
//                     checked={assignmentType === "currentDay"}
//                     onChange={() => setAssignmentType("currentDay")}
//                     className="h-4 w-4"
//                   />
//                   <span>Jour actuel</span>
//                 </label>
//               )}
//               <label className="flex items-center space-x-2">
//                 <input
//                   type="radio"
//                   checked={assignmentType === "allDays"}
//                   onChange={() => setAssignmentType("allDays")}
//                   className="h-4 w-4"
//                 />
//                 <span>Tous les jours</span>
//               </label>
//               {!isCurrentDaySunday && (
//                 <label className="flex items-center space-x-2">
//                   <input
//                     type="radio"
//                     checked={assignmentType === "selectedDays"}
//                     onChange={() => setAssignmentType("selectedDays")}
//                     className="h-4 w-4"
//                   />
//                   <span>Jours spécifiques</span>
//                 </label>
//               )}
//             </div>

//             {assignmentType === "selectedDays" && (
//               <div className="relative">
//                 <Button
//                   variant="outline"
//                   className="w-full justify-start"
//                   onClick={() => setShowDaysSelector(!showDaysSelector)}
//                 >
//                   {selectedDays.length > 0 
//                     ? `${selectedDays.length} jour(s) sélectionné(s)`
//                     : "Choisir les jours"}
//                 </Button>
                
//                 {showDaysSelector && (
//                   <div className={`absolute z-10 mt-1 w-full bg-background border rounded-md shadow-lg p-2 ${isMobile ? "left-0" : ""}`}>
//                     <div className="grid grid-cols-2 gap-2">
//                       {daysOfWeek.map(day => (
//                         <label key={day.id} className="flex items-center space-x-2">
//                           <input
//                             type="checkbox"
//                             checked={selectedDays.includes(day.id)}
//                             onChange={() => toggleDaySelection(day.id)}
//                             className="h-4 w-4"
//                             disabled={selectedEmployees.some(emp => isEmployeeUnavailable(emp, day.id))}
//                           />
//                           <span>
//                             {day.nom}
//                             {selectedEmployees.some(emp => isEmployeeUnavailable(emp, day.id)) && (
//                               <span className="text-xs text-red-500 ml-1">(Indisponible)</span>
//                             )}
//                           </span>
//                         </label>
//                       ))}
//                     </div>
//                     <Button
//                       size="sm"
//                       className="mt-2 w-full"
//                       onClick={() => setShowDaysSelector(false)}
//                     >
//                       Valider
//                     </Button>
//                   </div>
//                 )}
//               </div>
//             )}

//             <Button
//               className="w-full"
//               onClick={handleAssignEmployees}
//               disabled={
//                 assignmentType === "selectedDays" && selectedDays.length === 0 ||
//                 assignmentType === "currentDay" && isCurrentDaySunday ||
//                 selectedEmployees.some(emp => 
//                   assignmentType === "allDays" && isEmployeeWorkingAllDays(emp)
//                 )
//               }
//             >
//               Assigner les employés
//             </Button>
//           </div>
//         </div>
//       )}

//       {/* Champ de recherche */}
//       <div className="relative">
//         <Input
//           type="text"
//           placeholder="Rechercher par nom ou poste..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="pr-10"
//         />
//         {isLoading && (
//           <div className="absolute right-3 top-2.5">
//             <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
//           </div>
//         )}
//       </div>

//       {/* Résultats de recherche */}
//       {searchTerm && (
//         <div className="border rounded-lg">
//           <ScrollArea className={`${isMobile ? "h-[200px]" : "h-[300px]"} p-4`}>
//             {searchResults.length > 0 ? (
//               <div className="space-y-4">
//                 {searchResults.map((employee) => {
//                   const isWorkingAllDays = isEmployeeWorkingAllDays(employee);
//                   const isUnavailableToday = isCurrentDaySunday || 
//                     isEmployeeUnavailable(employee, jourId);

//                   return (
//                     <div 
//                       key={employee.id} 
//                       className={`flex items-center gap-4 p-3 rounded-lg transition-colors ${
//                         isUnavailableToday || isWorkingAllDays ? 
//                           "opacity-70 cursor-not-allowed" : 
//                           "hover:bg-accent cursor-pointer"
//                       }`}
//                       onClick={() => !isUnavailableToday && !isWorkingAllDays && handleSelectEmployee(employee)}
//                     >
//                       <Avatar>
//                         <AvatarImage src={employee.photo} />
//                         <AvatarFallback>{employee.prenom[0]}{employee.nom[0]}</AvatarFallback>
//                       </Avatar>
//                       <div className="flex-1">
//                         <h3 className="font-medium">{employee.prenom} {employee.nom}</h3>
//                         <p className="text-sm text-muted-foreground">{employee.poste}</p>
//                         {isUnavailableToday && (
//                           <p className="text-xs text-red-500 mt-1">
//                             {isCurrentDaySunday ? 
//                               "Dimanche - jour de repos" : 
//                               "Déjà assigné ce jour"}
//                           </p>
//                         )}
//                         {isWorkingAllDays && (
//                           <p className="text-xs text-yellow-600 mt-1">
//                             Déjà assigné à tous les jours
//                           </p>
//                         )}
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             ) : (
//               <div className="text-center py-8">
//                 {isLoading ? (
//                   <p>Recherche en cours...</p>
//                 ) : (
//                   <p>Aucun employé trouvé pour "{searchTerm}"</p>
//                 )}
//               </div>
//             )}
//           </ScrollArea>
//         </div>
//       )}
//     </div>
//   );
// }


function EmployeeSearchForm({ className, daysOfWeek, jourId, employeId, shiftId, mockEmployees }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [assignmentType, setAssignmentType] = useState("currentDay");
  const [showDaysSelector, setShowDaysSelector] = useState(false);
  const [selectedDays, setSelectedDays] = useState([]);
  const isMobile = !useMediaQuery("(min-width: 768px)");

  // Vérifie si un employé est indisponible pour un jour donné
  const isEmployeeUnavailable = (employee, dayId) => {
    console.log(daysOfWeek);
    const currentDay = daysOfWeek.find(day => day.id === dayId);
    if (!currentDay) return false;

    // Convertir le nom du jour en DayOfWeek
    const dayOfWeek = currentDay.nom.toUpperCase();

    console.log(dayOfWeek);
    
    // Trouver le jour de travail correspondant

    console.log(employee.joursWoker);
    const workDay = employee.joursWoker?.find(j => 
      j.jours === dayOfWeek
    );

    console.log(workDay);

    // Indisponible si: jour de repos OU déjà un shift ce jour

   
    return workDay?.work;
  };

  // Vérifie si l'employé travaille tous les jours disponibles
  const isEmployeeWorkingAllDays = (employee) => {
    if (!employee.joursWoker || employee.joursWoker.length === 0) return false;
    
    // Compter les jours travaillés (hors jours de repos)
    const workingDays = employee.joursWoker.filter(j => j.hasShift?.()).length;
    const availableDays = daysOfWeek.length - 1; // -1 pour le jour de repos
    
    return workingDays === availableDays;
  };

  // Vérifie si c'est le jour de repos de l'employé
  const isEmployeeRestDay = (employee, dayId) => {
    const currentDay = daysOfWeek.find(day => day.id === dayId);
    if (!currentDay) return false;
    
    const dayOfWeek = currentDay.nom.toUpperCase();
    const workDay = employee.joursWoker?.find(j => j.jour === dayOfWeek);
    
    return workDay?.isJourRepos?.();
  };

  // Vérifie si l'employé a déjà un shift ce jour
  const hasEmployeeShift = (employee, dayId) => {
    const currentDay = daysOfWeek.find(day => day.id === dayId);
    if (!currentDay) return false;
    
    const dayOfWeek = currentDay.nom.toUpperCase();
    const workDay = employee.joursWoker?.find(j => j.jour === dayOfWeek);
    
    return workDay?.hasShift?.();
  };

  // Vérifie si le jour actuel est dimanche
  const isCurrentDaySunday = daysOfWeek.some(day => 
    day.id === jourId && day.nom.toLowerCase() === 'dimanche'
  );

  // Recherche des employés
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setSearchResults([]);
      return;
    }
  
    setIsLoading(true);
    
    const timer = setTimeout(() => {
      const results = mockEmployees.filter(employee => {
        const searchTermLower = searchTerm.toLowerCase();
        const fullName = `${employee.prenom} ${employee.nom}`.toLowerCase();
        const poste = employee.poste?.toLowerCase() || '';
        const service = employee.service?.toLowerCase() || '';

        return (
          (fullName.includes(searchTermLower) ||
          poste.includes(searchTermLower) ||
          service.includes(searchTermLower)) &&
          !selectedEmployees.some(selected => selected.id === employee.id)
        );
      });
      
      setSearchResults(results);
      setIsLoading(false);
    }, 500);
  
    return () => clearTimeout(timer);
  }, [searchTerm, selectedEmployees, mockEmployees]);

  // Gestion de la sélection des employés
  const handleSelectEmployee = (employee) => {
    setSelectedEmployees([...selectedEmployees, employee]);
    if (isMobile) setSearchTerm("");
  };

  const handleRemoveEmployee = (employeeId) => {
    setSelectedEmployees(prev => prev.filter(emp => emp.id !== employeeId));
  };

  // Assignation des employés
  const handleAssignEmployees = async () => {
    try {
      const employeIds = selectedEmployees.map(emp => emp.id);
      
      if (assignmentType === "currentDay") {
        await affecterEmployesUnJour(employeIds, shiftId, jourId);
      } else if (assignmentType === "allDays") {
        await affecterEmployesTousLesJours(employeIds, employeId, shiftId);
      } else if (assignmentType === "selectedDays" && selectedDays.length > 0) {
        await affecterEmployesJoursSpecifiques(employeIds, shiftId, selectedDays);
      }
  
      // Réinitialisation après succès
      setSelectedEmployees([]);
      setSelectedDays([]);
      setAssignmentType("currentDay");
      toast.success("Affectation réussie !");
      
    } catch (error) {
      toast.error(error.message || "Une erreur est survenue");
      console.error("Erreur lors de l'affectation:", error);
    }
  };

  // Gestion de la sélection des jours
  const toggleDaySelection = (dayId) => {
    setSelectedDays(prev => 
      prev.includes(dayId) ? prev.filter(id => id !== dayId) : [...prev, dayId]
    );
  };

  return (
    <div className={className ? `space-y-4 ${className}` : "space-y-4"}>
      {/* Liste des employés sélectionnés */}
      {selectedEmployees.length > 0 && (
        <div className="border rounded-lg p-4 space-y-3">
          <h3 className="font-medium">Employés sélectionnés ({selectedEmployees.length})</h3>
  
          <ScrollArea className={`${isMobile ? "max-h-[150px]" : ""} w-full`}>
            <div className="flex flex-wrap gap-2">
              {selectedEmployees.map((employee) => (
                <Badge key={employee.id} variant="outline" className="px-3 py-1 flex items-center gap-1">
                  {employee.prenom} {employee.nom}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveEmployee(employee.id);
                    }}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    ×
                  </button>
                </Badge>
              ))}
            </div>
          </ScrollArea>
  
          {/* Options d'assignation */}
          <div className="space-y-3 pt-2">
            <div className={`flex ${isMobile ? "flex-col gap-3" : "items-center space-x-4"}`}>
              {!isCurrentDaySunday && (
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    checked={assignmentType === "currentDay"}
                    onChange={() => setAssignmentType("currentDay")}
                    className="h-4 w-4"
                    disabled={selectedEmployees.some(emp =>
                      isEmployeeUnavailable(emp, jourId) || isEmployeeWorkingAllDays(emp)
                    )}
                  />
                  <span>Jour actuel</span>
                </label>
              )}
  
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  checked={assignmentType === "allDays"}
                  onChange={() => setAssignmentType("allDays")}
                  className="h-4 w-4"
                  disabled={selectedEmployees.some(emp => isEmployeeWorkingAllDays(emp))}
                />
                <span>Tous les jours</span>
              </label>
  
              {!isCurrentDaySunday && (
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    checked={assignmentType === "selectedDays"}
                    onChange={() => setAssignmentType("selectedDays")}
                    className="h-4 w-4"
                  />
                  <span>Jours spécifiques</span>
                </label>
              )}
            </div>
  
            {assignmentType === "selectedDays" && (
              <div className="relative">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => setShowDaysSelector(!showDaysSelector)}
                >
                  {selectedDays.length > 0
                    ? `${selectedDays.length} jour(s) sélectionné(s)`
                    : "Choisir les jours"}
                </Button>
  
                {showDaysSelector && (
                  <div className={`absolute z-10 mt-1 w-full bg-background border rounded-md shadow-lg p-2 ${isMobile ? "left-0" : ""}`}>
                    <div className="grid grid-cols-2 gap-2">
                      {daysOfWeek.map(day => (
                        <label key={day.id} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={selectedDays.includes(day.id)}
                            onChange={() => toggleDaySelection(day.id)}
                            className="h-4 w-4"
                            disabled={selectedEmployees.some(emp =>
                              isEmployeeUnavailable(emp, day.id)
                            )}
                          />
                          <span className="flex items-center gap-1">
                            {day.nom}
                            {selectedEmployees.some(emp => isEmployeeRestDay(emp, day.id)) && (
                              <span className="text-xs text-blue-500 ml-1">(Repos)</span>
                            )}
                            {selectedEmployees.some(emp => hasEmployeeShift(emp, day.id)) && (
                              <span className="text-xs text-red-500 ml-1">(Shift)</span>
                            )}
                          </span>
                        </label>
                      ))}
                    </div>
                    <Button
                      size="sm"
                      className="mt-2 w-full"
                      onClick={() => setShowDaysSelector(false)}
                    >
                      Valider
                    </Button>
                  </div>
                )}
              </div>
            )}
  
            <Button
              className="w-full"
              onClick={handleAssignEmployees}
              disabled={
                (assignmentType === "selectedDays" && selectedDays.length === 0) ||
                (assignmentType === "currentDay" && isCurrentDaySunday) ||
                selectedEmployees.some(emp =>
                  (assignmentType === "allDays" && isEmployeeWorkingAllDays(emp)) ||
                  (assignmentType === "currentDay" && isEmployeeUnavailable(emp, jourId))
                )
              }
            >
              Assigner les employés
            </Button>
          </div>
        </div>
      )}
  
      {/* Champ de recherche */}
      <div className="relative">
        <Input
          type="text"
          placeholder="Rechercher par nom, poste ou service..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pr-10"
        />
        {isLoading && (
          <div className="absolute right-3 top-2.5">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          </div>
        )}
      </div>
  
      {/* Résultats de recherche */}
      {searchTerm && (
        <div className="border rounded-lg">
          <ScrollArea className={`${isMobile ? "h-[200px]" : "h-[300px]"} p-4`}>
            {searchResults.length > 0 ? (
              <div className="space-y-4">
                {searchResults.map((employee) => {
                  const isWorkingAllDays = isEmployeeWorkingAllDays(employee);
                  const isUnavailableToday = isCurrentDaySunday || isEmployeeUnavailable(employee, jourId);
                  const isRestDay = isEmployeeRestDay(employee, jourId);
  
                  return (
                    <div
                      key={employee.id}
                      className={`flex items-center gap-4 p-3 rounded-lg transition-colors ${
                        isUnavailableToday || isWorkingAllDays
                          ? "opacity-70 cursor-not-allowed"
                          : "hover:bg-accent cursor-pointer"
                      }`}
                      onClick={() => !isUnavailableToday && !isWorkingAllDays && handleSelectEmployee(employee)}
                    >
                      <Avatar>
                        <AvatarImage src={employee.photo} />
                        <AvatarFallback>{employee.prenom[0]}{employee.nom[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="font-medium">{employee.prenom} {employee.nom}</h3>
                        <p className="text-sm text-muted-foreground">
                          {employee.poste} • {employee.service}
                        </p>
  
                        {isUnavailableToday && (
                          <p className="text-xs mt-1">
                            {isCurrentDaySunday ? (
                              <span className="text-red-500">Dimanche - jour de repos</span>
                            ) : isRestDay ? (
                              <span className="text-blue-500">Jour de repos</span>
                            ) : (
                              <span className="text-red-500">Déjà un shift ce jour</span>
                            )}
                          </p>
                        )}
  
                        {isWorkingAllDays && (
                          <p className="text-xs text-yellow-600 mt-1">
                            Déjà assigné à tous les jours disponibles
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                {isLoading ? (
                  <p>Recherche en cours...</p>
                ) : (
                  <p>Aucun employé trouvé pour "{searchTerm}"</p>
                )}
              </div>
            )}
          </ScrollArea>
        </div>
      )}
    </div>
  );
  
}