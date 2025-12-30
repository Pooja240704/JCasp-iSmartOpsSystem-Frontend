/**
 * Admin Analytics Page
 */

'use client';

import { RoleGuard } from '@/components/dashboard/role-guard';

export default function AdminAnalyticsPage() {
  return (
    <RoleGuard allowedRoles={['admin']}>
      <div>
        <h1 className="text-3xl font-bold mb-6">Analytics</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          View system-wide analytics and reports.
        </p>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <p className="text-gray-500 dark:text-gray-400">Analytics dashboard will be implemented here.</p>
        </div>
      </div>
    </RoleGuard>
  );
}

