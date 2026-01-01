/**
 * Dashboard Navbar Component
 */

'use client';

import { useAuth } from '@/hooks/use-auth';
import { useRBAC } from '@/hooks/use-rbac';
import { useRouter, usePathname } from 'next/navigation';
import { LogOut, User as UserIcon, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { SidebarTrigger } from '@/components/ui/sidebar';

interface NavItem {
  title: string;
  href: string;
  roles: ('admin' | 'user')[];
  displayTitle?: string; // Optional display title for navbar
}

const adminNavItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/admin',
    roles: ['admin'],
    displayTitle: 'Admin Dashboard', // Custom title for navbar
  },
  {
    title: 'Users',
    href: '/admin/users',
    roles: ['admin'],
    displayTitle: 'User Management', // Custom title for navbar
  },
  {
    title: 'Employees',
    href: '/admin/employees',
    roles: ['admin'],
    displayTitle: 'Employee Management', // Custom title for navbar
  },
  {
    title: 'Roles',
    href: '/admin/roles',
    roles: ['admin'],
    displayTitle: 'Role Management', // Custom title for navbar
  },
  {
    title: 'Analytics',
    href: '/admin/analytics',
    roles: ['admin'],
    displayTitle: 'Analytics', // Custom title for navbar
  },
  {
    title: 'Settings',
    href: '/admin/settings',
    roles: ['admin'],
    displayTitle: 'Settings', // Custom title for navbar
  },
];

const userNavItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/user',
    roles: ['user'],
    displayTitle: 'User Dashboard', // Custom title for navbar
  },
  {
    title: 'Profile',
    href: '/user/profile',
    roles: ['user'],
    displayTitle: 'Profile', // Custom title for navbar
  },
  {
    title: 'Tasks',
    href: '/user/tasks',
    roles: ['user'],
    displayTitle: 'Tasks', // Custom title for navbar
  },
  {
    title: 'Settings',
    href: '/user/settings',
    roles: ['user'],
    displayTitle: 'Settings', // Custom title for navbar
  },
];

export function Navbar() {
  const { user, logout, isLoading } = useAuth();
  const { role, isLoading: rbacLoading } = useRBAC();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  // Get the active menu item title based on current pathname
  const getActiveTitle = (): string => {
    if (!role) return 'Security Dashboard';
    
    const navItems = role === 'admin' ? adminNavItems : userNavItems;
    
    // Find the active item using the same logic as sidebar
    const activeItem = navItems.find((item) => {
      if (item.href === '/admin' || item.href === '/user') {
        return pathname === item.href || pathname === item.href + '/';
      }
      return pathname === item.href || pathname.startsWith(item.href + '/');
    });

    // Use displayTitle if available, otherwise use title
    return activeItem?.displayTitle || activeItem?.title || 'Security Dashboard';
  };

  // Show loading state in navbar while auth is loading
  if (isLoading || rbacLoading || !role) {
    return (
      <nav className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-semibold">Security Dashboard</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 animate-pulse bg-gray-300 rounded"></div>
            <div className="text-sm">
              <div className="h-4 w-20 bg-gray-200 rounded animate-pulse mb-1"></div>
              <div className="h-3 w-16 bg-gray-200 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="h-16 bg-white border-b border-gray-200 px-4 md:px-6 flex items-center justify-between overflow-x-hidden max-w-full">
      <div className="flex items-center gap-2 md:gap-4 min-w-0 flex-1">
        <SidebarTrigger />
        <h1 className="text-lg md:text-xl font-semibold truncate">{getActiveTitle()}</h1>
      </div>
      <div className="flex items-center gap-2 md:gap-4 flex-shrink-0">
        {/* Search Bar */}
        <div className="relative hidden md:block w-[300px] max-w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            type="search"
            placeholder="Search..."
            className="pl-9 w-full"
          />
        </div>

        {/* User Info and Dropdown */}
        <div className="flex items-center gap-2 flex-shrink-0">          
          {/* User Icon Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-gray-200 hover:bg-gray-300"
              >
                <UserIcon className="w-5 h-5 text-black " />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">{user?.name || 'User'}</p>
                  <p className="text-xs text-gray-500 capitalize">
                    {role}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
}