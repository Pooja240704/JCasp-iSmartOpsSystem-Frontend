/**
 * Gender Types
 */
export interface Gender {
  i_gender_id: string;
  v_gender_name: string;
  c_status_indi?: string | null;
}

// Form Data
export interface GenderFormData {
  v_gender_name: string;
  c_status_indi?: 'A' | 'I';
  i_gender_id?: string; // only if editing
}

// Props for page
export interface AddGenderPageProps {
  forceEditMode?: boolean;
  genderId?: string;
}
