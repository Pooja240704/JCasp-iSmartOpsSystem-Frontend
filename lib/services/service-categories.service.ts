/**
 * Service Categories API Service
 */

import { httpClient } from './http-client';
import { API_ENDPOINTS } from './api-config';

export interface ServiceCategory {
  i_servicing_category_id: string;
  v_service_category_name: string;
  i_modify_by?: string | null;
  d_modify_on?: string | null;
  c_status_indi?: string | null;
}

export interface CreateServiceCategoryRequest extends Record<string, unknown> {
  v_service_category_name: string;
}

export type UpdateServiceCategoryRequest = Partial<CreateServiceCategoryRequest>;

/**
 * Service Categories Service
 */
export class ServiceCategoriesService {
  /**
   * Get all service categories
   */
  async getServiceCategories(params?: { skip?: number; limit?: number }): Promise<ServiceCategory[]> {
    const response = await httpClient.get<ServiceCategory[]>(
      API_ENDPOINTS.serviceCategories.list,
      params
    );

    // Handle raw array response (service categories API returns array directly)
    if (Array.isArray(response)) {
      return response;
    }

    // Fallback for standard wrapped response format
    if (response.success && response.data) {
      return response.data;
    }

    throw new Error('Failed to fetch service categories');
  }

  /**
   * Get service category by ID
   */
  async getServiceCategoryById(id: string): Promise<ServiceCategory> {
    const response = await httpClient.get<ServiceCategory>(
      API_ENDPOINTS.serviceCategories.getById(id)
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to fetch service category');
    }

    return response.data;
  }

  /**
   * Create new service category
   */
  async createServiceCategory(data: CreateServiceCategoryRequest): Promise<ServiceCategory> {
    const response = await httpClient.post<ServiceCategory>(
      API_ENDPOINTS.serviceCategories.create,
      data
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to create service category');
    }

    return response.data;
  }

  /**
   * Update service category
   */
  async updateServiceCategory(id: string, data: UpdateServiceCategoryRequest): Promise<ServiceCategory> {
    const response = await httpClient.put<ServiceCategory>(
      API_ENDPOINTS.serviceCategories.update(id),
      data
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to update service category');
    }

    return response.data;
  }

  /**
   * Delete service category
   */
  async deleteServiceCategory(id: string): Promise<void> {
    const response = await httpClient.delete(
      API_ENDPOINTS.serviceCategories.delete(id)
    );

    if (!response.success) {
      throw new Error(response.message || 'Failed to delete service category');
    }
  }
}

// Export singleton instance
export const serviceCategoriesService = new ServiceCategoriesService();
