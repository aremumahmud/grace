import { useMemo, useState } from 'react';
import Seo from '../components/seo/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import Icon from '../components/ui/Icon.jsx';
import PostCard from '../components/ui/PostCard.jsx';
import { Link } from 'react-router-dom';
import { posts, categories } from '../data/blog.js';
import { formatDate } from '../utils/format.js';
import { business } from '../data/business.js';
import { breadcrumbSchema } from '../utils/structuredData.js';

const PAGE_SIZE = 6;

export default function Blog() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [page, setPage] = useState(1);

  const featured = posts.find((p) => p.featured) || posts[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const matchCat = category === 'All' || p.category === category;
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [query, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const onFilterChange = (fn) => {
    fn();
    setPage(1);
  };

  const trail = [{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }];

  return (
    <>
      <Seo
        title="Blog — Guidance for Families"
        description="Practical writing on senior care, dementia, VA benefits and paying for care in Texas, from the Grace & Valor Senior Care team."
        path="/blog"
        keywords="senior care blog, dementia care guidance, VA benefits home care Texas, paying for home care, caregiver advice"
        jsonLd={breadcrumbSchema(trail)}
      />

      <section className="page-intro">
        <div className="wrap">
          <Breadcrumbs trail={trail} />
          <span className="eyebrow"><span className="i"><Icon name="book" size={16} /></span>Blog</span>
          <h1>Guidance for families</h1>
          <p className="lead" style={{ maxWidth: '720px' }}>
            Practical writing on senior care, dementia, VA benefits and paying for care in Texas.
          </p>
        </div>
      </section>

      {/* Featured post */}
      <section style={{ paddingTop: '20px', paddingBottom: '40px' }}>
        <div className="wrap">
          <article className="post reveal" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', alignItems: 'stretch' }}>
            <Link to={`/blog/${featured.slug}`} className="thumb" aria-label={featured.title} style={{ aspectRatio: 'auto' }}>
              <img src={featured.image} alt={featured.title} width="640" height="400" />
            </Link>
            <div className="bd" style={{ padding: '32px' }}>
              <div className="cat">Featured · {featured.category}</div>
              <h2 style={{ fontSize: '28px', marginBottom: '12px' }}>
                <Link to={`/blog/${featured.slug}`}>{featured.title}</Link>
              </h2>
              <p>{featured.excerpt}</p>
              <div className="meta" style={{ marginTop: '14px' }}>{formatDate(featured.date)}</div>
              <Link to={`/blog/${featured.slug}`} className="more" style={{ marginTop: '16px' }}>
                Read article <span className="i"><Icon name="arrow" size={15} /></span>
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* Tools + grid */}
      <section className="alt">
        <div className="wrap">
          <div className="blog-tools">
            <div className="search-box">
              <span className="i"><Icon name="search" size={18} /></span>
              <input
                type="search"
                aria-label="Search articles"
                placeholder="Search articles…"
                value={query}
                onChange={(e) => onFilterChange(() => setQuery(e.target.value))}
              />
            </div>
            <div className="chips" role="group" aria-label="Filter by category">
              {['All', ...categories].map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`chip${category === c ? ' active' : ''}`}
                  aria-pressed={category === c}
                  onClick={() => onFilterChange(() => setCategory(c))}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {visible.length > 0 ? (
            <div className="posts">
              {visible.map((p) => <PostCard key={p.slug} post={p} />)}
            </div>
          ) : (
            <p className="center lead" style={{ padding: '40px 0' }}>
              No articles match your search. Try a different term or category.
            </p>
          )}

          {totalPages > 1 && (
            <nav className="pagination" aria-label="Blog pagination">
              <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={current === 1} aria-label="Previous page">‹</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button key={n} className={n === current ? 'active' : ''} aria-current={n === current ? 'page' : undefined} onClick={() => setPage(n)}>{n}</button>
              ))}
              <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={current === totalPages} aria-label="Next page">›</button>
            </nav>
          )}
        </div>
      </section>

      <section className="center" style={{ paddingBottom: '60px' }}>
        <div className="wrap">
          <SectionHeader eyebrow="Questions about care?" icon="phone" title={`Call ${business.phone} for a free consultation`} />
          <Link to="/request-consultation" className="btn btn-g">Request a Consultation</Link>
        </div>
      </section>
    </>
  );
}
