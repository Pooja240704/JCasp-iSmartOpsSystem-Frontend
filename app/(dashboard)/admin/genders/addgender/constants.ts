/**
 * Gender Form Constants
 */

import { GenderFormData } from './types';

export const TOTAL_STEPS = 1; // Only one step needed for Gender

export const STEP_1_FIELDS: (keyof GenderFormData)[] = [
  'v_gender_name',
  // 'c_status_indi',
];

export const FORM_DEFAULT_VALUES: Partial<GenderFormData> = {
    i_gender_id: '',          // empty for new gender
    v_gender_name: '',        // default empty string
    // c_status_indi: 'A',       // default to "Active"
  };
  
