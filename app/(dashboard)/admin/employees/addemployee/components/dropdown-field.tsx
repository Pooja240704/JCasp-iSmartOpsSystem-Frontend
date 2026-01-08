/**
 * Reusable Dropdown Field Component
 */

'use client';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { ChevronDown } from 'lucide-react';
import { Control } from 'react-hook-form';
import { formatEmploymentStatus } from '@/lib/utils';
import { EmployeeFormData } from '../types';

interface DropdownFieldProps<T> {
  control: Control<EmployeeFormData>;
  name: keyof EmployeeFormData;
  label: string;
  options: T[];
  isLoading?: boolean;
  getValue: (option: T) => string;
  getLabel: (option: T) => string;
  placeholder?: string;
  required?: boolean;
}

export function DropdownField<T>({
  control,
  name,
  label,
  options,
  isLoading = false,
  getValue,
  getLabel,
  placeholder = 'Select option',
  required = true,
}: DropdownFieldProps<T>) {
  return (
    <FormField
      control={control}
      name={name as any}
      rules={required ? { required: `${label} is required` } : undefined}
      render={({ field }) => {
        const selectedOption = options.find(opt => getValue(opt) === field.value);
        const displayValue = selectedOption ? getLabel(selectedOption) : placeholder;

        return (
          <FormItem>
            <FormLabel>{label}</FormLabel>
            <DropdownMenu>
              <FormControl>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-between border-input data-[placeholder]:text-muted-foreground h-10 rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Loading...' : formatEmploymentStatus(displayValue)}
                    <ChevronDown className="h-4 w-4 opacity-50" />
                  </Button>
                </DropdownMenuTrigger>
              </FormControl>
              <DropdownMenuContent className="w-full min-w-[var(--radix-dropdown-menu-trigger-width)]">
                {options.map((option) => (
                  <DropdownMenuItem
                    key={getValue(option)}
                    onClick={() => field.onChange(getValue(option))}
                  >
                    {formatEmploymentStatus(getLabel(option))}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
}
