import SectionHeader from './SectionHeader.jsx';
import { testimonials } from '../../data/content.js';

function Stars() {
  return (
    <div className="t-stars" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
          <path d="M12 3.2l2.5 5.2 5.7.7-4.2 3.9 1.1 5.6L12 16l-5.1 2.6 1.1-5.6-4.2-3.9 5.7-.7z" />
        </svg>
      ))}
    </div>
  );
}

function initials(name) {
  return name
    .split(/\s+/)
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export default function Testimonials() {
  return (
    <section className="alt">
      <div className="wrap">
        <SectionHeader eyebrow="Families We Serve" icon="heart" title="What families tell us" lead="Real words from families across Rowlett and Dallas County who trusted us with someone they love." />
        <div className="t-grid">
          {testimonials.map((t, i) => (
            <figure className="t-card reveal" key={t.name} style={{ transitionDelay: `${i * 90}ms` }}>
              <span className="t-mark" aria-hidden="true">&ldquo;</span>
              <Stars />
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <span className="t-avatar" aria-hidden="true">{initials(t.name)}</span>
                <span className="t-meta">
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
