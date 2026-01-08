/**
 * Custom hook for employee form logic
 */

import { useState, useEffect } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { employeesService } from '@/lib/services';
import type { CreateEmployeeApiRequest } from '@/lib/services/employees.service';
import { EmployeeFormData } from '../types';
import { FORM_DEFAULT_VALUES, STEP_1_FIELDS, STEP_2_FIELDS, TOTAL_STEPS } from '../constants';

interface UseEmployeeFormProps {
  forceEditMode?: boolean;
  employeeId?: string;
}

export function useEmployeeForm({ forceEditMode = false, employeeId }: UseEmployeeFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [currentStep, setCurrentStep] = useState(1);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingEmployeeUniqueId, setEditingEmployeeUniqueId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<EmployeeFormData>({
    defaultValues: FORM_DEFAULT_VALUES,
    mode: 'onChange',
  });

  const { handleSubmit, trigger } = form;

  // Check for edit mode on component mount
  useEffect(() => {
    if (forceEditMode && employeeId) {
      setIsEditMode(true);
      setEditingEmployeeUniqueId(employeeId);
    } else {
      const editParam = searchParams.get('edit');
      if (editParam) {
        setIsEditMode(true);
        setEditingEmployeeUniqueId(editParam);
      }
    }
  }, [searchParams, forceEditMode, employeeId]);

  // Fetch employee data when in edit mode
  useEffect(() => {
    if (isEditMode && editingEmployeeUniqueId) {
      const fetchEmployeeData = async () => {
        try {
          const employeeData = await employeesService.getEmployeeByIdApiFormat(editingEmployeeUniqueId);

          form.reset({
            uniqueId: employeeData.i_user_id || 'System Generated',
            employeeId: employeeData.v_employee_id,
            employeeName: `${employeeData.v_first_name} ${employeeData.v_last_name}`,
            gender: employeeData.i_gender_id,
            employementStatus: employeeData.i_employment_status,
            department: employeeData.i_department_id,
            dateOfJoining: new Date(employeeData.d_joining_date),
            role: employeeData.i_role_id,
            reportTo: employeeData.i_reports_to_id || '',
            servicingCategory: employeeData.i_servicing_category_id || '',
            performanceExpertise: employeeData.i_professional_expertise_id,
            status: employeeData.c_status_indi,
            imageUniqueId: '',
            firstName: employeeData.v_first_name,
            lastName: employeeData.v_last_name,
            email: employeeData.v_email_id,
            profileImage: undefined,
            drivingLicense: undefined,
            skillCertification: undefined,
            birthCertificate: undefined,
            lastEmployerExperienceLetter: undefined,
          });
        } catch (error) {
          console.error('Failed to fetch employee data for editing:', error);
        }
      };

      fetchEmployeeData();
    }
  }, [isEditMode, editingEmployeeUniqueId, form]);

  const handleNext = async (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();

    const fieldsToValidate = currentStep === 1 ? STEP_1_FIELDS : STEP_2_FIELDS;
    const isValid = await trigger(fieldsToValidate as any);

    if (isValid && currentStep < TOTAL_STEPS) {
      setCurrentStep(currentStep + 1);
    } else {
      // Scroll to first error if validation fails
      const firstError = Object.keys(form.formState.errors)[0];
      if (firstError) {
        const element = document.querySelector(`[name="${firstError}"]`);
        element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const onSubmit = async (data: EmployeeFormData) => {
    // Only submit if we're on the last step
    if (currentStep !== TOTAL_STEPS) {
      return;
    }

    // Validate all required fields before submission
    const allFields = [...STEP_1_FIELDS, ...STEP_2_FIELDS];
    const isValid = await trigger(allFields as any);

    if (!isValid) {
      return;
    }

    try {
      setIsSubmitting(true);
      setSubmitError(null);

      // Transform form data to API format
      const apiData: CreateEmployeeApiRequest = {
        v_employee_id: data.employeeId,
        v_email_id: data.email || '',
        v_first_name: data.firstName || '',
        v_last_name: data.lastName || '',
        i_gender_id: data.gender,
        i_employment_status: data.employementStatus,
        i_department_id: data.department,
        i_professional_expertise_id: data.performanceExpertise || '',
        i_servicing_category_id: data.servicingCategory,
        i_role_id: data.role,
        ...(data.reportTo && { i_reports_to_id: data.reportTo }),
        d_joining_date: data.dateOfJoining
          ? (data.dateOfJoining instanceof Date
              ? data.dateOfJoining.toISOString()
              : new Date(data.dateOfJoining).toISOString())
          : new Date().toISOString(),
        c_status_indi: data.status === 'A' ? 'A' : 'I',
      };

      if (isEditMode && editingEmployeeUniqueId) {
        await employeesService.updateEmployee(editingEmployeeUniqueId, apiData);
      } else {
        await employeesService.createEmployeeApi(apiData);
      }

      router.push('/admin/employees');
    } catch (error) {
      console.error(`Failed to ${isEditMode ? 'update' : 'create'} employee:`, error);

      let errorMessage = `Failed to ${isEditMode ? 'update' : 'create'} employee. Please try again.`;

      if (error instanceof Error) {
        if (error.message.includes('Email service is currently unavailable')) {
          errorMessage = 'Employee cannot be created at this time due to email service configuration issues. Please contact your system administrator to resolve the email service setup.';
        } else if (error.message.includes('Network error') || error.message.includes('Failed to fetch')) {
          errorMessage = 'Network connection error. Please check your internet connection and try again.';
        } else if (error.message.includes('Unauthorized') || error.message.includes('401')) {
          errorMessage = 'Your session has expired. Please log in again.';
        } else if (error.message.includes('Forbidden') || error.message.includes('403')) {
          errorMessage = 'You do not have permission to perform this action.';
        } else if (error.message.includes('Bad Request') || error.message.includes('400')) {
          errorMessage = 'Invalid data provided. Please check all required fields and try again.';
        } else if (error.message.includes('Not Found') || error.message.includes('404')) {
          errorMessage = 'The requested resource was not found. Please try again.';
        } else if (error.message.includes('Internal Server Error') || error.message.includes('500')) {
          errorMessage = 'A server error occurred. Please try again later or contact support.';
        }
      }

      setSubmitError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    form,
    currentStep,
    isEditMode,
    isSubmitting,
    submitError,
    handleNext,
    handleBack,
    handleSubmit: handleSubmit(onSubmit),
    setSubmitError,
  };
}
