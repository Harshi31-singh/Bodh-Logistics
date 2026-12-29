import { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
<<<<<<< HEAD
import { COUNTRIES } from '@/lib/countries';
=======
import { COUNTRIES } from '@/lib/blog/countries';
>>>>>>> 2cb193be606776a8ba198d57d5cad65645a5b9ae

const FALLBACK = COUNTRIES.map((item, index) => ({
  ...item,
  status: 'proposed',
  route: `India → ${item.country}`,
  order: index,
}));

/** Destination records from the admin-managed table, falling back to the built-in list. */
export default function useDestinations() {
  const [destinations, setDestinations] = useState(FALLBACK);

  useEffect(() => {
    base44.entities.Destination.filter({ active: true }, { sort: 'order', limit: 200 })
      .then((page) => {
        const items = page.items ?? page;
        if (items && items.length > 0) setDestinations(items);
      })
      .catch(() => {
        /* keep the published defaults when the table is unavailable */
      });
  }, []);

  return destinations;
}