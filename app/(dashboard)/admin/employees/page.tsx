/**
 * Admin Employees Management Page
 */

'use client';

import { useState, useEffect, useCallback, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { RoleGuard } from '@/components/dashboard/role-guard';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Plus, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { getColumns, Employee } from "./columns"
import { DataTable } from "./data-table"
import employeesStub from "./empoloyeeStub.json"
import { employeesService, transformApiEmployeesToTableFormat } from '@/lib/services/employees.service';

export default function AdminEmployeesPage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [statusFilter, setStatusFilter] = useState('All');
  const [departmentFilter, setDepartmentFilter] = useState('All Departments');
  const [roleFilter, setRoleFilter] = useState('All Roles');

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;
  const [totalEntries, setTotalEntries] = useState(0);
  const totalPages = Math.ceil(totalEntries / itemsPerPage);

  const [data, setData] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Alert dialog state
  const [alertDialogOpen, setAlertDialogOpen] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  // Fetch employees data
  const fetchEmployees = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const skip = (currentPage - 1) * itemsPerPage;
      const apiEmployees = await employeesService.getEmployees({
        skip,
        limit: itemsPerPage
      });
      const transformedData = transformApiEmployeesToTableFormat(apiEmployees);

      // Sort by dateOfJoining in descending order (latest first)
      const sortedData = transformedData.sort((a, b) => {
        const dateA = new Date(a.dateOfJoining);
        const dateB = new Date(b.dateOfJoining);
        return dateB.getTime() - dateA.getTime(); // descending order
      });

      setData(sortedData);
      setTotalEntries(apiEmployees.length); // For now, assuming all data is returned
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch employees');
      // Fallback to stub data on error
      const sortedStubData = (employeesStub as Employee[]).sort((a, b) => {
        const dateA = new Date(a.dateOfJoining);
        const dateB = new Date(b.dateOfJoining);
        return dateB.getTime() - dateA.getTime(); // descending order
      });
      setData(sortedStubData);
      setTotalEntries(sortedStubData.length);
    } finally {
      setLoading(false);
    }
  }, [currentPage]);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  // Prefetch the add employee route on mount for instant navigation
  useEffect(() => {
    router.prefetch('/admin/employees/addemployee');
  }, [router]);

  // Optimized navigation handler with transition
  const handleAddEmployee = () => {
    startTransition(() => {
      router.push('/admin/employees/addemployee');
    });
  };

  const handleDelete = (employeeUniqueId: string) => {
    setEmployeeToDelete(employeeUniqueId);
    setDeleteError(null); // Reset error state
    setAlertDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!employeeToDelete) return;

    try {
      setDeletingId(employeeToDelete);
      setDeleteError(null); // Clear any previous errors
      await employeesService.deleteEmployee(employeeToDelete);
      // Refresh the data
      await fetchEmployees();
      toast.success('Employee deleted successfully');
      setAlertDialogOpen(false);
      setEmployeeToDelete(null);
    } catch (error) {
      console.error('Failed to delete employee:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to delete employee. Please try again.';
      setDeleteError(errorMessage);
    } finally {
      setDeletingId(null);
    }
  };

  const startEntry = (currentPage - 1) * itemsPerPage + 1;
  const endEntry = Math.min(currentPage * itemsPerPage, totalEntries);

  return (
    <RoleGuard allowedRoles={['admin']}>
      <div className="w-full min-w-0">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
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
          <div>
            <Button 
              className="bg-[#2563EB] text-base text-white hover:bg-[#2563EB]/90 rounded-[8px] py-[7px] px-[15px]"
              onClick={handleAddEmployee}
              onMouseEnter={() => router.prefetch('/admin/employees/addemployee')}
              disabled={isPending}
            >
              <Plus className="w-4 h-4" />
              {isPending ? 'Loading...' : 'Add Employee'}
            </Button>
          </div>
        </div>

        <div className=" rounded-md shadow-md overflow-auto h-[calc(100vh-250px)] custom-scrollbar">
            <div className="bg-white rounded-md min-w-max">
              {loading ? (
                <div className="flex items-center justify-center h-64">
                  <div className="text-gray-500">Loading employees...</div>
                </div>
              ) : error ? (
                <div className="flex items-center justify-center h-64">
                  <div className="text-red-500">Error: {error}</div>
                </div>
              ) : (
                <DataTable columns={getColumns({ onDelete: handleDelete })} data={data} />
              )}
            </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between mt-4 px-2 py-2 gap-2">
          <div className="text-sm text-gray-600">
            {`Showing data ${startEntry} to ${endEntry} of ${totalEntries} entries`}
          </div>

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

        <AlertDialog open={alertDialogOpen} onOpenChange={setAlertDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                {deleteError ? "Delete Failed" : "Are you absolutely sure?"}
              </AlertDialogTitle>
              <AlertDialogDescription>
                {deleteError ? (
                  <div className="text-red-600">
                    {deleteError}
                  </div>
                ) : (
                  <>
                    This action cannot be undone. This will permanently delete the employee
                    and remove all associated data from our servers.
                  </>
                )}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => {
                setAlertDialogOpen(false);
                setEmployeeToDelete(null);
                setDeleteError(null);
              }}>
                {deleteError ? "Close" : "Cancel"}
              </AlertDialogCancel>
              {!deleteError && (
                <AlertDialogAction
                  onClick={confirmDelete}
                  disabled={deletingId === employeeToDelete}
                  className="bg-red-600 hover:bg-red-700"
                >
                  {deletingId === employeeToDelete ? "Deleting..." : "Delete"}
                </AlertDialogAction>
              )}
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </RoleGuard>
  );
}