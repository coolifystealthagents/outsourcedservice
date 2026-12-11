import { publishedServiceSlugs } from "../services/published-service-data";
import aug19Meta from '../aug19-meta.json';import aug20Meta from '../aug20-meta.json';
import aug21Meta from '../aug21-meta.json';import { fleetServices, researchPosts } from '../fleet-content';
import { blogPosts, generatedBlogPosts, batchBlogPosts, august13BlogPosts, august14BlogPosts, august17BlogPosts } from '../data';
import { august23BlogPosts } from '../aug23-content';

import { isPrunedPath } from '../pruned-paths';
const base = 'https://outsourcedservice.com';

export async function GET() {
  const pages = ['/', '/services', '/blog', '/blog/top-50-outsourced-service-companies', '/research', '/contact-us', '/privacy', '/terms', '/cancellation-policy'];
    const aug21Entries = Object.entries(aug21Meta).sort(([slugA], [slugB]) => slugA.localeCompare(slugB));
  const aug21Blog = aug21Entries.filter(([, item]) => item.family === 'blog').map(([slug]) => ({ slug }));
  const aug21Research = aug21Entries.filter(([, item]) => item.family === 'research').map(([slug]) => ({ slug }));
  const aug20Entries = Object.entries(aug20Meta).sort(([slugA], [slugB]) => slugA.localeCompare(slugB));
  const aug20Blog = aug20Entries.filter(([, item]) => item.family === 'blog').map(([slug]) => ({ slug }));
  const aug20Research = aug20Entries.filter(([, item]) => item.family === 'research').map(([slug]) => ({ slug }));
  const allBlog = [...august23BlogPosts, ...aug21Blog, ...aug20Blog, ...august17BlogPosts, ...august14BlogPosts, ...august13BlogPosts, ...blogPosts, ...generatedBlogPosts.map((item) => ({ slug: item[0] })), ...batchBlogPosts.map((item) => ({ slug: item.slug }))].filter((p) => !isPrunedPath(`/blog/${p.slug}`));
  const blogPages = Array.from({ length: Math.max(1, Math.ceil(allBlog.length / 20)) }, (_, i) => i + 1).filter((n) => n > 1).map((n) => `/blog/page/${n}`);
  const aug19Paths = Object.entries(aug19Meta).map(([slug, value]) => `/${(value as { family: string }).family}/${slug}`);
  const urls = Array.from(new Set([...pages, ...publishedServiceSlugs.map(slug=>`/services/${slug}`),...fleetServices.map((s) => `/services/${s.slug}`), ...allBlog.map((p) => `/blog/${p.slug}`), ...blogPages, ...aug21Research.map((p) => `/research/${p.slug}`), ...aug20Research.map((p) => `/research/${p.slug}`), ...researchPosts.map((p) => `/research/${p.slug}`), ...aug19Paths])).filter((p) => !isPrunedPath(p));
  const lastmodByPath = new Map<string, string>();
  for (const post of allBlog) if ("published" in post && typeof post.published === "string") lastmodByPath.set(`/blog/${post.slug}`, post.published);
  for (const post of researchPosts) if (typeof post.published === "string") lastmodByPath.set(`/research/${post.slug}`, post.published);
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((x) => `<url><loc>${x === "/" ? base : `${base}${x}`}</loc>${lastmodByPath.has(x) ? `<lastmod>${lastmodByPath.get(x)}</lastmod>` : ""}</url>`).join("")}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
