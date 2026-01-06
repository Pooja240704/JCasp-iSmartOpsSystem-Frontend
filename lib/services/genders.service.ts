/**
 * Genders API Service
 */

import { httpClient } from './http-client';
import { API_ENDPOINTS } from './api-config';

export interface Gender {
  i_gender_id: string;
  v_gender_name: string;
  i_modify_by?: string | null;
  d_modify_on?: string | null;
  c_status_indi?: string | null;
}

export interface CreateGenderRequest extends Record<string, unknown> {
  v_gender_name: string;
}

export type UpdateGenderRequest = Partial<CreateGenderRequest>;

/**
 * Genders Service
 */
export class GendersService {
  /**
   * Get all genders
   */
  async getGenders(params?: { skip?: number; limit?: number }): Promise<Gender[]> {
    const response = await httpClient.get<Gender[]>(
      API_ENDPOINTS.genders.list,
      params
    );

    // Handle raw array response (genders API returns array directly)
    if (Array.isArray(response)) {
      return response;
    }

    // Fallback for standard wrapped response format
    if (response.success && response.data) {
      return response.data;
    }

    throw new Error('Failed to fetch genders');
  }

  /**
   * Get gender by ID
   */
  async getGenderById(id: string): Promise<Gender> {
    const response = await httpClient.get<Gender>(
      API_ENDPOINTS.genders.getById(id)
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to fetch gender');
    }

    return response.data;
  }

  /**
   * Create new gender
   */
  async createGender(data: CreateGenderRequest): Promise<Gender> {
    const response = await httpClient.post<Gender>(
      API_ENDPOINTS.genders.create,
      data
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to create gender');
    }

    return response.data;
  }

  /**
   * Update gender
   */
  async updateGender(id: string, data: UpdateGenderRequest): Promise<Gender> {
    const response = await httpClient.put<Gender>(
      API_ENDPOINTS.genders.update(id),
      data
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to update gender');
    }

    return response.data;
  }

  /**
   * Delete gender
   */
  async deleteGender(id: string): Promise<void> {
    const response = await httpClient.delete(
      API_ENDPOINTS.genders.delete(id)
    );

    if (!response.success) {
      throw new Error(response.message || 'Failed to delete gender');
    }
  }
}

// Export singleton instance
export const gendersService = new GendersService();
