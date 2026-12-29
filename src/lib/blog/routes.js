import { ROUTE_PAGES } from './routePages.js';

// Corridors Bodh Logistics accepts enquiries for. Nothing here is a promise of
// service: each card states that feasibility is confirmed in writing.
export const SHIPPING_ROUTES = [
  { from: 'India', to: 'Nepal', fromCode: 'IN', toCode: 'NP', modes: ['Road', 'Air'] },
  { from: 'India', to: 'Bhutan', fromCode: 'IN', toCode: 'BT', modes: ['Road', 'Air'] },
  { from: 'Bhutan', to: 'India', fromCode: 'BT', toCode: 'IN', modes: ['Road', 'Air'], reverse: true },
  { from: 'India', to: 'United States', fromCode: 'IN', toCode: 'US', modes: ['Air', 'Sea'] },
  { from: 'India', to: 'United Kingdom', fromCode: 'IN', toCode: 'GB', modes: ['Air', 'Sea'] },
  { from: 'India', to: 'United Arab Emirates', fromCode: 'IN', toCode: 'AE', modes: ['Air', 'Sea'] },
  { from: 'India', to: 'Canada', fromCode: 'IN', toCode: 'CA', modes: ['Air', 'Sea'] },
  { from: 'India', to: 'Australia', fromCode: 'IN', toCode: 'AU', modes: ['Air', 'Sea'] },
  { from: 'India', to: 'Singapore', fromCode: 'IN', toCode: 'SG', modes: ['Air', 'Sea'] },
  { from: 'India', to: 'Germany', fromCode: 'IN', toCode: 'DE', modes: ['Air', 'Sea'] },
  { from: 'India', to: 'France', fromCode: 'IN', toCode: 'FR', modes: ['Air', 'Sea'] },
  { from: 'India', to: 'Saudi Arabia', fromCode: 'IN', toCode: 'SA', modes: ['Air', 'Sea'] },
  { from: 'India', to: 'Qatar', fromCode: 'IN', toCode: 'QA', modes: ['Air', 'Sea'] },
  { from: 'India', to: 'Malaysia', fromCode: 'IN', toCode: 'MY', modes: ['Air', 'Sea'] },
  { from: 'India', to: 'South Africa', fromCode: 'IN', toCode: 'ZA', modes: ['Air', 'Sea'] },
];

const PATH_BY_PAIR = Object.fromEntries(
  Object.values(ROUTE_PAGES).map((page) => [`${page.from}|${page.to}`, page.path])
);

/** Published route page for a corridor, or the request form when none is published yet. */
export const routePath = (route) =>
  PATH_BY_PAIR[`${route.from}|${route.to}`] ||
  `/raise-request?destination=${encodeURIComponent(route.to)}`;

/** Published route page from India to a destination country, if one exists. */
export const pathForCountry = (country) => PATH_BY_PAIR[`India|${country}`] || '';