import { useEffect, useState } from 'react';
import { base44 } from '@/api/base44client';
import { CONTACT } from '@/lib/blog/site';

export default function useSiteSettings() {
  const [record, setRecord] = useState(null);

  useEffect(() => {
    base44.entities.SiteSettings.list()
      .then((response) => {
        const first = (response.items ?? response ?? [])[0];
        if (first) setRecord(first);
      })
      .catch(() => {
        /* keep published defaults when settings are unavailable */
      });
  }, []);

  return {
    email: record?.contact_email || CONTACT.email,
    phone: record?.contact_phone || CONTACT.phone,
    address: record?.contact_address || CONTACT.address,
    hours: record?.business_hours || CONTACT.hours,
    aboutIntro: record?.about_intro || '',
    highlightsEnabled: !!record?.highlights_enabled,
    highlights: record?.highlights || [],
  };
}