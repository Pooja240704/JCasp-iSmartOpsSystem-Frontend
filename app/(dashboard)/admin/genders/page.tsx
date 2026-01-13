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
import { getColumns, Gender } from './columns';
import { DataTable } from './data-table';
import { gendersService } from '@/lib/services/genders.service';

export default function AdminGenderPage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [statusFilter, setStatusFilter] = useState('All');

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;
  const [totalEntries, setTotalEntries] = useState(0);
  const totalPages = Math.ceil(totalEntries / itemsPerPage);

  const [data, setData] = useState<Gender[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [alertDialogOpen, setAlertDialogOpen] = useState(false);
  const [genderToDelete, setGenderToDelete] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchGenders = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      let genders = await gendersService.getGenders();

      if (statusFilter !== 'All') {
        genders = genders.filter(g => g.c_status_indi === (statusFilter === 'Active' ? 'A' : 'I'));
      }

      setData(genders);
      setTotalEntries(genders.length);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch genders');
      setData([]);
      setTotalEntries(0);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => { fetchGenders(); }, [fetchGenders]);

  const handleAddGender = () => {
    startTransition(() => { router.push('/admin/genders/addgender'); });
  };

  const handleDelete = (id: string) => {
    setGenderToDelete(id);
    setDeleteError(null);
    setAlertDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!genderToDelete) return;
    try {
      setDeletingId(genderToDelete);
      await gendersService.deleteGender(genderToDelete);
      toast.success('Gender deleted successfully');
      setAlertDialogOpen(false);
      setGenderToDelete(null);
      fetchGenders();
    } catch (error) {
      setDeleteError(error instanceof Error ? error.message : 'Failed to delete gender.');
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
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="justify-between">
                {statusFilter} <ChevronDown className="w-4 h-4 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setStatusFilter('All')}>All</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter('Active')}>Active</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter('Inactive')}>Inactive</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            className="bg-[#2563EB] text-base text-white hover:bg-[#2563EB]/90 rounded-[8px] py-[7px] px-[15px]"
            onClick={handleAddGender}
            onMouseEnter={() => router.prefetch('/admin/genders/addgender')}
            disabled={isPending}
          >
            <Plus className="w-4 h-4" /> {isPending ? 'Loading...' : 'Add Gender'}
          </Button>
        </div>

        <div className="rounded-md shadow-md overflow-auto h-[calc(100vh-250px)] custom-scrollbar">
          <div className="bg-white rounded-md min-w-max">
            {loading ? (
              <div className="flex items-center justify-center h-64 text-gray-500">
                Loading genders...
              </div>
            ) : error ? (
              <div className="flex items-center justify-center h-64 text-red-500">
                Error: {error}
              </div>
            ) : (
              <DataTable columns={getColumns({ onDelete: handleDelete })} data={data} />
            )}
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between mt-4 px-2 py-2 gap-2">
          <div className="text-sm text-gray-600">{`Showing data ${startEntry} to ${endEntry} of ${totalEntries} entries`}</div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => setCurrentPage(page => Math.max(1, page - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-sm px-2">{currentPage} / {totalPages}</span>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => setCurrentPage(page => Math.min(totalPages, page + 1))}
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <AlertDialog open={alertDialogOpen} onOpenChange={setAlertDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>{deleteError ? 'Delete Failed' : 'Are you absolutely sure?'}</AlertDialogTitle>
              <AlertDialogDescription>
                {deleteError ? deleteError : 'This action cannot be undone. It will permanently delete this gender.'}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel
                onClick={() => { setAlertDialogOpen(false); setGenderToDelete(null); setDeleteError(null); }}
              >
                {deleteError ? 'Close' : 'Cancel'}
              </AlertDialogCancel>
              {!deleteError && (
                <AlertDialogAction
                  onClick={confirmDelete}
                  disabled={deletingId === genderToDelete}
                  className="bg-red-600 hover:bg-red-700"
                >
                  {deletingId === genderToDelete ? 'Deleting...' : 'Delete'}
                </AlertDialogAction>
              )}
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </RoleGuard>
  );
}
