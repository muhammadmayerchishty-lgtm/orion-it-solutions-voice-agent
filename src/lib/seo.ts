import { useEffect } from 'react';
import type { AppRoute } from './router';
import { ROUTE_SEO } from '../data/seo-content';
export { SITE_URL, ROUTE_SEO } from '../data/seo-content';

function upsertMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertJsonLd(schemaObject: Record<string, unknown>) {
  let scriptEl = document.head.querySelector<HTMLScriptElement>(
    'script[type="application/ld+json"]'
  );
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(schemaObject, null, 2);
}

export function usePageSeo(route: AppRoute) {
  useEffect(() => {
    const meta = ROUTE_SEO[route];
    document.title = meta.title;
    upsertMetaTag('name', 'description', meta.description);
    upsertLinkTag('canonical', meta.canonical);

    upsertMetaTag('property', 'og:type', meta.ogType);
    upsertMetaTag('property', 'og:title', meta.ogTitle);
    upsertMetaTag('property', 'og:description', meta.ogDescription);
    upsertMetaTag('property', 'og:url', meta.ogUrl);
    upsertMetaTag('property', 'og:image', meta.ogImage);
    upsertMetaTag('property', 'og:image:alt', meta.ogImageAlt);

    upsertMetaTag('name', 'twitter:title', meta.twitterTitle);
    upsertMetaTag('name', 'twitter:description', meta.twitterDescription);
    upsertMetaTag('name', 'twitter:image', meta.twitterImage);

    upsertJsonLd(meta.jsonLd);
  }, [route]);
}
