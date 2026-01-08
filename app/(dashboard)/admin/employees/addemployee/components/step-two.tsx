/**
 * Step 2: Upload Documents
 */

'use client';

import { Control } from 'react-hook-form';
import { EmployeeFormData } from '../types';
import { DocumentUploadField } from './document-upload-field';

interface StepTwoProps {
  control: Control<EmployeeFormData>;
}

export function StepTwo({ control }: StepTwoProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <DocumentUploadField
        control={control}
        name="drivingLicense"
        label="Driving License"
        dialogTitle="Upload Driving License"
      />
      <DocumentUploadField
        control={control}
        name="skillCertification"
        label="Skill Certification"
        dialogTitle="Upload Skill Certification"
      />
      <DocumentUploadField
        control={control}
        name="birthCertificate"
        label="Birth Certificate"
        dialogTitle="Upload Birth Certificate"
      />
      <DocumentUploadField
        control={control}
        name="lastEmployerExperienceLetter"
        label="Last Employer Experience Letter"
        dialogTitle="Upload Last Employer Experience Letter"
      />
    </div>
  );
}
