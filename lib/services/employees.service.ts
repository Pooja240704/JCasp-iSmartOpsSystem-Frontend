/**
 * Employees API Service
 */

import { httpClient } from './http-client';
import { API_ENDPOINTS, PaginatedResponse, PaginationParams } from './api-config';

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

export interface UpdateEmployeeRequest extends Partial<CreateEmployeeRequest> {
  status?: 'active' | 'inactive';
}

/**
 * Employees Service
 */
export class EmployeesService {
  /**
   * Get all employees with pagination and filters
   */
  async getEmployees(params?: PaginationParams): Promise<PaginatedResponse<Employee>> {
    const response = await httpClient.get<PaginatedResponse<Employee>>(
      API_ENDPOINTS.employees.list,
      params
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to fetch employees');
    }

    return response.data;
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
   * Update employee
   */
  async updateEmployee(id: string, data: UpdateEmployeeRequest): Promise<Employee> {
    const response = await httpClient.put<Employee>(
      API_ENDPOINTS.employees.update(id),
      data
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to update employee');
    }

    return response.data;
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
}

// Export singleton instance
export const employeesService = new EmployeesService();
