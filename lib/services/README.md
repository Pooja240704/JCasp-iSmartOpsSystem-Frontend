# API Services

This directory contains the API service layer for communicating with the backend. It provides a clean, type-safe interface for making HTTP requests.

## Structure

```
services/
├── api-config.ts      # API configuration and endpoints
├── http-client.ts     # HTTP client with interceptors
├── error-handler.ts   # Error handling utilities
├── auth.service.ts    # Authentication service
├── employees.service.ts # Employees service
├── users.service.ts   # Users service
├── roles.service.ts   # Roles service
├── index.ts           # Main exports
└── README.md          # This file
```

## Environment Variables

Make sure to set the following environment variables in your `.env.local` file:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api/v1
NEXT_PUBLIC_API_TIMEOUT=30000
NEXT_PUBLIC_ENABLE_API_LOGGING=true
```

## Usage

### Import Services

```typescript
import { authService, employeesService, usersService } from '@/lib/services';
```

### Authentication

```typescript
// Login
const response = await authService.login({
  email: 'user@example.com',
  password: 'password'
});

// Get current user
const user = await authService.getCurrentUser();

// Logout
await authService.logout();
```

### Employees

```typescript
// Get all employees with pagination
const employees = await employeesService.getEmployees({
  page: 1,
  limit: 10,
  search: 'john'
});

// Create employee
const newEmployee = await employeesService.createEmployee({
  name: 'John Doe',
  email: 'john@example.com',
  department: 'Engineering',
  position: 'Developer'
});

// Update employee
const updatedEmployee = await employeesService.updateEmployee('123', {
  position: 'Senior Developer'
});

// Delete employee
await employeesService.deleteEmployee('123');
```

### Error Handling

```typescript
import { handleApiError, getErrorMessage } from '@/lib/services';

try {
  const result = await employeesService.createEmployee(employeeData);
} catch (error) {
  const errorMessage = getErrorMessage(error);
  console.error(errorMessage);
  // Show error to user
}
```

### Custom HTTP Client

If you need to make custom requests:

```typescript
import { httpClient } from '@/lib/services';

// GET request
const response = await httpClient.get('/custom/endpoint');

// POST request
const response = await httpClient.post('/custom/endpoint', { data: 'value' });
```

## API Response Format

All API responses follow this structure:

```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  errors?: Record<string, string[]>;
}
```

## Pagination

Paginated responses include:

```typescript
interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
```

## Adding New Services

1. Create a new service file in this directory
2. Implement your service class extending the common patterns
3. Export it from `index.ts`
4. Add endpoints to `api-config.ts` if needed

Example:

```typescript
// reports.service.ts
export class ReportsService {
  async getDashboardReport() {
    return httpClient.get('/reports/dashboard');
  }
}

// index.ts
export { reportsService } from './reports.service';
export { ReportsService } from './reports.service';
```

## Error Types

- `ApiError`: Custom error for API responses
- Network errors are automatically handled
- Authentication errors trigger automatic logout

## Security

- JWT tokens are automatically included in requests
- Invalid tokens trigger logout and redirect
- Sensitive data is handled securely
- CORS and other security headers are managed by the backend

## Development

Set `NEXT_PUBLIC_ENABLE_API_LOGGING=true` to see detailed request/response logs in the console.
