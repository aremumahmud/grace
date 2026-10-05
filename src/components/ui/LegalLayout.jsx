import Seo from '../seo/Seo.jsx';
import Breadcrumbs from './Breadcrumbs.jsx';
import { breadcrumbSchema } from '../../utils/structuredData.js';

/**
 * Shared shell for Privacy Policy / Terms pages. `sections` is [{ heading, body: [paragraphs] }].
 */
export default function LegalLayout({ title, path, description, updated, intro, sections }) {
  const trail = [{ name: 'Home', path: '/' }, { name: title, path }];

  return (
    <>
      <Seo title={title} description={description} path={path} noindex jsonLd={breadcrumbSchema(trail)} />
      <section className="page-intro">
        <div className="wrap article">
          <Breadcrumbs trail={trail} />
          <h1>{title}</h1>
          <p className="meta" style={{ color: 'var(--muted)', fontSize: '13.5px', marginTop: '10px' }}>
            Last updated: {updated}
          </p>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="wrap article">
          {intro.map((p, i) => <p key={i}>{p}</p>)}
          {sections.map((s) => (
            <div key={s.heading}>
              <h2>{s.heading}</h2>
              {s.body.map((b, i) =>
                Array.isArray(b) ? (
                  <ul key={i}>{b.map((li, j) => <li key={j}>{li}</li>)}</ul>
                ) : (
                  <p key={i} dangerouslySetInnerHTML={{ __html: b }} />
                )
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
