/**
 * Users API Service
 */

import { httpClient } from './http-client';
import { API_ENDPOINTS, PaginatedResponse, PaginationParams } from './api-config';
import { User } from '@/types/user';

export interface CreateUserRequest extends Record<string, unknown> {
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
}

export interface UpdateUserRequest extends Partial<CreateUserRequest> {
  password?: string; // Optional for updates
}

/**
 * Users Service
 */
export class UsersService {
  /**
   * Get all users with pagination and filters
   */
  async getUsers(params?: PaginationParams): Promise<PaginatedResponse<User>> {
    const response = await httpClient.get<PaginatedResponse<User>>(
      API_ENDPOINTS.users.list,
      params
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to fetch users');
    }

    return response.data;
  }

  /**
   * Get user by ID
   */
  async getUserById(id: string): Promise<User> {
    const response = await httpClient.get<User>(
      API_ENDPOINTS.users.getById(id)
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to fetch user');
    }

    return response.data;
  }

  /**
   * Create new user
   */
  async createUser(data: CreateUserRequest): Promise<User> {
    const response = await httpClient.post<User>(
      API_ENDPOINTS.users.create,
      data
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to create user');
    }

    return response.data;
  }

  /**
   * Update user
   */
  async updateUser(id: string, data: UpdateUserRequest): Promise<User> {
    const response = await httpClient.put<User>(
      API_ENDPOINTS.users.update(id),
      data
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to update user');
    }

    return response.data;
  }

  /**
   * Delete user
   */
  async deleteUser(id: string): Promise<void> {
    const response = await httpClient.delete(
      API_ENDPOINTS.users.delete(id)
    );

    if (!response.success) {
      throw new Error(response.message || 'Failed to delete user');
    }
  }

  /**
   * Get users by role
   */
  async getUsersByRole(role: 'admin' | 'user'): Promise<User[]> {
    const response = await httpClient.get<User[]>(
      API_ENDPOINTS.users.list,
      { role }
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to fetch users by role');
    }

    return response.data;
  }

  /**
   * Change user password
   */
  async changePassword(id: string, currentPassword: string, newPassword: string): Promise<void> {
    const response = await httpClient.put(
      `${API_ENDPOINTS.users.update(id)}/password`,
      { currentPassword, newPassword }
    );

    if (!response.success) {
      throw new Error(response.message || 'Failed to change password');
    }
  }

  /**
   * Reset user password (admin only)
   */
  async resetPassword(id: string, newPassword: string): Promise<void> {
    const response = await httpClient.put(
      `${API_ENDPOINTS.users.update(id)}/reset-password`,
      { newPassword }
    );

    if (!response.success) {
      throw new Error(response.message || 'Failed to reset password');
    }
  }
}

// Export singleton instance
export const usersService = new UsersService();
