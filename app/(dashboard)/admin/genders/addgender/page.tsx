'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { RoleGuard } from '@/components/dashboard/role-guard';
import { gendersService } from '@/lib/services/genders.service';

interface GenderFormData {
  name: string;
  // status: 'A' | 'I';
}

interface AddGenderPageProps {
  forceEditMode?: boolean;
  genderId?: string;
}

export default function AddGenderPage({ forceEditMode = false, genderId }: AddGenderPageProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [editingGenderId, setEditingGenderId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [genders, setGenders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const form = useForm<GenderFormData>({
    defaultValues: { name: ''},
    mode: 'onChange',
  });

  const { register, handleSubmit, reset, setValue } = form;

  // Fetch all genders
  const fetchGenders = async () => {
    try {
      setLoading(true);
      const data = await gendersService.getGenders({ skip: 0, limit: 100 });
      setGenders(data);
    } catch (error) {
      console.error('Failed to fetch genders', error);
      toast.error('Failed to fetch genders.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGenders();

    // Handle edit mode via props or query param
    let editId = genderId || searchParams.get('edit');
    if (forceEditMode && editId) {
      setEditingGenderId(editId);
      fetchGenderForEdit(editId);
    }
  }, [forceEditMode, genderId, searchParams]);

  // Fetch single gender for editing
  const fetchGenderForEdit = async (id: string) => {
    try {
      console.log("fgd",id);
      const gender = await gendersService.getGenderById(id);
      console.log("saa",gender);
      reset({
        name: gender.v_gender_name,
        // status: gender.c_status_indi === 'I' ? 'I' : 'A', // ensure correct type
      });
      setEditingGenderId(id);
    } catch (error) {
      console.error('Failed to fetch gender for edit:', error);
      toast.error('Failed to load gender data for editing.');
    }
  };

  // Handle form submit
  const onSubmit = async (data: GenderFormData) => {
    try {
      setIsSubmitting(true);
      
      const apiData = {
        v_gender_name: data.name,
        // c_status_indi: data.status,
      };
  
      if (editingGenderId) {
        // EDIT mode
        console.log("ffd",editingGenderId);
        await gendersService.updateGender(editingGenderId, apiData); // Update
        console.log("dfsd");
        toast.success('Gender updated successfully!');
      } else {
        // ADD mode (no editingGenderId)
        await gendersService.createGender(apiData); // Create
        toast.success('Gender created successfully!');
      }
  
      // Reset after submit
      reset({ name: ''});
      setEditingGenderId(null); // Clear edit mode
      fetchGenders(); // Refresh gender list
    } catch (error) {
      console.error('Error creating/updating gender', error);
      toast.error('Failed to save gender. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
  

  const handleEdit = (gender: any) => {
    setEditingGenderId(gender.i_gender_id); // Set the ID to enter edit mode
    reset({
      name: gender.v_gender_name,
      // status: gender.c_status_indi === 'I' ? 'I' : 'A', // Set gender status
    });
  };
  
  return (
    <RoleGuard allowedRoles={['admin']}>
      <div className="w-full min-w-0 p-6 bg-white rounded-lg shadow-md">
        <div className="flex items-center gap-4 mb-4">
          <Button variant="ghost" size="icon" onClick={() => router.push('/admin/genders')}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-semibold">
            {editingGenderId ? 'Edit Gender' : 'Add Gender'}
          </h1>
        </div>

        {/* Gender Form */}
        <Form {...form}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mb-6">
            <div className="flex flex-col space-y-2">
              <label htmlFor="name" className="font-medium">Gender Name</label>
              <input
                {...register('name', { required: true })}
                type="text"
                placeholder="Enter gender name"
                className="border rounded px-3 py-2"
              />
            </div>

            <div className="flex flex-col space-y-2">
              <label htmlFor="status" className="font-medium">Status</label>
              {/* <select {...register('status')} className="border rounded px-3 py-2">
                <option value="A">Active</option>
                <option value="I">Inactive</option>
              </select> */}
            </div>

            <Button type="submit" disabled={isSubmitting}>
              {editingGenderId ? 'Update Gender' : 'Add Gender'}
            </Button>
          </form>
        </Form>

        {/* Gender Table */}
        <h2 className="text-xl font-semibold mb-2">Existing Genders</h2>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <table className="w-full table-auto border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="border px-4 py-2">Gender Name</th>
                <th className="border px-4 py-2">ID</th>
                <th className="border px-4 py-2">Status</th>
                <th className="border px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {genders.map((gender) => (
                <tr key={gender.i_gender_id} className="hover:bg-gray-50">
                  <td className="border px-4 py-2">{gender.v_gender_name}</td>
                  <td className="border px-4 py-2">{gender.i_gender_id}</td>
                  <td className="border px-4 py-2">{gender.c_status_indi === 'I' ? 'Inactive' : 'Active'}</td>
                  <td className="border px-4 py-2">
                    <Button size="sm" variant="outline" onClick={() => handleEdit(gender)}>
                      Edit
                    </Button>
                  </td>
                </tr>
              ))}
              {genders.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center py-4">
                    No genders found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </RoleGuard>
  );
}
