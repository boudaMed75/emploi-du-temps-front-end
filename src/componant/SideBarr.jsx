import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowUpCircle, LayoutDashboard, ChevronLeft, ChevronRight, Settings,
    HelpCircle, UserCog, CalendarCheck, Users, GraduationCap,
    BookMarked, Building, Briefcase, CalendarClock, NotebookText, Star,
    FileText, Home, Loader2, BookCopy, School
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '../features/auth/authProvider'; // Assurez-vous que le chemin est correct
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

/**
 * Génère les données de la barre latérale en fonction du rôle de l'utilisateur.
 * @param {string} role - Le rôle de l'utilisateur ('admin', 'enseignant', 'etudiant').
 * @returns {object} - Les données de navigation pour la barre latérale.
 */
const getSidebarData = (role) => {
    const commonItems = {
        navSecondary: [
            { title: "Paramètres", url: "/parametres", icon: Settings },
            { title: "Aide", url: "/aide", icon: HelpCircle },
        ],
    };

    // Rôle Administrateur
    if (role === 'admin') {
        return {
            ...commonItems,
            navMain: [{ title: "Dashboard", url: "/espace-employe/admin", icon: LayoutDashboard }],
            navCollapsible: [
                {
                    title: "Gestion Utilisateurs",
                    icon: UserCog,
                    items: [
                        { title: "Enseignants", url: "/espace-employe/admin/enseignants", icon: Users },
                        { title: "Étudiants", url: "/espace-employe/admin/etudiants", icon: GraduationCap },
                    ],
                },
                {
                    title: "Structure Académique",
                    icon: School,
                    items: [
                        { title: "Départements", url: "/espace-employe/admin/departements", icon: Briefcase },
                        { title: "Filières", url: "/espace-employe/admin/filiere", icon: School },
                        { title: "Modules", url: "/espace-employe/admin/modules", icon: BookCopy },
                    ],
                },
                {
                    title: "Planification",
                    icon: CalendarCheck,
                    items: [
                        { title: "Blocs & Salles", url: "/espace-employe/admin/blocs", icon: Building },
                        { title: "Promotions", url: "/espace-employe/admin/promotions", icon: Star },
                        { title: "Emploi du temps", url: "/espace-employe/admin/emploi-du-temps", icon: CalendarClock },
                    ],
                },
            ]
        };
    }

    // Rôle Enseignant
    if (role === 'enseignant') {
        return {
            ...commonItems,
            navMain: [
                { title: "Tableau de bord", url: "/enseignant", icon: Home },
                { title: "Mon Emploi du Temps", url: "/enseignant/emploi-du-temps", icon: CalendarClock },
                { title: "Mes Modules", url: "/enseignant/modules", icon: BookMarked },
                { title: "Gestion des Notes", url: "/enseignant/notes", icon: NotebookText },
            ],
            navCollapsible: []
        };
    }
    
    // Rôle Étudiant (par défaut)
    return {
        ...commonItems,
        navMain: [
            { title: "Tableau de bord", url: "/etudiant", icon: Home },
            { title: "Mon Emploi du Temps", url: "/etudiant/emploi-du-temps", icon: CalendarClock },
            { title: "Mes Notes", url: "/etudiant/notes", icon: NotebookText },
            { title: "Mon Inscription", url: "/etudiant/inscription", icon: FileText },
        ],
        navCollapsible: []
    };
};

export function AppSidebar({ collapsible = true }) {
    const { user, loading } = useAuth();
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [openItems, setOpenItems] = useState({});

    const toggleCollapse = () => setIsCollapsed(!isCollapsed);
    const toggleItem = (title) => {
        setOpenItems(prev => ({ ...prev, [title]: !prev[title] }));
    };

    if (loading || !user) {
        return (
            <div className="flex items-center justify-center h-full w-64 border-r bg-background">
                <Loader2 className="animate-spin h-6 w-6 text-muted-foreground" />
            </div>
        );
    }

    const sidebarData = getSidebarData(user.role);

    return (
        <TooltipProvider>
            <div className={`flex flex-col h-full border-r bg-background ${isCollapsed ? 'w-16' : 'w-64'} transition-all duration-300`}>
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b">
                    {!isCollapsed && (
                        <Link to="/" className="flex items-center gap-2 overflow-hidden">
                            <ArrowUpCircle className="h-6 w-6" />
                            <span className="text-lg font-bold">UMI FS</span>
                        </Link>
                    )}
                    {collapsible && (
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={toggleCollapse}
                            className={isCollapsed ? 'mx-auto' : ''}
                        >
                            {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                        </Button>
                    )}
                </div>

                {/* Contenu principal */}
                <div className="flex-1 overflow-y-auto p-2">
                    <NavSection items={sidebarData.navMain} isCollapsed={isCollapsed} />

                    {sidebarData.navCollapsible.length > 0 && (
                        <>
                            <Separator className="my-2" />
                            {sidebarData.navCollapsible.map((section, index) => (
                                <NavCollapsibleSection
                                    key={index}
                                    section={section}
                                    isCollapsed={isCollapsed}
                                    isOpen={openItems[section.title]}
                                    toggleItem={() => toggleItem(section.title)}
                                />
                            ))}
                        </>
                    )}

                    <Separator className="my-2" />
                    <NavSection items={sidebarData.navSecondary} isCollapsed={isCollapsed} />
                </div>

                {/* Footer */}
                <div className="p-2 border-t">
                    <UserProfile user={user} isCollapsed={isCollapsed} />
                </div>
            </div>
        </TooltipProvider>
    );
}

// Composant pour les sections simples
function NavSection({ items, isCollapsed }) {
    return (
        <nav className="grid gap-1">
            {items.map((item, index) => (
                <NavItem key={index} item={item} isCollapsed={isCollapsed} />
            ))}
        </nav>
    );
}

// Composant pour une section dépliable
function NavCollapsibleSection({ section, isCollapsed, isOpen, toggleItem }) {
    if (isCollapsed) {
        return (
            <nav className="grid gap-1">
                {section.items.map((item, index) => (
                    <NavItem key={index} item={item} isCollapsed={isCollapsed} />
                ))}
            </nav>
        );
    }

    return (
        <div>
            <Button
                variant="ghost"
                className="w-full justify-start font-semibold"
                onClick={toggleItem}
            >
                <section.icon className="h-4 w-4" />
                <span className="ml-2 flex-1 text-left">{section.title}</span>
                <ChevronRight className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
            </Button>
            {isOpen && (
                <div className="ml-4 mt-1 grid gap-1">
                    {section.items.map((subItem, subIndex) => (
                        <NavItem key={subIndex} item={subItem} isCollapsed={isCollapsed} isSubItem />
                    ))}
                </div>
            )}
        </div>
    );
}

// Composant pour un lien de navigation individuel
function NavItem({ item, isCollapsed, isSubItem = false }) {
    const Icon = item.icon;

    if (isCollapsed) {
        return (
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button asChild variant="ghost" size="icon" className="w-full">
                        <Link to={item.url}>
                            <Icon className="h-4 w-4" />
                            <span className="sr-only">{item.title}</span>
                        </Link>
                    </Button>
                </TooltipTrigger>
                <TooltipContent side="right">
                    <p>{item.title}</p>
                </TooltipContent>
            </Tooltip>
        );
    }

    return (
        <Button asChild variant="ghost" className={`w-full justify-start ${isSubItem ? 'pl-8' : ''}`}>
            <Link to={item.url} className="flex items-center">
                <Icon className="h-4 w-4" />
                <span className="ml-2">{item.title}</span>
            </Link>
        </Button>
    );
}

// Composant pour le profil utilisateur
function UserProfile({ user, isCollapsed }) {
    const fallback = (user?.nom?.[0] || 'U') + (user?.prenom?.[0] || '');
    
    if (isCollapsed) {
        return (
            <Tooltip>
                <TooltipTrigger asChild>
                    <div className="flex justify-center">
                      <Avatar className="h-9 w-9">
                          <AvatarImage src={user.avatar} />
                          <AvatarFallback>{fallback}</AvatarFallback>
                      </Avatar>
                    </div>
                </TooltipTrigger>
                <TooltipContent side="right">
                    <p className="font-semibold">{user.nom} {user.prenom}</p>
                    <p className="text-muted-foreground">{user.email}</p>
                </TooltipContent>
            </Tooltip>
        );
    }

    return (
        <div className="flex items-center gap-3 p-2">
            <Avatar className="h-9 w-9">
                <AvatarImage src={user.avatar} />
                <AvatarFallback>{fallback}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
                <p className="truncate font-semibold text-sm">{user.nom} {user.prenom}</p>
                <p className="truncate text-xs text-muted-foreground">{user.email}</p>
            </div>
        </div>
    );
}