/**
 * Roles API Service
 */

import { httpClient } from './http-client';
import { API_ENDPOINTS } from './api-config';

export interface Role {
  i_role_id: string;
  v_role_name: string;
  v_role_code: string;
  v_role_description?: string;
  i_modify_by?: string | null;
  d_modify_on?: string;
  c_status_indi?: string | null;
}

export interface CreateRoleRequest extends Record<string, unknown> {
  name: string;
  description?: string;
  permissions: string[];
}

export type UpdateRoleRequest = Partial<CreateRoleRequest>;

/**
 * Roles Service
 */
export class RolesService {
  /**
   * Get all roles
   */
  async getRoles(params?: { skip?: number; limit?: number }): Promise<Role[]> {
    const response = await httpClient.get<Role[]>(
      API_ENDPOINTS.roles.list,
      params
    );

    // Handle raw array response (roles API returns array directly)
    if (Array.isArray(response)) {
      return response;
    }

    // Fallback for standard wrapped response format
    if (response.success && response.data) {
      return response.data;
    }

    throw new Error('Failed to fetch roles');
  }

  /**
   * Get role by ID
   */
  async getRoleById(id: string): Promise<Role> {
    const response = await httpClient.get<Role>(
      API_ENDPOINTS.roles.getById(id)
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to fetch role');
    }

    return response.data;
  }

  /**
   * Create new role
   */
  async createRole(data: CreateRoleRequest): Promise<Role> {
    const response = await httpClient.post<Role>(
      API_ENDPOINTS.roles.create,
      data
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to create role');
    }

    return response.data;
  }

  /**
   * Update role
   */
  async updateRole(id: string, data: UpdateRoleRequest): Promise<Role> {
    const response = await httpClient.put<Role>(
      API_ENDPOINTS.roles.update(id),
      data
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to update role');
    }

    return response.data;
  }

  /**
   * Delete role
   */
  async deleteRole(id: string): Promise<void> {
    const response = await httpClient.delete(
      API_ENDPOINTS.roles.delete(id)
    );

    if (!response.success) {
      throw new Error(response.message || 'Failed to delete role');
    }
  }

  /**
   * Get role permissions
   */
  async getRolePermissions(roleId: string): Promise<string[]> {
    const response = await httpClient.get<string[]>(
      `${API_ENDPOINTS.roles.getById(roleId)}/permissions`
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to fetch role permissions');
    }

    return response.data;
  }

  /**
   * Update role permissions
   */
  async updateRolePermissions(roleId: string, permissions: string[]): Promise<Role> {
    const response = await httpClient.put<Role>(
      `${API_ENDPOINTS.roles.update(roleId)}/permissions`,
      { permissions }
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to update role permissions');
    }

    return response.data;
  }
}

// Export singleton instance
export const rolesService = new RolesService();
