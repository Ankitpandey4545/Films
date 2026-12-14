import type { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap { const base = process.env.NEXT_PUBLIC_SITE_URL; if (!base) return []; return ['', '/about', '/services', '/portfolio', '/films', '/contact'].map(path => ({ url: `${base.replace(/\/$/, '')}${path}`, lastModified: new Date() })); }
