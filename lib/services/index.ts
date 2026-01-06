/**
 * API Services Index
 *
 * This file exports all API services and utilities
 */

export * from './api-config';
export * from './http-client';

// Service instances
export { authService } from './auth.service';
export { employeesService } from './employees.service';
export { usersService } from './users.service';
export { rolesService } from './roles.service';
export { departmentsService } from './departments.service';
export { gendersService } from './genders.service';
export { serviceCategoriesService } from './service-categories.service';
export { performanceExpertisesService } from './performance-expertises.service';

// Service classes (for testing or custom instances)
export { AuthService } from './auth.service';
export { EmployeesService } from './employees.service';
export { UsersService } from './users.service';
export { RolesService } from './roles.service';
export { DepartmentsService } from './departments.service';
export { GendersService } from './genders.service';
export { ServiceCategoriesService } from './service-categories.service';
export { PerformanceExpertisesService } from './performance-expertises.service';

// Types
export type {
  ApiResponse,
  PaginatedResponse,
  PaginationParams,
} from './api-config';

export type {
  Employee,
  CreateEmployeeRequest,
  CreateEmployeeApiRequest,
  UpdateEmployeeRequest,
} from './employees.service';

export type {
  EmploymentStatus,
} from '../../types/employee';

export type {
  CreateUserRequest,
  UpdateUserRequest,
} from './users.service';

export type {
  Role,
  CreateRoleRequest,
  UpdateRoleRequest,
} from './roles.service';

export type {
  Department,
  CreateDepartmentRequest,
  UpdateDepartmentRequest,
} from './departments.service';

export type {
  Gender,
  CreateGenderRequest,
  UpdateGenderRequest,
} from './genders.service';

export type {
  ServiceCategory,
  CreateServiceCategoryRequest,
  UpdateServiceCategoryRequest,
} from './service-categories.service';

export type {
  PerformanceExpertise,
  CreatePerformanceExpertiseRequest,
  UpdatePerformanceExpertiseRequest,
} from './performance-expertises.service';
