import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, BookOpen, Building, CalendarClock, UserCheck, Bell, AlertTriangle } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function TimetableDashboardPage() {
  // Données factices basées sur votre classDiagram
  const stats = [
    {
      title: "Séances de la Semaine",
      value: "128",
      details: "+15 par rapport à la semaine dernière",
      icon: <CalendarClock className="h-4 w-4 text-muted-foreground" />,
    },
    {
      title: "Enseignants Actifs",
      value: "42",
      details: "3 nouvelles affectations",
      icon: <UserCheck className="h-4 w-4 text-muted-foreground" />,
    },
    {
      title: "Occupation des Salles",
      value: "85%",
      details: "Pic entre 10h et 14h",
      icon: <Building className="h-4 w-4 text-muted-foreground" />,
    },
    {
      title: "Étudiants Inscrits",
      value: "+1,250",
      details: "Pour l'année en cours",
      icon: <Users className="h-4 w-4 text-muted-foreground" />,
    },
  ];

  const upcomingSessions = [
    {
      id: "SE-001",
      module: "Algorithmique Avancée",
      enseignant: "Prof. Karim Alaoui",
      salle: "Amphi A",
      heure: "08:30 - 10:30",
      type: "Cours",
      promotion: "ING-1 A",
      status: "planned",
    },
    {
      id: "SE-002",
      module: "Base de Données",
      enseignant: "Prof. Fatima Zohra",
      salle: "Salle TD-05",
      heure: "10:45 - 12:45",
      type: "TD",
      promotion: "LST-GI B",
      status: "planned",
    },
    {
      id: "SE-003",
      module: "Systèmes d'exploitation",
      enseignant: "Prof. Youssef Bennani",
      salle: "Salle TP-02",
      heure: "14:00 - 16:00",
      type: "TP",
      promotion: "ING-2",
      status: "cancelled",
    },
    {
        id: "SE-004",
        module: "Réseaux Informatiques",
        enseignant: "Prof. Amina Saadi",
        salle: "Salle TD-01",
        heure: "16:15 - 18:15",
        type: "TD",
        promotion: "ING-1 A",
        status: "room_changed",
    },
  ];

  const recentActivities = [
    {
      user: "Admin",
      avatar: "AD",
      action: "a annulé la séance de 'Systèmes d'exploitation'",
      time: "Il y a 25 minutes",
      icon: <AlertTriangle className="text-destructive" />,
    },
    {
      user: "Prof. Alaoui",
      avatar: "KA",
      action: "a confirmé sa disponibilité pour le module 'Algo Avancée'",
      time: "Il y a 1 heure",
      icon: <UserCheck className="text-green-500" />,
    },
    {
      user: "Service Planification",
      avatar: "SP",
      action: "a modifié la salle pour la séance de 'Réseaux'",
      time: "Il y a 3 heures",
      icon: <Building className="text-blue-500" />,
    },
    {
      user: "Admin",
      avatar: "AD",
      action: "a publié l'emploi du temps de la promotion 'LST-GI'",
      time: "Il y a 1 jour",
      icon: <Bell className="text-muted-foreground" />,
    },
  ];
  
  const departmentLoad = [
    { name: "Génie Informatique", value: 80, target: 100 },
    { name: "Génie Industriel", value: 65, target: 100 },
    { name: "Génie Civil", value: 92, target: 100 },
  ];

  return (
    <div className="flex flex-col">
      <div className="flex-1 space-y-4 p-8 pt-6">
        {/* En-tête */}
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Tableau de Bord - Emploi du Temps</h2>
          <div className="flex items-center space-x-2">
            <Badge variant="outline">Année Univ. 2024-2025</Badge>
          </div>
        </div>

        {/* Cartes de statistiques */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                {stat.icon}
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.details}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Section principale */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          {/* Taux de charge par département */}
          <Card className="col-span-4">
            <CardHeader>
              <CardTitle>Taux de Charge par Département</CardTitle>
            </CardHeader>
            <CardContent className="pl-4">
                <div className="space-y-4">
                    {departmentLoad.map((dept, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex justify-between text-sm font-medium">
                          <span>{dept.name}</span>
                          <span>{dept.value}%</span>
                        </div>
                        <Progress value={dept.value} className="h-2" />
                      </div>
                    ))}
                </div>
            </CardContent>
          </Card>

          {/* Séances à venir */}
          <Card className="col-span-3">
            <CardHeader>
              <CardTitle>Séances à venir aujourd'hui</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Séance</TableHead>
                    <TableHead className="text-right">Statut</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {upcomingSessions.map((session) => (
                    <TableRow key={session.id}>
                      <TableCell>
                        <div className="font-medium">{session.module}</div>
                        <div className="text-sm text-muted-foreground">
                          {session.enseignant} | {session.salle} | {session.heure}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge
                          variant={
                            session.status === "cancelled"
                              ? "destructive"
                              : session.status === "room_changed"
                              ? "warning"
                              : "success"
                          }
                        >
                          {session.status === "cancelled"
                            ? "Annulée"
                            : session.status === "room_changed"
                            ? "Salle Modifiée"
                            : "Planifiée"}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Activités Récentes */}
        <Card>
          <CardHeader>
            <CardTitle>Activités Récentes sur l'Emploi du Temps</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6">
            {recentActivities.map((activity, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted">
                    {activity.icon}
                </div>
                <div className="flex-1">
                    <p className="text-sm font-medium leading-none">
                        <span className="font-bold">{activity.user}</span> {activity.action}
                    </p>
                    <p className="text-sm text-muted-foreground">
                        {activity.time}
                    </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}