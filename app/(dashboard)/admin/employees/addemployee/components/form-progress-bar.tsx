/**
 * Form Progress Bar Component
 */

'use client';

import { Progress } from '@/components/ui/progress';
import { TOTAL_STEPS } from '../constants';

interface FormProgressBarProps {
  currentStep: number;
}

export function FormProgressBar({ currentStep }: FormProgressBarProps) {
  const progressPercentage = (currentStep / TOTAL_STEPS) * 100;
  const stepTitle = currentStep === 1 ? 'Basic Information' : 'Upload Documents';

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <div className="text-[22px] font-semibold text-gray-900 font-medium">
          {stepTitle}
        </div>
        <div className="text-[16px] font-light text-gray-600">
          Step {currentStep} of {TOTAL_STEPS}
        </div>
      </div>
      <Progress value={progressPercentage} className="h-3" />
    </div>
  );
}
