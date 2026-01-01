/**
 * Dashboard Layout Wrapper
 * Using official ShadCN Sidebar components
 */

'use client';

import { ReactNode } from 'react';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from './sidebar';
import { Navbar } from './navbar';

interface LayoutWrapperProps {
  children: ReactNode;
}

export function LayoutWrapper({ children }: LayoutWrapperProps) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-gray-50 overflow-x-hidden max-w-full">
        <Navbar />
        <main className="flex-1 p-6 bg-gray-50 w-full max-w-full overflow-x-hidden">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}

