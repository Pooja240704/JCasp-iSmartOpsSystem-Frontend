/**
 * Custom hook for fetching gender form dropdown data
 * OPTIMIZED: API calls run in parallel + sessionStorage caching for instant response
 */

import { useState, useEffect } from 'react';
import { gendersService, Gender } from '@/lib/services';

// Fallback gender data in case API fails
const FALLBACK_GENDERS: Gender[] = [
  { i_gender_id: '1', v_gender_name: 'Male' },
  { i_gender_id: '2', v_gender_name: 'Female' },
  { i_gender_id: '3', v_gender_name: 'Other' },
];

// SessionStorage cache configuration
const STORAGE_KEY = 'gender_form_data_cache';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export function useGenderFormData() {
  const [genders, setGenders] = useState<Gender[]>([]);
  const [gendersLoading, setGendersLoading] = useState(true);

  useEffect(() => {
    // Try to restore from sessionStorage first (instant, no API calls)
    const cachedData = sessionStorage.getItem(STORAGE_KEY);
    let parsedCache: any = null;
    let isCacheValid = false;

    if (cachedData) {
      try {
        parsedCache = JSON.parse(cachedData);
        const now = Date.now();
        isCacheValid = parsedCache.timestamp && (now - parsedCache.timestamp) < CACHE_DURATION;

        if (isCacheValid) {
          setGenders(parsedCache.genders || []);
          setGendersLoading(false);
        }
      } catch (error) {
        console.error('Error parsing gender cache:', error);
        isCacheValid = false;
      }
    }

    // Fetch from API if no valid cache
    if (!isCacheValid) {
      setGendersLoading(true);

      const fetchGenders = async () => {
        try {
          const result = await gendersService.getGenders({ skip: 0, limit: 100 });
          setGenders(result);
          setGendersLoading(false);

          // Save to sessionStorage for next visit
          try {
            sessionStorage.setItem(
              STORAGE_KEY,
              JSON.stringify({ genders: result, timestamp: Date.now() })
            );
          } catch (error) {
            console.error('Error saving gender cache:', error);
          }
        } catch (error) {
          console.error('Failed to fetch genders:', error);
          setGenders(FALLBACK_GENDERS);
          setGendersLoading(false);
        }
      };

      fetchGenders();
    }
  }, []);

  return {
    genders,
    gendersLoading,
  };
}
