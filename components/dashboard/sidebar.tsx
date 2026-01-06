/**
 * Dashboard Sidebar Component
 * Using official ShadCN Sidebar components with custom colors
 */

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRBAC } from '@/hooks/use-rbac';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Users,
  Shield,
  Settings,
  BarChart3,
  User as UserIcon,
  CheckSquare,
  ChevronRight,
  Building,
} from 'lucide-react';

interface NavItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: ('admin' | 'user')[];
}

const adminNavItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/admin',
    icon: LayoutDashboard,
    roles: ['admin'],
  },
    {
      title: 'Users',
      href: '/admin/users',
      icon: Users,
      roles: ['admin'],
    },
    {
      title: 'Employees',
      href: '/admin/employees',
      icon: Building,
      roles: ['admin'],
    },
  {
    title: 'Roles',
    href: '/admin/roles',
    icon: Shield,
    roles: ['admin'],
  },
  {
    title: 'Analytics',
    href: '/admin/analytics',
    icon: BarChart3,
    roles: ['admin'],
  },
  {
    title: 'Settings',
    href: '/admin/settings',
    icon: Settings,
    roles: ['admin'],
  },
];

const userNavItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/user',
    icon: LayoutDashboard,
    roles: ['user'],
  },
  {
    title: 'Profile',
    href: '/user/profile',
    icon: UserIcon,
    roles: ['user'],
  },
  {
    title: 'Tasks',
    href: '/user/tasks',
    icon: CheckSquare,
    roles: ['user'],
  },
  {
    title: 'Settings',
    href: '/user/settings',
    icon: Settings,
    roles: ['user'],
  },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { role, isLoading } = useRBAC();

  // Show loading state while auth is being checked
  if (isLoading || !role) {
    return (
      <Sidebar>
        <SidebarHeader className="h-16 flex items-center justify-center px-6 border-b border-sidebar-border">
          <h1
            className="font-semibold text-white"
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 600,
              fontSize: '30px',
              lineHeight: '100%',
              letterSpacing: '0px',
            }}
          >
            LOGO
          </h1>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton disabled className="rounded-none ml-0 mr-0 pl-2 pr-4">
                    <div className="w-5 h-5 animate-pulse bg-gray-700 rounded"></div>
                    <span className="animate-pulse">Loading...</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    );
  }

  // Get menu items based on role
  const navItems = role === 'admin' ? adminNavItems : userNavItems;

  return (
    <Sidebar>
      <SidebarHeader className="h-16 flex items-center justify-center px-6 border-b border-sidebar-border">
        <h1
          className="font-semibold text-white"
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
            fontSize: '30px',
            lineHeight: '100%',
            letterSpacing: '0px',
          }}
        >
          LOGO
        </h1>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup className="p-0">
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = 
                item.href === '/admin' || item.href === '/user'
                  ? pathname === item.href || pathname === item.href + '/'
                  : pathname === item.href || pathname.startsWith(item.href + '/');
                              return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={item.title}
                      className="rounded-none w-full ml-0 p-5 py-6"
                    >
                      <Link href={item.href}>
                        <Icon />
                        <span>{item.title}</span>
                        <ChevronRight className="ml-auto size-4 shrink-0" />
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
