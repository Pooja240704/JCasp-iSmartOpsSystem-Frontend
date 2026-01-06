/**
 * Performance Expertises API Service
 */

import { httpClient } from './http-client';
import { API_ENDPOINTS } from './api-config';

export interface PerformanceExpertise {
  v_expertise_name: string;
  v_expertise_code: string;
  i_professional_expertise_id: string;
  i_modify_by?: string | null;
  d_modify_on?: string | null;
  c_status_indi?: string | null;
}

export interface CreatePerformanceExpertiseRequest extends Record<string, unknown> {
  v_expertise_name: string;
  v_expertise_code: string;
}

export type UpdatePerformanceExpertiseRequest = Partial<CreatePerformanceExpertiseRequest>;

/**
 * Performance Expertises Service
 */
export class PerformanceExpertisesService {
  /**
   * Get all performance expertises
   */
  async getPerformanceExpertises(params?: { skip?: number; limit?: number }): Promise<PerformanceExpertise[]> {
    const response = await httpClient.get<PerformanceExpertise[]>(
      API_ENDPOINTS.performanceExpertises.list,
      params
    );

    // Handle raw array response (performance expertises API returns array directly)
    if (Array.isArray(response)) {
      return response;
    }

    // Fallback for standard wrapped response format
    if (response.success && response.data) {
      return response.data;
    }

    throw new Error('Failed to fetch performance expertises');
  }

  /**
   * Get performance expertise by ID
   */
  async getPerformanceExpertiseById(id: string): Promise<PerformanceExpertise> {
    const response = await httpClient.get<PerformanceExpertise>(
      API_ENDPOINTS.performanceExpertises.getById(id)
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to fetch performance expertise');
    }

    return response.data;
  }

  /**
   * Create new performance expertise
   */
  async createPerformanceExpertise(data: CreatePerformanceExpertiseRequest): Promise<PerformanceExpertise> {
    const response = await httpClient.post<PerformanceExpertise>(
      API_ENDPOINTS.performanceExpertises.create,
      data
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to create performance expertise');
    }

    return response.data;
  }

  /**
   * Update performance expertise
   */
  async updatePerformanceExpertise(id: string, data: UpdatePerformanceExpertiseRequest): Promise<PerformanceExpertise> {
    const response = await httpClient.put<PerformanceExpertise>(
      API_ENDPOINTS.performanceExpertises.update(id),
      data
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to update performance expertise');
    }

    return response.data;
  }

  /**
   * Delete performance expertise
   */
  async deletePerformanceExpertise(id: string): Promise<void> {
    const response = await httpClient.delete(
      API_ENDPOINTS.performanceExpertises.delete(id)
    );

    if (!response.success) {
      throw new Error(response.message || 'Failed to delete performance expertise');
    }
  }
}

// Export singleton instance
export const performanceExpertisesService = new PerformanceExpertisesService();
