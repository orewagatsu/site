export interface SitemapUrl {
  loc: string;
  lastmod?: string;
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}

export interface SitemapPost {
  slug: string;
  published_at?: string | Date | null;
  created_at?: string | Date | null;
  updated_at?: string | Date | null;
}

export declare function generateSitemap(
  posts?: SitemapPost[],
  baseUrl?: string,
): string;

export declare function generateRobotsTxt(baseUrl?: string): string;

export declare function getLocalBusinessSchema(): Record<string, unknown>;
