import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format employment status name for display
 * Converts "FULL-TIME" to "Full Time", "PART_TIME" to "Part Time", etc.
 */
export function formatEmploymentStatus(statusName: string): string {
  if (!statusName) return statusName;

  return statusName
    .toLowerCase()
    .replace(/[-_]/g, ' ')
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
