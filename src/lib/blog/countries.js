// Intended service destinations. Availability is never implied: every route is
// shown as "Request Route Availability" until an admin marks it confirmed.
export const REGIONS = [
  'Asia',
  'Middle East',
  'Europe',
  'North America',
  'South America',
  'Africa',
  'Oceania',
];

export const COUNTRIES = [
  { country: 'Nepal', code: 'NP', region: 'Asia' },
  { country: 'Bhutan', code: 'BT', region: 'Asia' },
  { country: 'Bangladesh', code: 'BD', region: 'Asia' },
  { country: 'Sri Lanka', code: 'LK', region: 'Asia' },
  { country: 'Maldives', code: 'MV', region: 'Asia' },
  { country: 'Singapore', code: 'SG', region: 'Asia' },
  { country: 'Malaysia', code: 'MY', region: 'Asia' },
  { country: 'Thailand', code: 'TH', region: 'Asia' },
  { country: 'Indonesia', code: 'ID', region: 'Asia' },
  { country: 'Vietnam', code: 'VN', region: 'Asia' },
  { country: 'Philippines', code: 'PH', region: 'Asia' },
  { country: 'China', code: 'CN', region: 'Asia' },
  { country: 'Japan', code: 'JP', region: 'Asia' },
  { country: 'South Korea', code: 'KR', region: 'Asia' },
  { country: 'Hong Kong', code: 'HK', region: 'Asia' },
  { country: 'Cambodia', code: 'KH', region: 'Asia' },
  { country: 'Myanmar', code: 'MM', region: 'Asia' },
  { country: 'Laos', code: 'LA', region: 'Asia' },
  { country: 'Mongolia', code: 'MN', region: 'Asia' },
  { country: 'Kazakhstan', code: 'KZ', region: 'Asia' },
  { country: 'United Arab Emirates', code: 'AE', region: 'Middle East' },
  { country: 'Saudi Arabia', code: 'SA', region: 'Middle East' },
  { country: 'Qatar', code: 'QA', region: 'Middle East' },
  { country: 'Kuwait', code: 'KW', region: 'Middle East' },
  { country: 'Oman', code: 'OM', region: 'Middle East' },
  { country: 'Bahrain', code: 'BH', region: 'Middle East' },
  { country: 'Jordan', code: 'JO', region: 'Middle East' },
  { country: 'Israel', code: 'IL', region: 'Middle East' },
  { country: 'Iraq', code: 'IQ', region: 'Middle East' },
  { country: 'Turkey', code: 'TR', region: 'Middle East' },
  { country: 'United Kingdom', code: 'GB', region: 'Europe' },
  { country: 'Germany', code: 'DE', region: 'Europe' },
  { country: 'France', code: 'FR', region: 'Europe' },
  { country: 'Italy', code: 'IT', region: 'Europe' },
  { country: 'Spain', code: 'ES', region: 'Europe' },
  { country: 'Netherlands', code: 'NL', region: 'Europe' },
  { country: 'Belgium', code: 'BE', region: 'Europe' },
  { country: 'Switzerland', code: 'CH', region: 'Europe' },
  { country: 'Austria', code: 'AT', region: 'Europe' },
  { country: 'Sweden', code: 'SE', region: 'Europe' },
  { country: 'Norway', code: 'NO', region: 'Europe' },
  { country: 'Denmark', code: 'DK', region: 'Europe' },
  { country: 'Poland', code: 'PL', region: 'Europe' },
  { country: 'Portugal', code: 'PT', region: 'Europe' },
  { country: 'Ireland', code: 'IE', region: 'Europe' },
  { country: 'United States', code: 'US', region: 'North America' },
  { country: 'Canada', code: 'CA', region: 'North America' },
  { country: 'Mexico', code: 'MX', region: 'North America' },
  { country: 'Brazil', code: 'BR', region: 'South America' },
  { country: 'Argentina', code: 'AR', region: 'South America' },
  { country: 'Chile', code: 'CL', region: 'South America' },
  { country: 'Colombia', code: 'CO', region: 'South America' },
  { country: 'Peru', code: 'PE', region: 'South America' },
  { country: 'South Africa', code: 'ZA', region: 'Africa' },
  { country: 'Kenya', code: 'KE', region: 'Africa' },
  { country: 'Nigeria', code: 'NG', region: 'Africa' },
  { country: 'Egypt', code: 'EG', region: 'Africa' },
  { country: 'Tanzania', code: 'TZ', region: 'Africa' },
  { country: 'Ghana', code: 'GH', region: 'Africa' },
  { country: 'Morocco', code: 'MA', region: 'Africa' },
  { country: 'Australia', code: 'AU', region: 'Oceania' },
  { country: 'New Zealand', code: 'NZ', region: 'Oceania' },
];

export const flagUrl = (code, width = 80) =>
  `https://flagcdn.com/w${width}/${String(code || '').toLowerCase()}.png`;

export const countrySlug = (country) =>
  String(country || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const routeTitle = (country, origin = 'India') => `${origin} to ${country}`;

export const groupByRegion = (list = COUNTRIES) =>
  REGIONS.map((region) => ({
    region,
    items: list.filter((item) => (item.region || 'Asia') === region),
  })).filter((group) => group.items.length > 0);