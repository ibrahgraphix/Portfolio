import {useEffect} from 'react';
import {siteConfig} from '../config/site';

interface SeoProps {
  title: string;
  description: string;
  path: string;
}

function setMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function usePageSeo({title, description, path}: SeoProps) {
  useEffect(() => {
    const fullTitle = path === '/' ? `${siteConfig.name} — ${siteConfig.title}` : `${title} | ${siteConfig.name}`;
    document.title = fullTitle;

    const canonicalBase = siteConfig.siteUrl.replace(/\/$/, '');
    const canonicalUrl = `${canonicalBase}${path === '/' ? '' : path}`;

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description, path]);
}
