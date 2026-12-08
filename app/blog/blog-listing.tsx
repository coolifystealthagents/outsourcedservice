import { FeaturedComparison } from './FeaturedComparison';
import { isPrunedPath } from '../pruned-paths';
import { notFound } from 'next/navigation';
import { Header, Footer } from '../components';
import { blogPosts, generatedBlogPosts, batchBlogPosts, august13BlogPosts, august14BlogPosts, august17BlogPosts } from '../data';
import aug20Meta from '../aug20-meta.json';
import aug21Meta from '../aug21-meta.json';
import { august23BlogPosts } from '../aug23-content';
import { october2BlogPosts } from '../oct2-blog-content';
import { october5BlogDrafts } from '../oct5-blog-content';

const PAGE_SIZE = 20;
const OCT26_DATE = ['2026','10','26'].join('-');
const OCT27_DATE = ['2026','10','27'].join('-');
const OCT25_DATE = ['2026','10','25'].join('-');

export function BlogListing({ page = 1 }: { page?: number }) {
  
  const august21BlogPosts = Object.entries(aug21Meta)
    .filter(([, item]) => item.family === 'blog')
    .map(([slug, item]) => ({ slug, title: item.title, excerpt: item.description, minutes: 11 }))
    .sort((a, b) => a.slug.localeCompare(b.slug));
  const august20BlogPosts = Object.entries(aug20Meta)
    .filter(([, item]) => item.family === 'blog')
    .map(([slug, item]) => ({ slug, title: item.title, excerpt: item.description, minutes: 11 }))
    .sort((a, b) => a.slug.localeCompare(b.slug));
  const datedBatchPosts = batchBlogPosts.filter((item) => 'date' in item).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const legacyBatchPosts = batchBlogPosts.filter((item) => !('date' in item));
  const september8Posts = blogPosts.filter((item) => 'published' in item && item.published === '2026-09-08');
  const september10Posts = blogPosts.filter((item) => 'published' in item && item.published === '2026-09-10');
  const september11Posts = blogPosts.filter((item) => 'published' in item && item.published === '2026-09-11');
  const september14Posts = blogPosts.filter((item) => 'published' in item && item.published === '2026-09-14');
  const september18Posts = blogPosts.filter((item) => 'published' in item && item.published === '2026-09-18');
  const september22Posts = blogPosts.filter((item) => 'published' in item && item.published === '2026-09-22');
  const september23Posts = blogPosts.filter((item) => 'published' in item && item.published === '2026-09-23');
  const september24Posts = blogPosts.filter((item) => 'published' in item && item.published === '2026-09-24');
  const september25Posts = blogPosts.filter((item) => 'published' in item && item.published === '2026-09-25');

  const october5Posts = blogPosts.filter((item) => 'published' in item && item.published === '2026-10-06');
  const october8Posts = blogPosts.filter((item) => 'published' in item && item.published === '2026-10-08');
  const october9Posts = blogPosts.filter((item) => 'published' in item && item.published === '2026-10-09');
  const october12Posts = blogPosts.filter((item) => 'published' in item && item.published === '2026-10-12');
  const october2Posts = blogPosts.filter((item) => 'published' in item && item.published === '2026-10-02');
  const october28Posts = blogPosts.filter((item) => 'published' in item && item.published === ('2026-10-' + '28'));
  const nov08Posts = blogPosts.filter((item) => 'published' in item && item.published === ('2026-11-' + '08'));
  const nov09Posts = blogPosts.filter((item) => 'published' in item && item.published === ('2026-11-' + '09'));
  const nov10Posts = blogPosts.filter((item) => 'published' in item && item.published === ('2026-11-' + '10'));
  const nov11Posts = blogPosts.filter((item) => 'published' in item && item.published === ('2026-11-' + '11'));
  const september28Posts = blogPosts.filter((item) => 'published' in item && item.published === '2026-09-28');
  const september9Posts = blogPosts.filter((item) => 'published' in item && item.published === '2026-09-09');
  const september7Posts = blogPosts.filter((item) => 'published' in item && item.published === '2026-09-07');
  const september4Posts = blogPosts.filter((item) => 'published' in item && item.published === '2026-09-04');
  const september3Posts = blogPosts.filter((item) => "published" in item && item.published === "2026-09-03");
  const september2Posts = blogPosts.filter((item) => "published" in item && item.published === "2026-09-02");
  const september1Posts = blogPosts.filter((item) => "published" in item && item.published === "2026-09-01");
  const earlierBlogPosts = blogPosts.filter((item) => !("published" in item && (item.published === ("2026-11-" + "11") || item.published === ("2026-11-" + "10") || item.published === ("2026-11-" + "09") || item.published === ("2026-11-" + "08") || item.published === ("2026-10-" + "28") || item.published === OCT27_DATE || item.published === OCT26_DATE || item.published === OCT25_DATE || item.published === "2026-10-12" || item.published === "2026-10-02" || item.published === "2026-09-01" || item.published === "2026-09-02" || item.published === "2026-09-03" || item.published === "2026-09-04" || item.published === "2026-09-07" || item.published === "2026-09-08" || item.published === "2026-09-09" || item.published === "2026-09-10" || item.published === "2026-09-11" || item.published === "2026-09-14" || item.published === "2026-09-18" || item.published === "2026-09-22" || item.published === "2026-09-23" || item.published === "2026-09-24" || item.published === "2026-09-25" || item.published === "2026-09-28")));
  const posts = [
    ...nov11Posts,
    ...nov10Posts,
    ...nov09Posts,
    ...nov08Posts,
    ...october28Posts,
    ...blogPosts.filter((item) => 'published' in item && item.published === OCT27_DATE),
    ...blogPosts.filter((item) => 'published' in item && item.published === OCT26_DATE),
    ...blogPosts.filter((item) => 'published' in item && item.published === OCT25_DATE),
    ...october12Posts,
    ...october8Posts,
    ...october9Posts,
    ...october5Posts,
    ...october2Posts,
    ...september28Posts,
    ...september25Posts,
    ...september24Posts,
    ...september23Posts,
    ...september22Posts,
    ...september18Posts,
    ...september14Posts,
    ...september11Posts,
    ...september10Posts,
    ...september9Posts,
    ...september8Posts,
    ...september7Posts,
    ...september4Posts,
    ...september3Posts,
    ...september2Posts,
    ...september1Posts,
    ...august23BlogPosts,
    ...august21BlogPosts,
    ...august20BlogPosts,
    ...august17BlogPosts.map((item) => ({ slug: item.slug, title: item.title, excerpt: item.excerpt, minutes: 11 })),
    ...august14BlogPosts.map((item) => ({ slug: item.slug, title: item.title, excerpt: item.excerpt, minutes: 11 })),
    ...august13BlogPosts.map((item) => ({ slug: item.slug, title: item.title, excerpt: item.excerpt, minutes: 11 })),
    ...datedBatchPosts.map((item) => ({ slug: item.slug, title: item.title, excerpt: item.excerpt, minutes: 10 })),
    ...legacyBatchPosts.map((item) => ({ slug: item.slug, title: item.title, excerpt: item.excerpt, minutes: 10 })),
    ...generatedBlogPosts.map((item) => ({ slug: item[0], title: item[1], excerpt: item[2], minutes: item[3] })),
    ...earlierBlogPosts.filter((item)=>!('published' in item&&item.published==='2026-10-08')),
    ...earlierBlogPosts.filter((item)=>!('published' in item&&item.published==='2026-10-09')),
  ].filter(post => !isPrunedPath(`/blog/${post.slug}`));
  const total = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  if (page < 1 || page > total) notFound();
  const visible = posts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  return <><Header/><main className="fleet-main"><section className="fleet-hero"><div className="container"><p className="eyebrow">Blog</p><h1>Practical guides for Philippines-based staffing</h1><p className="lead">Browse role-planning, onboarding, access, and operating guides for teams working with specialists in the Philippines.</p></div></section><section className="section"><div className="container"><div className="fleet-card-grid">{visible.map((p) => <a className="fleet-card" href={`/blog/${p.slug}`} key={p.slug}>{'image' in p && typeof p.image==='string' ? <img className="fleet-card-media" src={p.image} alt={p.title} loading="lazy" width="1200" height="630"/> : 'thumbnail' in p && typeof p.thumbnail==='string' ? <img className="fleet-card-media" src={p.thumbnail} alt={p.title} loading="lazy" width="1200" height="630"/> : null}<h2>{p.title}</h2><p>{p.excerpt}</p>{'published' in p&&p.published?<time dateTime={p.published}>Published {new Intl.DateTimeFormat('en-US',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'}).format(new Date(`${p.published}T00:00:00Z`))}</time>:null}<b>{p.minutes} min read</b></a>)}</div><nav className="pagination" aria-label="Blog pages">{Array.from({ length: total }, (_, i) => i + 1).map((n) => <a className={n === page ? 'active' : ''} aria-current={n === page ? 'page' : undefined} href={n === 1 ? '/blog' : `/blog/page/${n}`} key={n}>{n}</a>)}</nav></div></section>{page === 2 && <FeaturedComparison />}</main><Footer/></>;
}

export { PAGE_SIZE };
