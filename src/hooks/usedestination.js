
import { useEffect, useState } from "react"
import { base44 } from "@/api/base44client"
import { COUNTRIES } from "@/lib/blog/countries"

const FALLBACK = COUNTRIES.map((item, index) => ({
  ...item,
  status: "proposed",
  route: `India → ${item.country}`,
  order: index,
}))

/**
 * Destination records from the admin-managed table,
 * falling back to the built-in country list.
 */
export default function useDestinations() {
  const [destinations, setDestinations] = useState(FALLBACK)

  useEffect(() => {
    base44.entities.Destination.filter(
      { active: true },
      { sort: "order", limit: 200 }
    )
      .then((page) => {
        const items = page.items ?? page

        if (items && items.length > 0) {
          setDestinations(items)
        }
      })
      .catch(() => {
        // Keep the published defaults when the table is unavailable.
      })
  }, [])

  return destinations
}
