import { useEffect } from 'react';
import { SITE_URL } from '@/lib/blog/brand';

function upsertMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

const DEFAULT_IMAGE =
  'https://media.base44.com/images/public/6aea0a41e416eb89628045a4/8cb2887a7_generated_628fdeb1.png';

/** Builds the JSON-LD payload, combining a breadcrumb trail and any page schema. */
function buildPayload(breadcrumbs, jsonLd) {
  const parts = [];

  if (breadcrumbs && breadcrumbs.length > 0) {
    parts.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: `${SITE_URL}${crumb.path}`,
      })),
    });
  }

  if (Array.isArray(jsonLd)) parts.push(...jsonLd);
  else if (jsonLd) parts.push(jsonLd);

  if (parts.length === 0) return '';
  if (parts.length === 1) {
    const [single] = parts;
    return JSON.stringify({ '@context': 'https://schema.org', ...single });
  }

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': parts.map((part) => {
      const clone = { ...part };
      delete clone['@context'];
      return clone;
    }),
  });
}

export default function Seo({
  title,
  description,
  path = '/',
  type = 'website',
  jsonLd,
  breadcrumbs,
  image = DEFAULT_IMAGE,
}) {
  const url = `${SITE_URL}${path}`;
  const json = buildPayload(breadcrumbs, jsonLd);

  useEffect(() => {
    if (title) document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:image', image);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', image);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);

    const existing = document.getElementById('seo-jsonld');
    if (existing) existing.remove();
    if (json) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'seo-jsonld';
      script.textContent = json;
      document.head.appendChild(script);
    }
  }, [title, description, url, type, json, image]);

  return null;
}