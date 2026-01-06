/**
 * Departments API Service
 */

import { httpClient } from './http-client';
import { API_ENDPOINTS } from './api-config';

export interface Department {
  i_department_id: string;
  v_department_name: string;
  v_department_code: string;
  i_modify_by?: string | null;
  d_modify_on?: string | null;
  c_status_indi?: string | null;
}

export interface CreateDepartmentRequest extends Record<string, unknown> {
  v_department_name: string;
  v_department_code: string;
}

export type UpdateDepartmentRequest = Partial<CreateDepartmentRequest>;

/**
 * Departments Service
 */
export class DepartmentsService {
  /**
   * Get all departments
   */
  async getDepartments(params?: { skip?: number; limit?: number }): Promise<Department[]> {
    const response = await httpClient.get<Department[]>(
      API_ENDPOINTS.departments.list,
      params
    );

    // Handle raw array response (departments API returns array directly)
    if (Array.isArray(response)) {
      return response;
    }

    // Fallback for standard wrapped response format
    if (response.success && response.data) {
      return response.data;
    }

    throw new Error('Failed to fetch departments');
  }

  /**
   * Get department by ID
   */
  async getDepartmentById(id: string): Promise<Department> {
    const response = await httpClient.get<Department>(
      API_ENDPOINTS.departments.getById(id)
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to fetch department');
    }

    return response.data;
  }

  /**
   * Create new department
   */
  async createDepartment(data: CreateDepartmentRequest): Promise<Department> {
    const response = await httpClient.post<Department>(
      API_ENDPOINTS.departments.create,
      data
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to create department');
    }

    return response.data;
  }

  /**
   * Update department
   */
  async updateDepartment(id: string, data: UpdateDepartmentRequest): Promise<Department> {
    const response = await httpClient.put<Department>(
      API_ENDPOINTS.departments.update(id),
      data
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to update department');
    }

    return response.data;
  }

  /**
   * Delete department
   */
  async deleteDepartment(id: string): Promise<void> {
    const response = await httpClient.delete(
      API_ENDPOINTS.departments.delete(id)
    );

    if (!response.success) {
      throw new Error(response.message || 'Failed to delete department');
    }
  }
}

// Export singleton instance
export const departmentsService = new DepartmentsService();
