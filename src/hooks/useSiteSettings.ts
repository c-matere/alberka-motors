import { useState, useEffect } from 'react';
import { CmsSiteSettings, fetchCmsSiteSettings } from '../services/cmsContent';

const DEFAULT_SETTINGS: CmsSiteSettings = {
  businessName: 'Alberka Enterprises Limited',
  tagline: 'Quality Vehicle Imports · Japan, UK, Germany & Thailand · Est. 2008',
  foundedYear: '2008',
  footerNotice: '© 2026 Alberka Enterprises Limited. Direct Japanese Import Specialists. Mombasa, Kenya.',
  phone: '+254 790 890856',
  whatsappNumber: '254790890856',
  email: 'info@alberka.co.ke',
  workingHours: 'Monday – Saturday: 8:00 AM – 6:00 PM | Sunday: By Appointment',
  mombasaYardAddress: 'Next to Ganjoni Primary School, Archbishop Makarios Rd, Mombasa, Kenya',
  nairobiShowroomAddress: 'Mombasa Showroom & Yard (Sole Office)',
};

export function useSiteSettings() {
  const [settings, setSettings] = useState<CmsSiteSettings>(DEFAULT_SETTINGS);
  const [isFromCms, setIsFromCms] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;

    async function loadSettings() {
      try {
        const data = await fetchCmsSiteSettings();
        if (isMounted && data) {
          setSettings(data);
          setIsFromCms(true);
        }
      } catch {
        // Fallback to default brand settings
      }
    }

    loadSettings();

    return () => {
      isMounted = false;
    };
  }, []);

  return { settings, isFromCms };
}
