import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/book-demo', '/policies', '/policies/privacy', '/policies/terms', '/policies/refunds', '/policies/pricing', '/policies/contact'];
  return pages.map((page) => ({ url: `https://www.pragyan-academy.in${page}/`, lastModified: new Date() }));
}
