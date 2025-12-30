/**
 * Dashboard Navbar Component
 */

'use client';

import { useAuth } from '@/hooks/use-auth';
import { useRBAC } from '@/hooks/use-rbac';
import { useRouter } from 'next/navigation';
import { LogOut, User as UserIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';

export function Navbar() {
  const { user, logout, isLoading } = useAuth();
  const { role, isLoading: rbacLoading } = useRBAC();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push('/login');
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
    <nav className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <h1 className="text-xl font-semibold">Security Dashboard</h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <UserIcon className="w-5 h-5 text-gray-600" />
          <div className="text-sm">
            <p className="font-medium">{user?.name || 'User'}</p>
            <p className="text-xs text-gray-500 capitalize">
              {role}
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleLogout}
          className="flex items-center gap-2"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
      </div>
    </nav>
  );
}

