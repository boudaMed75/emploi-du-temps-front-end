import {
    ArrowUpCircle,
    BarChart,
    ClipboardList,
    FileText,
    LayoutDashboard,
    List,
    ChevronLeft,
    ChevronDown,
    Search,
    Settings,
    Users,
    UserCog,
    Calendar,
    Clock,
    CalendarCheck,
    ChevronRight,
    PlusCircle,
    UserPlus,
    CalendarPlus,
    Notebook,
    CalendarDays,
    UserCheck,
    ClipboardEdit,
    RotateCw,
    GanttChartSquare,
    CalendarClock,
    Home,
    Clock4,
    User,
    HelpCircle,
    Loader2,
    Menu,
    Bell,
    X
  } from 'lucide-react';

export const getSidebarData = (role) => {

    console.log("from fn " + role);
    
    const commonItems = {
      user: {
        name: "shadcn",
        email: "m@example.com",
        avatar: "/avatars/shadcn.jpg",
      },
      navSecondary: [
        { title: "Paramètres", url: "/parametres", icon: Settings },
        { title: "Aide", url: "/aide", icon: HelpCircle },
      ],
    };
  
    if (role === 'admin') {
      return {
        ...commonItems,
        navMain: [
          { title: "Dashboard", url: "/espace-employe/admin", icon: LayoutDashboard },
          { title: "Employés", url: "/espace-employe/admin/employes", icon: Users },
          { title: "Emploi du temps", url: "/espace-employe/admin/emploi-du-temps", icon: Calendar },
          { title: "Shifts", url: "/espace-employe/admin/shifts", icon: Clock },
          { title: "Demandes congé", url: "/espace-employe/admin/demande-conge", icon: CalendarDays },
          { title: "Congés", url: "/espace-employe/admin/congue", icon: Notebook },
        ],
        navCollapsible: [
          {
            title: "Gestion Employés",
            icon: UserCog,
            url: "/espace-employe/admin/employes",
            items: [
              { title: "Liste des employés", url: "/espace-employe/admin/employes" },
              { title: "Ajouter employé", url: "/espace-employe/admin/employes/add" },
            ],
          },
          {
            title: "Gestion Planning",
            icon: CalendarCheck,
            url: "/espace-employe/admin/emploi-du-temps",
            items: [
              { title: "Vue globale", url: "/espace-employe/admin/emploi-du-temps" },
              { title: "Créer planning", url: "/espace-employe/admin/emploi-du-temps/add" },
            ],
          }
        ]
      };
    }
  
    
    if (role.toUpperCase() === 'GESTIONNAIRE') {
      return {
        ...commonItems,
        navMain: [
          { title: "Dashboard", url: "/espace-employe/manger", icon: LayoutDashboard },
          { title: "Pointage", url: "/espace-employe/manger/pointage", icon: Clock4 },
        ],
        navCollapsible: []
      };
    }
  
    // Default to USER role
    return {
      ...commonItems,
      navMain: [
        { title: "Tableau de bord", url: "/espace-employe/user", icon: Home },
        { title: "Mon emploi du temps", url: "/espace-employe/user/emploi-du-temps", icon: CalendarClock },
        { title: "Mes congés", url: "/espace-employe/user/mes-congue", icon: Notebook },
      ],
      navCollapsible: [
        {
          title: "Demandes congé",
          icon: CalendarDays,
          url: "/espace-employe/user/demande-conge",
          items: [
            { title: "Mes demandes", url: "/espace-employe/user/demande-conge" },
            { title: "Nouvelle demande", url: "/espace-employe/user/demande-conge/add" },
          ],
        }
      ]
    };
  };