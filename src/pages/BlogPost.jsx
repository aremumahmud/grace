import { useParams, Link, Navigate } from 'react-router-dom';
import Seo from '../components/seo/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import Icon from '../components/ui/Icon.jsx';
import Button from '../components/ui/Button.jsx';
import CtaBand from '../components/ui/CtaBand.jsx';
import { getPost, relatedPosts, estimateReadingTime } from '../data/blog.js';
import { formatDate } from '../utils/format.js';
import { business } from '../data/business.js';
import { breadcrumbSchema, blogPostingSchema } from '../utils/structuredData.js';

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);

  if (!post) return <Navigate to="/blog" replace />;

  const related = relatedPosts(slug, 3);
  const url = `${business.siteUrl}/blog/${post.slug}`;
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.category, path: `/blog/${post.slug}` },
  ];

  const share = (network) => {
    const u = encodeURIComponent(url);
    const t = encodeURIComponent(post.title);
    const links = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
      twitter: `https://twitter.com/intent/tweet?url=${u}&text=${t}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
      email: `mailto:?subject=${t}&body=${u}`,
    };
    window.open(links[network], '_blank', 'noopener,noreferrer');
  };

  const copyLink = () => {
    if (navigator.clipboard) navigator.clipboard.writeText(url);
  };

  return (
    <>
      <Seo
        title={post.title}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        image={post.image}
        type="article"
        keywords={`${post.category}, senior care Rowlett, ${post.title}`}
        jsonLd={[breadcrumbSchema(trail), blogPostingSchema(post)]}
      />

      <section className="page-intro">
        <div className="wrap article">
          <Breadcrumbs trail={trail} />
          <div className="cat">{post.category}</div>
          <h1>{post.title}</h1>
          <p className="lead" style={{ marginTop: '12px' }}>{post.excerpt}</p>
          <div className="meta" style={{ fontSize: '13.5px', color: 'var(--muted)', marginTop: '14px' }}>
            By {post.author} · {formatDate(post.date)} · {estimateReadingTime(post.bodyHtml)} min read
          </div>
          <div className="article-media">
            <img src={post.image} alt={post.title} width="800" height="420" />
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap article">
          {/* First-party content migrated from the original site. */}
          <div dangerouslySetInnerHTML={{ __html: post.bodyHtml }} />

          <div className="note">
            {business.name} serves the Dallas–Fort Worth area, surrounding communities and East Texas. {business.paymentAcceptedText}.
            Call <a href={business.phoneHref}><strong>{business.phone}</strong></a> for a free consultation.
          </div>

          <div className="share">
            <span>Share</span>
            <button type="button" onClick={() => share('facebook')} aria-label="Share on Facebook"><Icon name="arrow" size={14} /> Facebook</button>
            <button type="button" onClick={() => share('twitter')} aria-label="Share on X"><Icon name="arrow" size={14} /> X</button>
            <button type="button" onClick={() => share('linkedin')} aria-label="Share on LinkedIn"><Icon name="arrow" size={14} /> LinkedIn</button>
            <button type="button" onClick={() => share('email')} aria-label="Share by email"><Icon name="mail" size={14} /> Email</button>
            <button type="button" onClick={copyLink} aria-label="Copy link"><Icon name="arrow" size={14} /> Copy link</button>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="alt">
        <div className="wrap">
          <h2 style={{ marginBottom: '24px' }}>Related articles</h2>
          <div className="posts">
            {related.map((r) => (
              <article className="post" key={r.slug}>
                <Link to={`/blog/${r.slug}`} className="thumb" aria-label={r.title}>
                  <img src={r.image} alt={r.title} loading="lazy" width="400" height="250" />
                </Link>
                <div className="bd">
                  <div className="cat">{r.category}</div>
                  <h3><Link to={`/blog/${r.slug}`}>{r.title}</Link></h3>
                  <p>{r.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="center" style={{ marginTop: '30px' }}>
            <Button to="/blog" variant="outline">Back to all articles</Button>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
