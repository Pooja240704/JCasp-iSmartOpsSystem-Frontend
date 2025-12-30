/**
 * Admin Roles Management Page
 */

'use client';

import { RoleGuard } from '@/components/dashboard/role-guard';

export default function AdminRolesPage() {
  return (
    <RoleGuard allowedRoles={['admin']}>
      <div>
        <h1 className="text-3xl font-bold mb-6">Role Management</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Manage user roles. Permissions will be handled by the backend.
        </p>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <p className="text-gray-500 dark:text-gray-400">Role management interface will be implemented here.</p>
        </div>
      </div>
    </RoleGuard>
  );
}

