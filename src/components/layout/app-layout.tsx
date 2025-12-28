"use client";
import {
    BarChart3,
    Bell,
    Building2,
    CreditCard,
    FileText,
    Gavel,
    Globe,
    Home,
    LogOut,
    Menu,
    Moon,
    Settings,
    Shield,
    Sun,
    User,
    UserCheck,
    Users,
    Wrench
} from 'lucide-react';
import { ReactNode, useEffect, useState } from 'react';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from '../ui/sidebar';

interface AppLayoutProps {
  children: ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout?: () => void;
}

const navigation = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'properties', label: 'Properties', icon: Building2 },
  { id: 'tenants', label: 'Tenants', icon: Users },
  { id: 'leases', label: 'Leases', icon: FileText },
  { id: 'listings', label: 'Listings & Applications', icon: Globe },
  { id: 'payments', label: 'Payments', icon: CreditCard },
  { id: 'maintenance', label: 'Maintenance', icon: Wrench },
  { id: 'vendors', label: 'Vendor Marketplace', icon: UserCheck },
  { id: 'tenant-screening', label: 'Tenant Screening', icon: Shield },
  { id: 'compliance', label: 'Compliance', icon: Gavel },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'tenant-portal', label: 'Tenant Portal', icon: Globe },
  { id: 'subscription', label: 'Billing & Plans', icon: CreditCard },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function AppLayout({ children, currentPage, onNavigate, onLogout }: AppLayoutProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Initialize theme state from the DOM to avoid SSR/CSR mismatch
    if (typeof document !== 'undefined') {
      const hasDark = document.documentElement.classList.contains('dark');
      setIsDark(hasDark);
    }
  }, []);

  const toggleTheme = () => {
    setIsDark(prev => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      return next;
    });
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <Sidebar className="border-r border-border">
          <SidebarContent>
            <div className="px-6 py-4 border-b border-border">
                <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center">
                  <img src="/assets/Valtara_AI_Logo.svg" alt="Valtara AI logo" className="w-8 h-8 object-contain" />
                </div>
                <span className="font-semibold text-lg text-foreground">ValtRealtor</span>
              </div>
            </div>
            
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navigation.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton 
                        onClick={() => onNavigate(item.id)}
                        isActive={currentPage === item.id}
                        className="w-full justify-start gap-3 px-4 py-3 hover:bg-accent rounded-lg transition-colors"
                      >
                        <item.icon className="w-5 h-5" />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            
            {/* Logout Section at Bottom */}
            <div className="mt-auto border-t border-sidebar-border pt-4">
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton 
                    onClick={onLogout}
                    className="w-full justify-start gap-3 px-4 py-3 hover:bg-destructive/10 hover:text-destructive rounded-lg transition-colors text-muted-foreground"
                  >
                    <LogOut className="w-5 h-5" />
                    <span>Sign Out</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </div>
          </SidebarContent>
        </Sidebar>

        <div className="flex-1 flex flex-col">
          <header className="h-16 border-b border-border bg-background px-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="lg:hidden">
                <Menu className="w-5 h-5" />
              </SidebarTrigger>
              <div className="flex items-center gap-3">
                <img src="/assets/Valtara_AI_Logo.svg" alt="Valtara AI" className="w-6 h-6 object-contain" />
                <h1 className="font-semibold text-lg capitalize">{currentPage}</h1>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={toggleTheme}>
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>
              
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-4 h-4" />
                <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 text-xs bg-destructive">
                  3
                </Badge>
              </Button>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    className="relative h-8 w-8 rounded-full"
                  >
                    <Avatar className="w-8 h-8">
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuItem onClick={() => onNavigate('profile')} className="flex items-center">
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onNavigate('settings')} className="flex items-center">
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={onLogout} className="flex items-center text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Sign out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          <main className="flex-1 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}