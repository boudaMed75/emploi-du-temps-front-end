import { useState , useEffect } from 'react';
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
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { AppSidebar } from './SideBarr';

import LogoutDialog from './global/LogoutDialog';
import { useAuth } from '../features/auth/authProvider';
import { getSidebarData } from '../lib/sideBaeData';
import { Separator } from '@/components/ui/separator';
import {Link, useNavigate , useLocation } from 'react-router-dom';
import logo from "../data/logo.png";



export function DashboardLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  
// Dans votre composant DashboardLayout
const [sidebarData, setSidebarData] = useState(null);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const toggleMobileSidebar = () => setMobileSidebarOpen(!mobileSidebarOpen);

  
  const { user, role, loading } = useAuth();
  // if (loading || !user) {
  //   return (
  //     <div className="flex items-center justify-center h-full w-64 border-r bg-background">
  //       <Loader2 className="animate-spin h-6 w-6 text-muted-foreground" />
  //     </div>
  //   );
  // }


  const navigate = useNavigate();

  const location = useLocation();
  
  const [isCollapsed, setIsCollapsed] = useState(false);
    const [openItems, setOpenItems] = useState({});
    const toggleCollapse = () => setIsCollapsed(!isCollapsed);
    const toggleItem = (title) => {
      setOpenItems(prev => ({
        ...prev,
        [title]: !prev[title]
      }));
    };



// Charger les données une seule fois au montage ou quand le rôle change
useEffect(() => {
  // Role-based sidebar data

  if (user) {
    setSidebarData(getSidebarData(user.role));
  }
}, [user]); 



  
  // Fermer la sidebar mobile quand la location change
  useEffect(() => {
    setMobileSidebarOpen(false);
  }, [location]);



  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Sidebar - Desktop */}


      <div className="hidden md:block">
      <AppSidebar collapsible />

      </div>
      
     
     
{mobileSidebarOpen && (
  <div className="fixed inset-0 z-40 md:hidden">
    <div
      className="fixed inset-0 bg-black/50"
      onClick={toggleMobileSidebar}
    />
    <div className="fixed inset-y-0 left-0 w-64 bg-white border-r">
      <div className="flex items-center justify-between p-4 border-b">
        <h1 className="text-xl font-bold">Acme Inc</h1>
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleMobileSidebar}
          className="hover:bg-gray-100"
        >
          <X className="h-5 w-5" />
        </Button>
      </div>
      <nav className="flex-1 overflow-y-auto">

      <NavSection 
          items={sidebarData.navMain} 
          isCollapsed={isCollapsed} 
          className="mb-4"
        />

       {sidebarData.navCollapsible.length > 0 && (
                 <>
                 
                   <Separator className="my-4" />
                   {sidebarData.navCollapsible.map((section, index) => (
                     <NavCollapsibleSection 
                       key={index}
                       items={[section]} 
                      isCollapsed={isCollapsed}
                       openItems={openItems}
                       toggleItem={toggleItem}
                     />
                   ))}
                 </>
               )}

<Separator className="my-4" />

<NavSection 
  items={sidebarData.navSecondary} 
  isCollapsed={isCollapsed} 
  className="mb-4"
/>
      </nav>
    </div>
  </div>
)}

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b">
          <div className="flex items-center justify-between h-16 px-4">
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleMobileSidebar}
                className="md:hidden hover:bg-gray-100"
              >
                <Menu className="h-5 w-5" />
              </Button>
              <img src={logo} alt="" style={{ height: '64px', width: '200px' }} />
              <h2 className="text-lg font-semibold ml-2"></h2>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="hover:bg-gray-100">
                <Bell className="h-5 w-5" />
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative h-8 w-8 rounded-full"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/avatars/01.png" alt="User" />
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                  <LogoutDialog />
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50 p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

// Composant pour les sections collapsibles
function NavCollapsibleSection({ items, isCollapsed, openItems, toggleItem }) {
  return (
    <div>
      {items.map((item, index) => (
        <div key={index} className="mb-2">
          <Button
            variant="ghost"
            className={`w-full justify-start ${item.isActive ? 'bg-accent' : ''}`}
            onClick={() => toggleItem(item.title)}
          >
            <item.icon className="h-4 w-4" />
            {!isCollapsed && (
              <>
                <span className="ml-2">{item.title}</span>
                <ChevronDown className={`ml-auto h-4 w-4 transition-transform ${openItems[item.title] ? 'rotate-180' : ''}`} />
              </>
            )}
          </Button>
          
          {!isCollapsed && openItems[item.title] && item.items && (
            <div className="ml-8 mt-1 space-y-1">
              {item.items.map((subItem, subIndex) => (
                <NavItem 
                  key={subIndex}
                  item={subItem}
                  isCollapsed={isCollapsed}
                  isSubItem
                />
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// Composant pour les items simples
function NavSection({ items, isCollapsed, className }) {
  return (
    <div className={className}>
      {items.map((item, index) => (
        <NavItem 
          key={index}
          item={item}
          isCollapsed={isCollapsed}
        />
      ))}
    </div>
  );
}

// Composant pour un item individuel (maintenant cliquable)
function NavItem({ item, isCollapsed, isSubItem = false }) {
  const Icon = item.icon;
  
  if (isCollapsed) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <Button asChild variant="ghost" size="icon" className="w-full">
            <Link to={item.url}>
              <Icon className="h-4 w-4" />
            </Link>
          </Button>
        </TooltipTrigger>
        <TooltipContent side="right">
          <p>{item.title || item.name}</p>
        </TooltipContent>
      </Tooltip>
    );
  }

  return (
    <Button asChild variant="ghost" className={`w-full justify-start ${isSubItem ? 'pl-4' : ''}`}>
      <Link to={item.url} className="flex items-center">
        {Icon && <Icon className="h-4 w-4" />}
        <span className="ml-2">{item.title || item.name}</span>
      </Link>
    </Button>
  );
}
