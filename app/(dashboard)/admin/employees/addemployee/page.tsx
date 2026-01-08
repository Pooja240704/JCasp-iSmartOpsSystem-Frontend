/**
 * Add Employee Page - Two Step Form
 */

'use client';

import { RoleGuard } from '@/components/dashboard/role-guard';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { AddEmployeePageProps } from './types';
import { useEmployeeFormData } from './hooks/use-employee-form-data';
import { useEmployeeForm } from './hooks/use-employee-form';
import { StepOne } from './components/step-one';
import { StepTwo } from './components/step-two';
import { FormProgressBar } from './components/form-progress-bar';
import { FormErrorDisplay } from './components/form-error-display';
import { FormActions } from './components/form-actions';
import { TOTAL_STEPS } from './constants';

export default function AddEmployeePage({ forceEditMode = false, employeeId }: AddEmployeePageProps) {
  const router = useRouter();
  const formData = useEmployeeFormData();
  const {
    form,
    currentStep,
    isEditMode,
    isSubmitting,
    submitError,
    handleNext,
    handleBack,
    handleSubmit,
    setSubmitError,
  } = useEmployeeForm({ forceEditMode, employeeId });

  return (
    <RoleGuard allowedRoles={['admin']}>
      <div className="w-full min-w-0">
        <div className="flex items-center gap-4 mb-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push('/admin/employees')}
            className="h-8 w-8"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-base">Back</h1>
        </div>

        <div className="mb-4">
          <h2 className="text-2xl font-semibold text-gray-900">
            {isEditMode ? 'Update Employee' : 'Add New Employee'}
          </h2>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <Form {...form}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (currentStep === TOTAL_STEPS) {
                  handleSubmit(e);
                } else {
                  handleNext(e as any);
                }
              }}
              className="space-y-6"
            >
              <FormProgressBar currentStep={currentStep} />

              <FormErrorDisplay error={submitError} onDismiss={() => setSubmitError(null)} />

              {currentStep === 1 && (
                <StepOne
                  control={form.control}
                  genders={formData.genders}
                  gendersLoading={formData.gendersLoading}
                  employmentStatuses={formData.employmentStatuses}
                  employmentStatusesLoading={formData.employmentStatusesLoading}
                  departments={formData.departments}
                  departmentsLoading={formData.departmentsLoading}
                  roles={formData.roles}
                  rolesLoading={formData.rolesLoading}
                  reportToEmployees={formData.reportToEmployees}
                  reportToEmployeesLoading={formData.reportToEmployeesLoading}
                  serviceCategories={formData.serviceCategories}
                  serviceCategoriesLoading={formData.serviceCategoriesLoading}
                  performanceExpertises={formData.performanceExpertises}
                  performanceExpertisesLoading={formData.performanceExpertisesLoading}
                />
              )}

              {currentStep === 2 && <StepTwo control={form.control} />}

              <FormActions
                currentStep={currentStep}
                isSubmitting={isSubmitting}
                isEditMode={isEditMode}
                onBack={handleBack}
                onCancel={() => router.push('/admin/employees')}
                onNext={handleNext}
              />
            </form>
          </Form>
        </div>
      </div>
    </RoleGuard>
  );
}
