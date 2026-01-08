/**
 * Reusable Text Input Field Component
 */

'use client';

import { Input } from '@/components/ui/input';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Control } from 'react-hook-form';
import { EmployeeFormData } from '../types';

interface TextInputFieldProps {
  control: Control<EmployeeFormData>;
  name: keyof EmployeeFormData;
  label: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

export function TextInputField({
  control,
  name,
  label,
  placeholder,
  type = 'text',
  required = false,
  disabled = false,
  className = 'h-10',
}: TextInputFieldProps) {
  return (
    <FormField
      control={control}
      name={name as any}
      rules={required ? { required: `${label} is required` } : undefined}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <Input
              type={type}
              placeholder={placeholder || `Enter ${label.toLowerCase()}`}
              className={className}
              disabled={disabled}
              {...field}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
