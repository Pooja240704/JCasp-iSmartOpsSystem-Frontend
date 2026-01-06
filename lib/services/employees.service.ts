/**
 * Employees API Service
 */

import { httpClient } from './http-client';
import { API_ENDPOINTS, ApiResponse, PaginatedResponse, PaginationParams } from './api-config';
import { EmploymentStatus } from '../../types/employee';

export interface ApiEmployee {
  v_employee_id: string;
  v_email_id: string;
  v_first_name: string;
  v_last_name: string;
  i_gender_id: string;
  i_employment_status: string;
  i_department_id: string;
  i_professional_expertise_id: string;
  i_servicing_category_id: string | null;
  i_role_id: string;
  i_reports_to_id: string | null;
  d_joining_date: string;
  c_status_indi: string;
  i_user_id: string;
  i_modify_by: string | null;
  d_modify_on: string;
  v_gender_name: string;
  v_status_name: string;
  v_department_name: string;
  v_expertise_name: string;
  v_service_category_name: string | null;
  v_role_name: string;
  v_reports_to_name: string | null;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone?: string;
  department?: string;
  position?: string;
  salary?: number;
  hireDate?: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

export interface CreateEmployeeRequest extends Record<string, unknown> {
  name: string;
  email: string;
  phone?: string;
  department?: string;
  position?: string;
  salary?: number;
  hireDate?: string;
}

/**
 * API request interface for creating employees (matches backend API)
 */
export interface CreateEmployeeApiRequest extends Record<string, unknown> {
  v_employee_id: string;
  v_email_id: string;
  v_first_name: string;
  v_last_name: string;
  i_gender_id: string;
  i_employment_status: string;
  i_department_id: string;
  i_professional_expertise_id: string;
  i_servicing_category_id: string;
  i_role_id: string;
  i_reports_to_id?: string; // Optional field
  d_joining_date: string;
  c_status_indi: string;
}

export interface UpdateEmployeeRequest extends Partial<CreateEmployeeRequest> {
  status?: 'active' | 'inactive';
}

/**
 * Report To Employee interface (for dropdown selection)
 */
export interface ReportToEmployee {
  i_user_id: string;
  v_employee_id: string;
  v_first_name: string;
  v_last_name: string;
  v_role_name: string;
  v_department_name: string;
}

/**
 * Employees Service
 */
export class EmployeesService {
  /**
   * Get all employees with pagination and filters
   */
  async getEmployees(params?: { skip?: number; limit?: number }): Promise<ApiEmployee[]> {
    const response = await httpClient.get<ApiEmployee[]>(
      API_ENDPOINTS.employees.list,
      params
    );

    // Handle raw array response (employees API returns array directly)
    if (Array.isArray(response)) {
      return response;
    }

    // Fallback for standard wrapped response format
    if (response.success && response.data && Array.isArray(response.data)) {
      return response.data;
    }

    throw new Error('Failed to fetch employees');
  }

  /**
   * Get employee by ID
   */
  async getEmployeeById(id: string): Promise<Employee> {
    const response = await httpClient.get<Employee>(
      API_ENDPOINTS.employees.getById(id)
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to fetch employee');
    }

    return response.data;
  }

  /**
   * Get employee by ID (API format)
   */
  async getEmployeeByIdApiFormat(id: string): Promise<ApiEmployee> {
    const response = await httpClient.get<ApiEmployee>(
      API_ENDPOINTS.employees.getById(id)
    );

    // This endpoint returns data directly, not wrapped in ApiResponse format
    // Check if response has the expected structure or is the direct data
    if (response && typeof response === 'object') {
      // If it has success/data structure, unwrap it
      if ('success' in response && 'data' in response) {
        const apiResponse = response as ApiResponse<ApiEmployee>;
        if (!apiResponse.success || !apiResponse.data) {
          throw new Error(apiResponse.message || 'Failed to fetch employee');
        }
        return apiResponse.data;
      }
      // If it's direct data (like this endpoint), return it directly
      // TypeScript can't narrow this properly, so we cast through unknown first
      return response as unknown as ApiEmployee;
    }

    throw new Error('Invalid response format');
  }

  /**
   * Create new employee
   */
  async createEmployee(data: CreateEmployeeRequest): Promise<Employee> {
    const response = await httpClient.post<Employee>(
      API_ENDPOINTS.employees.create,
      data
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to create employee');
    }

    return response.data;
  }

  /**
   * Create new employee using the backend API format
   */
  async createEmployeeApi(data: CreateEmployeeApiRequest): Promise<ApiEmployee> {
    const response = await httpClient.post(
      API_ENDPOINTS.employees.create,
      data
    ) as unknown;

    // The API returns the created employee data directly (not wrapped)
    if (response && typeof response === 'object' && response !== null && 'v_employee_id' in response) {
      return response as ApiEmployee;
    }

    // Fallback for standard wrapped response format
    if (response && typeof response === 'object' && response !== null && 'success' in response) {
      const wrappedResponse = response as { success: boolean; data?: unknown; message?: string };
      if (wrappedResponse.success && wrappedResponse.data) {
        return wrappedResponse.data as ApiEmployee;
      }
      throw new Error(wrappedResponse.message || 'Failed to create employee');
    }

    throw new Error('Failed to create employee');
  }

  /**
   * Update employee
   */
  async updateEmployee(id: string, data: UpdateEmployeeRequest): Promise<Employee> {
    const response = await httpClient.put<Employee>(
      API_ENDPOINTS.employees.update(id),
      data
    );

    // Handle both wrapped and direct response formats
    if (response && typeof response === 'object') {
      // If wrapped in ApiResponse format, unwrap it
      if ('success' in response && 'data' in response) {
        if (!response.success || !response.data) {
          throw new Error((response as any).message || 'Failed to update employee');
        }
        return response.data;
      }
      // If direct data (like this endpoint), return it directly
      return response as unknown as Employee;
    }

    throw new Error('Invalid response format');
  }

  /**
   * Delete employee
   */
  async deleteEmployee(id: string): Promise<void> {
    const response = await httpClient.delete(
      API_ENDPOINTS.employees.delete(id)
    );

    if (!response.success) {
      throw new Error(response.message || 'Failed to delete employee');
    }
  }

  /**
   * Get employees by department
   */
  async getEmployeesByDepartment(department: string): Promise<Employee[]> {
    const response = await httpClient.get<Employee[]>(
      API_ENDPOINTS.employees.list,
      { department }
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to fetch employees by department');
    }

    return response.data;
  }

  /**
   * Get employee statistics
   */
  async getEmployeeStats(): Promise<{
    total: number;
    active: number;
    inactive: number;
    departments: Record<string, number>;
  }> {
    const response = await httpClient.get<{
      total: number;
      active: number;
      inactive: number;
      departments: Record<string, number>;
    }>(`${API_ENDPOINTS.employees.list}/stats`);

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to fetch employee statistics');
    }

    return response.data;
  }

  /**
   * Get employment statuses
   */
  async getEmploymentStatuses(params?: { skip?: number; limit?: number }): Promise<EmploymentStatus[]> {
    const response = await httpClient.get<EmploymentStatus[]>(
      API_ENDPOINTS.employees.employmentStatuses,
      params
    );

    // Handle raw array response (employment statuses API returns array directly)
    if (Array.isArray(response)) {
      return response;
    }

    // Fallback for standard wrapped response format
    if (response.success && response.data) {
      return response.data;
    }

    throw new Error('Failed to fetch employment statuses');
  }

  /**
   * Get employees that can be reported to (managers/supervisors)
   */
  async getReportToEmployees(params?: { skip?: number; limit?: number }): Promise<ReportToEmployee[]> {
    const response = await httpClient.get<ReportToEmployee[]>(
      API_ENDPOINTS.employees.reportTo,
      params
    );

    // Handle raw array response (report-to employees API returns array directly)
    if (Array.isArray(response)) {
      return response;
    }

    // Fallback for standard wrapped response format
    if (response.success && response.data && Array.isArray(response.data)) {
      return response.data;
    }

    throw new Error('Failed to fetch report-to employees');
  }
}

/**
 * Transform API employee data to table format
 */
export function transformApiEmployeeToTableFormat(apiEmployee: ApiEmployee): {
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
} {
  return {
    id: parseInt(apiEmployee.v_employee_id.replace('EMP', '')) || 0,
    imageUniqueId: '', // API doesn't provide image, use default
    uniqueId: apiEmployee.i_user_id,
    employeeId: apiEmployee.v_employee_id,
    employeeName: `${apiEmployee.v_first_name} ${apiEmployee.v_last_name}`,
    gender: apiEmployee.v_gender_name || 'N/A',
    employementStatus: apiEmployee.v_status_name || 'N/A',
    employeeStatus: apiEmployee.c_status_indi === 'A' ? 'Active' : 'Inactive',
    department: apiEmployee.v_department_name || 'N/A',
    dateOfJoining: apiEmployee.d_joining_date,
    role: apiEmployee.v_role_name || 'N/A',
    reportTo: apiEmployee.v_reports_to_name || 'N/A',
    servicingCategory: apiEmployee.v_service_category_name || 'N/A',
    status: apiEmployee.c_status_indi,
  };
}

/**
 * Transform array of API employees to table format
 */
export function transformApiEmployeesToTableFormat(apiEmployees: ApiEmployee[]): Array<{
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
}> {
  return apiEmployees.map(transformApiEmployeeToTableFormat);
}

// Export singleton instance
export const employeesService = new EmployeesService();
