/**
 * Admin Dashboard Home Page
 */

'use client';

import { RoleGuard } from '@/components/dashboard/role-guard';
import { Users, Shield, BarChart3, Settings,Mars } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  const dashboardCards = [
    {
      title: 'Users',
      description: 'Manage system users',
      href: '/admin/users',
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      title: 'Employees',
      description: 'Manage system employees',
      href: '/admin/employees',
      icon: Users,
      color: 'bg-green-500',
    },
    {
      title: 'Roles',
      description: 'Manage user roles',
      href: '/admin/roles',
      icon: Shield,
      color: 'bg-purple-500',
    },
    {
      title: 'Analytics',
      description: 'View system analytics',
      href: '/admin/analytics',
      icon: BarChart3,
      color: 'bg-green-500',
    },
    {
      title: 'Settings',
      description: 'System settings',
      href: '/admin/settings',
      icon: Settings,
      color: 'bg-orange-500',
    },
    {
      title: 'Gender',
      description : 'Manage Gender',
      href: '/admin/genders',
      icon: Mars,
      color: 'bg-green-500',
    },
  ];

  return (
    <RoleGuard allowedRoles={['admin']}>
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        Welcome to the admin dashboard. Manage users, roles, and system settings.
      </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
    </RoleGuard>
  );
}

