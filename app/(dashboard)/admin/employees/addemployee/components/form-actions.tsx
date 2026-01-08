/**
 * Form Actions Component
 */

'use client';

import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { TOTAL_STEPS } from '../constants';

interface FormActionsProps {
  currentStep: number;
  isSubmitting: boolean;
  isEditMode: boolean;
  onBack: () => void;
  onCancel: () => void;
  onNext: () => void;
}

export function FormActions({
  currentStep,
  isSubmitting,
  isEditMode,
  onBack,
  onCancel,
  onNext,
}: FormActionsProps) {
  return (
    <div className="flex items-center justify-end pt-4 border-t">
      <div className="flex items-center gap-4">
        {currentStep > 1 && (
          <Button
            type="button"
            variant="outline"
            onClick={onBack}
          >
            Back
          </Button>
        )}
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
        >
          Cancel
        </Button>
        {currentStep < TOTAL_STEPS ? (
          <Button
            type="button"
            onClick={onNext}
            className="bg-[#2563EB] text-white hover:bg-[#2563EB]/90 rounded-[8px] py-[7px] px-[15px]"
          >
            Next
          </Button>
        ) : (
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-[#2563EB] text-white hover:bg-[#2563EB]/90 rounded-[8px] py-[7px] px-[15px]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin h-4 w-4 mr-2" />
                {isEditMode ? 'Updating...' : 'Adding...'}
              </>
            ) : (
              isEditMode ? 'Update Employee' : 'Add Employee'
            )}
          </Button>
        )}
      </div>
    </div>
  );
}
