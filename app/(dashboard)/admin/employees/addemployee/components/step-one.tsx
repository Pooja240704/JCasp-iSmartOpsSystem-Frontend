/**
 * Step 1: Basic Information
 */

'use client';

import { Control } from 'react-hook-form';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarIcon, ChevronDown } from 'lucide-react';
import { format } from 'date-fns';
import { cn, formatEmploymentStatus } from '@/lib/utils';
import { EmployeeFormData } from '../types';
import { ProfileImageUpload } from './profile-image-upload';
import { TextInputField } from './text-input-field';
import { DropdownField } from './dropdown-field';
import type {
  EmploymentStatus,
  Role,
  Department,
  Gender,
  ServiceCategory,
  PerformanceExpertise,
} from '@/lib/services';
import type { ReportToEmployee } from '@/lib/services/employees.service';

interface StepOneProps {
  control: Control<EmployeeFormData>;
  genders: Gender[];
  gendersLoading: boolean;
  employmentStatuses: EmploymentStatus[];
  employmentStatusesLoading: boolean;
  departments: Department[];
  departmentsLoading: boolean;
  roles: Role[];
  rolesLoading: boolean;
  reportToEmployees: ReportToEmployee[];
  reportToEmployeesLoading: boolean;
  serviceCategories: ServiceCategory[];
  serviceCategoriesLoading: boolean;
  performanceExpertises: PerformanceExpertise[];
  performanceExpertisesLoading: boolean;
}

export function StepOne({
  control,
  genders,
  gendersLoading,
  employmentStatuses,
  employmentStatusesLoading,
  departments,
  departmentsLoading,
  roles,
  rolesLoading,
  reportToEmployees,
  reportToEmployeesLoading,
  serviceCategories,
  serviceCategoriesLoading,
  performanceExpertises,
  performanceExpertisesLoading,
}: StepOneProps) {
  return (
    <div className="space-y-6">
      {/* Profile Image */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ProfileImageUpload control={control} />
      </div>

      {/* Form Fields Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* First Name */}
        <TextInputField
          control={control}
          name="firstName"
          label="First Name"
          placeholder="Enter first name"
          required
        />

        {/* Last Name */}
        <TextInputField
          control={control}
          name="lastName"
          label="Last Name"
          placeholder="Enter last name"
          required
        />

        {/* Email */}
        <FormField
          control={control}
          name="email"
          rules={{
            required: 'Email is required',
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: 'Invalid email address',
            },
          }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="Enter email address" className="h-10" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Employee ID */}
        <TextInputField
          control={control}
          name="employeeId"
          label="Employee ID"
          placeholder="Enter employee ID"
          required
        />

        {/* Unique ID */}
        <TextInputField
          control={control}
          name="uniqueId"
          label="Unique ID"
          placeholder="System Generated"
          disabled
          className="h-10 bg-gray-100 cursor-not-allowed"
        />

        {/* Gender */}
        <DropdownField
          control={control}
          name="gender"
          label="Gender"
          options={genders}
          isLoading={gendersLoading}
          getValue={(g) => g.i_gender_id}
          getLabel={(g) => g.v_gender_name}
          placeholder="Select gender"
        />

        {/* Employment Status */}
        <DropdownField
          control={control}
          name="employementStatus"
          label="Employment Status"
          options={employmentStatuses}
          isLoading={employmentStatusesLoading}
          getValue={(s) => s.i_employment_status}
          getLabel={(s) => s.v_status_name}
          placeholder="Select employment status"
        />

        {/* Date Of Joining */}
        <FormField
          control={control}
          name="dateOfJoining"
          rules={{ required: 'Date of joining is required' }}
          render={({ field }) => {
            const dateValue = field.value
              ? (typeof field.value === 'string' ? new Date(field.value) : field.value)
              : undefined;

            return (
              <FormItem>
                <FormLabel>Date of Joining</FormLabel>
                <Popover>
                  <FormControl>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full py-5 justify-start text-left font-normal",
                          !dateValue && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dateValue ? format(dateValue, "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                  </FormControl>
                  <PopoverContent className="w-auto py-5 p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={dateValue}
                      onSelect={(date) => field.onChange(date)}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            );
          }}
        />

        {/* Department */}
        <DropdownField
          control={control}
          name="department"
          label="Department"
          options={departments}
          isLoading={departmentsLoading}
          getValue={(d) => d.i_department_id}
          getLabel={(d) => d.v_department_name}
          placeholder="Select department"
        />

        {/* Role */}
        <DropdownField
          control={control}
          name="role"
          label="Role"
          options={roles}
          isLoading={rolesLoading}
          getValue={(r) => r.i_role_id}
          getLabel={(r) => r.v_role_name}
          placeholder="Select role"
        />

        {/* Report To */}
        <FormField
          control={control}
          name="reportTo"
          render={({ field }) => {
            const selectedEmployee = reportToEmployees.find(emp => emp.i_user_id === field.value);
            const displayValue = selectedEmployee
              ? `${selectedEmployee.v_first_name} ${selectedEmployee.v_last_name} (${selectedEmployee.v_employee_id})`
              : 'Select manager';

            return (
              <FormItem>
                <FormLabel>Report To</FormLabel>
                <DropdownMenu>
                  <FormControl>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-between border-input data-[placeholder]:text-muted-foreground h-10 rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs"
                        disabled={reportToEmployeesLoading}
                      >
                        {reportToEmployeesLoading ? 'Loading...' : displayValue}
                        <ChevronDown className="h-4 w-4 opacity-50" />
                      </Button>
                    </DropdownMenuTrigger>
                  </FormControl>
                  <DropdownMenuContent className="w-full min-w-[var(--radix-dropdown-menu-trigger-width)]">
                    {reportToEmployees.map((employee) => (
                      <DropdownMenuItem
                        key={employee.i_user_id}
                        onClick={() => field.onChange(employee.i_user_id)}
                      >
                        {`${employee.v_first_name} ${employee.v_last_name} (${employee.v_employee_id}) - ${employee.v_role_name}`}
                      </DropdownMenuItem>
                    ))}
                    {reportToEmployees.length === 0 && !reportToEmployeesLoading && (
                      <DropdownMenuItem disabled>
                        No managers available
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
                <FormMessage />
              </FormItem>
            );
          }}
        />

        {/* Servicing Category */}
        <DropdownField
          control={control}
          name="servicingCategory"
          label="Servicing Category"
          options={serviceCategories}
          isLoading={serviceCategoriesLoading}
          getValue={(c) => c.i_servicing_category_id}
          getLabel={(c) => c.v_service_category_name}
          placeholder="Select servicing category"
        />

        {/* Performance Expertise */}
        <DropdownField
          control={control}
          name="performanceExpertise"
          label="Performance Expertise"
          options={performanceExpertises}
          isLoading={performanceExpertisesLoading}
          getValue={(p) => p.i_professional_expertise_id}
          getLabel={(p) => p.v_expertise_name}
          placeholder="Select performance expertise"
        />

        {/* Status */}
        <FormField
          control={control}
          name="status"
          rules={{ required: 'Status is required' }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Status</FormLabel>
              <DropdownMenu>
                <FormControl>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-between border-input data-[placeholder]:text-muted-foreground h-10 rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs"
                    >
                      {field.value === 'A' ? 'Active' : field.value === 'I' ? 'Inactive' : field.value === 'S' ? 'Suspended' : 'Select status'}
                      <ChevronDown className="h-4 w-4 opacity-50" />
                    </Button>
                  </DropdownMenuTrigger>
                </FormControl>
                <DropdownMenuContent className="w-full min-w-[var(--radix-dropdown-menu-trigger-width)]">
                  <DropdownMenuItem onClick={() => field.onChange('A')}>
                    Active
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => field.onChange('I')}>
                    Inactive
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => field.onChange('S')}>
                    Suspended
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
}
