/**
 * User Tasks Page
 */

'use client';

import { RoleGuard } from '@/components/dashboard/role-guard';

export default function UserTasksPage() {
  return (
    <RoleGuard allowedRoles={['user', 'admin']}>
      <div>
        <h1 className="text-3xl font-bold mb-6">My Tasks</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Manage your assigned tasks and track your progress.
        </p>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <p className="text-gray-500 dark:text-gray-400">Task management interface will be implemented here.</p>
        </div>
      </div>
    </RoleGuard>
  );
}

