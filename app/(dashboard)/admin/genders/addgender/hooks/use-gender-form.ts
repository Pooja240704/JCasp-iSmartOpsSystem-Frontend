/**
 * Custom hook for gender form logic
 */

import { useState, useEffect } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { gendersService } from '@/lib/services/genders.service';

export interface GenderFormData {
  name: string;
  // status: 'A' | 'I';
  referenceDocument?: File;
  csvUpload?: File;
}

interface UseGenderFormProps {
  forceEditMode?: boolean;
  genderId?: string;
}

export function useGenderForm({ forceEditMode = false, genderId }: UseGenderFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingGenderId, setEditingGenderId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<GenderFormData>({
    defaultValues: { name: ''},
    mode: 'onChange',
  });

  const { handleSubmit, reset, trigger } = form;

  // Determine edit mode
  useEffect(() => {
    if (forceEditMode && genderId) {
      setIsEditMode(true);
      setEditingGenderId(genderId);
    } else {
      const editParam = searchParams.get('edit');
      if (editParam) {
        setIsEditMode(true);
        setEditingGenderId(editParam);
      }
    }
  }, [searchParams, forceEditMode, genderId]);

  // Fetch existing gender for editing
  useEffect(() => {
    if (isEditMode && editingGenderId) {
      const fetchGenderData = async () => {
        try {
          const genderData = await gendersService.getGenderById(editingGenderId);
          console.log(genderData);
          reset({
            name: genderData.v_gender_name,
            // status: genderData.c_status_indi === 'I' ? 'I' : 'A', // status handling
            // referenceDocument: undefined,
            // csvUpload: undefined,
          });
        } catch (error) {
          console.error('Failed to fetch gender data:', error);
          toast.error('Failed to load gender data for editing.');
        }
      };
  
      fetchGenderData();
    }
  }, [isEditMode, editingGenderId, reset]);
  
  // Submit function
  const onSubmit = async (data: GenderFormData) => {
    try {
      setIsSubmitting(true);
      setSubmitError(null);

      const apiData = {
        v_gender_name: data.name,
        // c_status_indi: data.status,
        // Add file uploads if your API supports it
      };

      if (isEditMode && editingGenderId) {
        await gendersService.updateGender(editingGenderId, apiData);
        toast.success('Gender updated successfully!');
      } else {
        await gendersService.createGender(apiData);
        toast.success('Gender created successfully!');
      }

      router.push('/admin/genders');
    } catch (error) {
      console.error('Failed to save gender:', error);
      setSubmitError('Failed to save gender. Please try again.');
      toast.error('Failed to save gender. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    form,
    isEditMode,
    isSubmitting,
    submitError,
    handleSubmit: handleSubmit(onSubmit),
    setSubmitError,
  };
}
