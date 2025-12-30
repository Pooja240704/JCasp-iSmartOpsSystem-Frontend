/**
 * Dashboard Layout - Shared layout for all dashboard routes
 */

import { LayoutWrapper } from '@/components/dashboard/layout-wrapper';
import { RoleGuard } from '@/components/dashboard/role-guard';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RoleGuard>
      <LayoutWrapper>{children}</LayoutWrapper>
    </RoleGuard>
  );
}

