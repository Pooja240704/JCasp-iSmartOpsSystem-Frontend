/**
 * User Profile Page
 */

'use client';

import { RoleGuard } from '@/components/dashboard/role-guard';
import { useAuth } from '@/hooks/use-auth';

export default function UserProfilePage() {
  const { user } = useAuth();

  return (
    <RoleGuard allowedRoles={['user', 'admin']}>
      <div>
        <h1 className="text-3xl font-bold mb-6">My Profile</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          View and manage your profile information.
        </p>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          {user && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Name</label>
                <p className="text-lg dark:text-white">{user.name}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Email</label>
                <p className="text-lg dark:text-white">{user.email}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Role</label>
                <p className="text-lg capitalize dark:text-white">{user.role}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </RoleGuard>
  );
}

