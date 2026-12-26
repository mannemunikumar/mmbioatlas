import type React from 'react';
import { AtlasView } from '../types';
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_WIDTH,
  VALID_VIEWS,
  getPageSeo,
  getViewPath,
} from '../data/seo';

const VALID_VIEW_SET: ReadonlySet<string> = new Set<string>(VALID_VIEWS);

export { getViewPath };

export function parseViewFromPathname(pathname: string): AtlasView | null {
  const cleaned = pathname.replace(/\/+$/, '').replace(/^\/+/, '').trim().toLowerCase();
  if (!cleaned || cleaned === 'index.html' || cleaned === 'overview') {
    return 'overview';
  }
  return VALID_VIEW_SET.has(cleaned) ? (cleaned as AtlasView) : null;
}

export function parseViewFromHash(hash: string): AtlasView | null {
  if (!hash) return null;
  const cleaned = hash.replace(/^#\/?/, '').replace(/\/+$/, '').trim().toLowerCase();
  if (!cleaned) return null;
  return VALID_VIEW_SET.has(cleaned) ? (cleaned as AtlasView) : null;
}

export function resolveInitialView(
  pathname: string,
  hash: string
): { view: AtlasView; fromLegacyHash: boolean } {
  const hashView = parseViewFromHash(hash);
  if (hashView) {
    return { view: hashView, fromLegacyHash: true };
  }
  const pathView = parseViewFromPathname(pathname);
  return { view: pathView ?? 'overview', fromLegacyHash: false };
}

export function isModifiedClick(event: React.MouseEvent<HTMLAnchorElement>): boolean {
  return (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  );
}

export function handleViewLinkClick(
  event: React.MouseEvent<HTMLAnchorElement>,
  view: AtlasView,
  onSelectView: (view: AtlasView) => void,
  onAfterNavigate?: () => void
): void {
  if (isModifiedClick(event)) {
    return;
  }
  event.preventDefault();
  onSelectView(view);
  onAfterNavigate?.();
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonicalLink(href: string): void {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applySeoMeta(view: AtlasView): void {
  if (typeof document === 'undefined') return;
  const meta = getPageSeo(view);
  document.title = meta.title;
  upsertMetaTag('name', 'description', meta.description);
  upsertCanonicalLink(meta.canonical);
  upsertMetaTag('property', 'og:title', meta.ogTitle);
  upsertMetaTag('property', 'og:description', meta.ogDescription);
  upsertMetaTag('property', 'og:url', meta.ogUrl);
  upsertMetaTag('property', 'og:image', meta.ogImage || DEFAULT_OG_IMAGE);
  upsertMetaTag('property', 'og:image:width', DEFAULT_OG_IMAGE_WIDTH);
  upsertMetaTag('property', 'og:image:height', DEFAULT_OG_IMAGE_HEIGHT);
  upsertMetaTag('property', 'og:image:alt', DEFAULT_OG_IMAGE_ALT);
  upsertMetaTag('name', 'twitter:card', meta.twitterCard);
  upsertMetaTag('name', 'twitter:title', meta.twitterTitle);
  upsertMetaTag('name', 'twitter:description', meta.twitterDescription);
  upsertMetaTag('name', 'twitter:image', meta.twitterImage || DEFAULT_OG_IMAGE);
}
