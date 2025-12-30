/**
 * User Dashboard Home Page
 */

'use client';

import { RoleGuard } from '@/components/dashboard/role-guard';
import { useAuth } from '@/hooks/use-auth';
import { User as UserIcon, CheckSquare, Settings } from 'lucide-react';
import Link from 'next/link';

export default function UserDashboard() {
  const { user } = useAuth();

  const dashboardCards = [
    {
      title: 'Profile',
      description: 'View and edit your profile',
      href: '/user/profile',
      icon: UserIcon,
      color: 'bg-blue-500',
    },
    {
      title: 'Tasks',
      description: 'Manage your tasks',
      href: '/user/tasks',
      icon: CheckSquare,
      color: 'bg-green-500',
    },
    {
      title: 'Settings',
      description: 'Account settings',
      href: '/user/settings',
      icon: Settings,
      color: 'bg-orange-500',
    },
  ];

  return (
    <RoleGuard allowedRoles={['user', 'admin']}>
      <div>
        <h1 className="text-3xl font-bold mb-6">
          Welcome, {user?.name || 'User'}!
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          This is your personal dashboard. Manage your profile, tasks, and settings.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dashboardCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className={`${card.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {card.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </RoleGuard>
  );
}

