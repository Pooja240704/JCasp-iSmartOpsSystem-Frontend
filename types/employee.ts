/**
 * Employee-related types
 */

export interface EmploymentStatus {
  i_employment_status: string;
  v_status_name: string;
  i_modify_by?: string | null;
  d_modify_on?: string | null;
  c_status_flag?: string | null;
  c_status_indi?: string | null;
}

export interface Employee {
  id: number;
  imageUniqueId: string;
  uniqueId: string;
  employeeId: string;
  employeeName: string;
  gender: string;
  employementStatus: string;
  employeeStatus?: string;
  department: string;
  dateOfJoining: string;
  role: string;
  reportTo: string;
  servicingCategory: string;
  status: string;
  action?: string;
}
