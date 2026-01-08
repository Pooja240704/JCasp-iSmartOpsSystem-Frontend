/**
 * Employee Form Types
 */

import { Employee } from '../columns';

export type EmployeeFormData = Omit<Employee, 'id' | 'imageUniqueId' | 'dateOfJoining'> & {
  imageUniqueId?: string;
  dateOfJoining?: Date | string;
  profileImage?: File;
  firstName?: string;
  lastName?: string;
  email?: string;
  drivingLicense?: File;
  skillCertification?: File;
  birthCertificate?: File;
  lastEmployerExperienceLetter?: File;
  performanceExpertise?: string;
};

export interface AddEmployeePageProps {
  forceEditMode?: boolean;
  employeeId?: string;
}
