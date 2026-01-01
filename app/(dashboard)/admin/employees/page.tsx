/**
 * Admin Employees Management Page
 */

'use client';

import { useState } from 'react';
import { RoleGuard } from '@/components/dashboard/role-guard';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Plus, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { columns, Employee } from "./columns"
import { DataTable } from "./data-table"
import employeesStub from "./empoloyeeStub.json"

export default function AdminEmployeesPage() {
  const [statusFilter, setStatusFilter] = useState('All');
  const [departmentFilter, setDepartmentFilter] = useState('All Departments');
  const [roleFilter, setRoleFilter] = useState('All Roles');
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;
  const totalEntries = 150; // TODO: get from actual data
  const totalPages = Math.ceil(totalEntries / itemsPerPage);

  // Mock data -- in actual scenario, you'd slice/filter real data for pagination
  const data = employeesStub as Employee[];

  // Calculate pagination text
  const startEntry = (currentPage - 1) * itemsPerPage + 1;
  const endEntry = Math.min(currentPage * itemsPerPage, totalEntries);

  return (
    <RoleGuard allowedRoles={['admin']}>
      <div className="w-full min-w-0">
        {/* Top row with all filters on the left and Add Employee button on the right */}
        <div className="flex items-center justify-between mb-6">
          {/* All Filters (left) */}
          <div className="flex items-center gap-4">
            {/* Status Filter */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className=" justify-between">
                  {statusFilter}
                  <ChevronDown className="w-4 h-4 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setStatusFilter('All')}>
                  All
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter('Active')}>
                  Active
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter('Inactive')}>
                  Inactive
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Department Filter */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className=" justify-between">
                  {departmentFilter}
                  <ChevronDown className="w-4 h-4 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setDepartmentFilter('All Departments')}>
                  All Departments
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setDepartmentFilter('Sales')}>
                  Sales
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setDepartmentFilter('HR')}>
                  HR
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setDepartmentFilter('Engineering')}>
                  Engineering
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Role Filter */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className=" justify-between">
                  {roleFilter}
                  <ChevronDown className="w-4 h-4 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setRoleFilter('All Roles')}>
                  All Roles
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setRoleFilter('Manager')}>
                  Manager
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setRoleFilter('Employee')}>
                  Employee
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setRoleFilter('Admin')}>
                  Admin
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          {/* Action Button (right) */}
          <div>
            <Button 
              className="bg-[#2563EB] text-base text-white hover:bg-[#2563EB]/90 rounded-[8px] py-[7px] px-[15px]"
            >
              <Plus className="w-4 h-4" />
              Add Employee
            </Button>
          </div>
        </div>

        <div className="bg-white rounded-md shadow-md overflow-auto h-[calc(100vh-250px)]">
            <DataTable columns={columns} data={data} />
        </div>

        {/* Entry summary and pagination controls */}
        <div className="flex flex-col md:flex-row items-center justify-between mt-4 px-2 py-2 gap-2">
          {/* Left side: showing entries info */}
          <div className="text-sm text-gray-600">
            {`Showing data ${startEntry} to ${endEntry} of ${totalEntries} entries`}
          </div>

          {/* Right side: pagination */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              disabled={currentPage === 1}
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>

            {/* Page indicator */}
            <span className="text-sm px-2">
              {currentPage} / {totalPages}
            </span>

            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
              disabled={currentPage === totalPages}
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </RoleGuard>
  );
}