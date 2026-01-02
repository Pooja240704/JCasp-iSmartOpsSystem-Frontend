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

// Service classes (for testing or custom instances)
export { AuthService } from './auth.service';
export { EmployeesService } from './employees.service';
export { UsersService } from './users.service';
export { RolesService } from './roles.service';

// Types
export type {
  ApiResponse,
  PaginatedResponse,
  PaginationParams,
} from './api-config';

export type {
  Employee,
  CreateEmployeeRequest,
  UpdateEmployeeRequest,
} from './employees.service';

export type {
  CreateUserRequest,
  UpdateUserRequest,
} from './users.service';

export type {
  Role,
  CreateRoleRequest,
  UpdateRoleRequest,
} from './roles.service';
