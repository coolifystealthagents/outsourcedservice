import type { ReactNode } from 'react';
import { ArticleTocRail } from './article-toc-rail';

type Block = { heading: string; paragraphs: readonly string[]; list?: readonly string[] };
type Table = { headers: readonly string[]; rows: readonly (readonly string[])[] };
type Section = Block & { subsections?: readonly Block[]; table?: Table };
type FaqItem = { q: string; a: string };
type Source = { label: string; url: string };
type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category?: string;
  minutes?: number;
  published: string;
  image: string;
  intro?: readonly string[];
  sections: readonly Section[];
  sources: readonly Source[];
  faq?: readonly FaqItem[];
  references?: readonly string[];
  service?: string;
  related?: readonly string[];
};

function headingId(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function displayDate(value: string) {
  return new Date(`${value}T00:00:00Z`).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

const RELATED_TITLES: Record<string, string> = {
  'top-50-outsourced-service-companies':
    'Top 50 Outsourced Service Companies and Specialist Providers',
};

const INLINE = /(\[[^\]]+\]\([^)]+\)|\*[^*]+\*|https?:\/\/[^\s)]+)/g;
const LINK = /^\[([^\]]+)\]\(([^)]+)\)$/;

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(INLINE).filter((part) => part !== '');
  return parts.map((part, index) => {
    const key = `${keyPrefix}-${index}`;
    const link = part.match(LINK);
    if (link) {
      return (
        <a key={key} href={link[2]}>
          {link[1]}
        </a>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={key}>{part.slice(1, -1)}</em>;
    }
    if (/^https?:\/\//.test(part)) {
      return (
        <a key={key} href={part}>
          {part}
        </a>
      );
    }
    return <span key={key}>{part}</span>;
  });
}

function CtaBanner({
  eyebrow,
  heading,
  href,
  label,
}: {
  eyebrow: string;
  heading: string;
  href: string;
  label: string;
}) {
  return (
    <aside className="cso-banner" aria-label={eyebrow}>
      <div className="cso-banner-copy">
        <p className="cso-banner-eyebrow">{eyebrow}</p>
        <p className="cso-banner-heading">{heading}</p>
      </div>
      <a className="cso-banner-btn owner-sheet-banner-button" href={href}>
        {label}
      </a>
    </aside>
  );
}

export function CustomerServiceOutsourcingArticle({ post }: { post: Post }) {
  const banner = {
    eyebrow: 'Customer support services',
    heading: 'Enhance your customer experience with our expert support team',
    href: '/contact-us',
    label: 'Talk to our team',
  };
  return (
    <div className="cso-page">
      <header className="cso-hero">
        <div className="cso-hero-copy">
          <p className="eyebrow">{post.category || 'Customer service'} guide</p>
          <h1>{post.title}</h1>
          <p className="lead">{post.excerpt}</p>
          <div className="article-date">
            Published <time dateTime={post.published}>{displayDate(post.published)}</time>
            {post.minutes ? <> &middot; {post.minutes} minute read</> : null}
          </div>
        </div>
        <img className="cso-hero-img" src={post.image} alt={post.title} width="1200" height="630" />
      </header>
      <div className="cso-grid">
        <aside className="cso-rail-col" aria-label="Article contents">
          <ArticleTocRail
            scope="#cso-body"
            ctaEyebrow="Plan your handoff"
            ctaHeading="Want a second set of eyes on your support handoff?"
            ctaLabel="Request a consultation"
            ctaHref="/contact-us"
          />
        </aside>
        <div className="cso-main" id="cso-body" data-article-body>
          <CtaBanner eyebrow="Start here" heading={banner.heading} href={banner.href} label={banner.label} />
          {post.intro?.map((paragraph) => (
            <p key={paragraph.slice(0, 60)}>{renderInline(paragraph, 'intro')}</p>
          ))}
          {post.sections.map((section, sectionIndex) => (
            <div key={section.heading}>
              {sectionIndex === 3 ? (
                <CtaBanner eyebrow="Plan the handoff" heading={banner.heading} href={banner.href} label={banner.label} />
              ) : null}
              <section>
                <h2 id={headingId(section.heading)}>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 60)}>{renderInline(paragraph, section.heading)}</p>
                ))}
                {section.table ? (
                  <div className="table-wrap">
                    <table className="article-table">
                      <thead>
                        <tr>
                          {section.table.headers.map((header) => (
                            <th key={header}>{header}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rowIndex) => (
                          <tr key={rowIndex}>
                            {row.map((cell) => (
                              <td key={cell}>{renderInline(cell, `${section.heading}-cell`)}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
                {section.list?.length ? (
                  <ol>
                    {section.list.map((item) => (
                      <li key={item.slice(0, 50)}>{renderInline(item, section.heading)}</li>
                    ))}
                  </ol>
                ) : null}
                {section.subsections?.map((sub) => (
                  <div key={sub.heading} className="cso-subsection">
                    <h3 id={headingId(sub.heading)}>{sub.heading}</h3>
                    {sub.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 60)}>{renderInline(paragraph, sub.heading)}</p>
                    ))}
                    {sub.list?.length ? (
                      <ol>
                        {sub.list.map((item) => (
                          <li key={item.slice(0, 50)}>{renderInline(item, sub.heading)}</li>
                        ))}
                      </ol>
                    ) : null}
                  </div>
                ))}
              </section>
            </div>
          ))}
          {post.faq?.length ? (
            <section>
              <h2 id="frequently-asked-questions">Frequently Asked Questions</h2>
              {post.faq.map((item) => (
                <div key={item.q} className="cso-faq-item">
                  <h3 id={headingId(item.q)}>{item.q}</h3>
                  <p>{renderInline(item.a, item.q)}</p>
                </div>
              ))}
            </section>
          ) : null}
          <CtaBanner eyebrow="Ready when you are" heading={banner.heading} href={banner.href} label={banner.label} />
          {post.related?.length ? (
            <section>
              <h2 id="related-guides" data-toc="skip">Related guides</h2>
              <ul>
                {post.related.map((slug) => (
                  <li key={slug}>
                    <a href={`/blog/${slug}`}>{RELATED_TITLES[slug] || slug.replace(/-/g, ' ')}</a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <section className="cso-references">
            <h2 id="references" data-toc="skip">References</h2>
            <ol>
              {(post.references || []).map((ref) => (
                <li key={ref.slice(0, 60)}>{renderInline(ref, 'ref')}</li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
