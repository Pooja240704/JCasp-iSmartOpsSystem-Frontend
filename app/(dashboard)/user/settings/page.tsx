/**
 * User Settings Page
 */

'use client';

import { RoleGuard } from '@/components/dashboard/role-guard';

export default function UserSettingsPage() {
  return (
    <RoleGuard allowedRoles={['user', 'admin']}>
      <div>
        <h1 className="text-3xl font-bold mb-6">Account Settings</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Manage your account preferences and settings.
        </p>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <p className="text-gray-500 dark:text-gray-400">Settings interface will be implemented here.</p>
        </div>
      </div>
    </RoleGuard>
  );
}

