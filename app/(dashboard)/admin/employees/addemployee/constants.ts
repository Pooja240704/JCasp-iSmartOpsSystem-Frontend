/**
 * Employee Form Constants
 */

import { EmployeeFormData } from './types';

export const TOTAL_STEPS = 2;

export const STEP_1_FIELDS: (keyof EmployeeFormData)[] = [
  'employeeId',
  'employeeName',
  'firstName',
  'lastName',
  'email',
  'gender',
  'employementStatus',
  'department',
  'dateOfJoining',
  'role',
  'servicingCategory',
  'performanceExpertise',
  'status',
];

export const STEP_2_FIELDS: (keyof EmployeeFormData)[] = [
  // Documents are optional
];

export const FORM_DEFAULT_VALUES: Partial<EmployeeFormData> = {
  uniqueId: 'System Generated',
  employeeId: '',
  employeeName: '',
  gender: '',
  employementStatus: '',
  department: '',
  dateOfJoining: undefined,
  role: '',
  reportTo: '',
  servicingCategory: '',
  performanceExpertise: '',
  status: 'A',
  imageUniqueId: '',
  firstName: '',
  lastName: '',
  email: '',
  profileImage: undefined,
  drivingLicense: undefined,
  skillCertification: undefined,
  birthCertificate: undefined,
  lastEmployerExperienceLetter: undefined,
};
