/**
 * User Types and Interfaces
 */

import { UserRole } from './rbac';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile extends User {
  phone?: string;
  department?: string;
  position?: string;
}

