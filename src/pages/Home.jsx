import { Link } from 'react-router-dom';
import Seo from '../components/seo/Seo.jsx';
import Icon from '../components/ui/Icon.jsx';
import Button from '../components/ui/Button.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import ServiceCard from '../components/ui/ServiceCard.jsx';
import PostCard from '../components/ui/PostCard.jsx';
import CtaBand from '../components/ui/CtaBand.jsx';
import { business } from '../data/business.js';
import { services } from '../data/services.js';
import { posts } from '../data/blog.js';
import { whyChooseUs, steps, trustPoints, scopeNote, mission, vision, testimonials } from '../data/content.js';
import { organizationSchema, websiteSchema } from '../utils/structuredData.js';

export default function Home() {
  const latestPosts = posts.slice(0, 3);

  return (
    <>
      <Seo
        path="/"
        keywords="senior care Rowlett TX, in-home care Dallas County, non-medical home care, dementia care, veteran home care, companionship, personal care, Medicaid home care Texas"
        jsonLd={[organizationSchema, websiteSchema]}
      />

      {/* Hero */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">
              <span className="i"><Icon name="shield" size={16} /></span>
              Non-Medical Senior Care · {business.address.city}, {business.address.region}
            </span>
            <h1>Compassionate senior care in <span className="hl">{business.address.city}</span>.</h1>
            <p className="lead">
              {business.name} provides caregivers who help your loved one stay safe, comfortable and
              independent at home — across {business.address.city}, Dallas County and the Dallas–Fort Worth Metroplex.
            </p>
            <div className="hero-btns">
              <Button to="/request-consultation" variant="gold">Request a Free Consultation</Button>
              <Button to="/services" variant="outline">Explore Our Care</Button>
            </div>
            <div className="pay-strip">
              {business.paymentAccepted.map((p) => (
                <span key={p}><span className="i"><Icon name="check" size={14} /></span>{p}</span>
              ))}
            </div>
          </div>
          <div className="media hero-media">
            <img src="/images/1.png" alt="A caregiver supporting a senior client at home" width="560" height="430" />
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="trust">
        <div className="wrap">
          {trustPoints.map((t) => (
            <div className="trust-item" key={t.text}>
              <span className="i"><Icon name={t.icon} size={19} /></span>{t.text}
            </div>
          ))}
        </div>
      </section>

      {/* About preview */}
      <section>
        <div className="wrap grid2">
          <div className="media">
            <img src="/images/6.png" alt="A caregiver and client together at home" width="520" height="420" loading="lazy" />
          </div>
          <div className="reveal">
            <SectionHeader eyebrow="Who We Are" icon="hands" title="Care that feels personal, not procedural" centered={false} />
            <p>
              Choosing care for someone you love is one of the hardest decisions a family makes. You want
              someone reliable. Someone patient. Someone who treats your mother or father the way you would
              if you could be there every hour of the day.
            </p>
            <p>
              {business.name} is built to feel different from large, impersonal agencies — warm, trustworthy,
              professional, and genuinely focused on the individual.
            </p>
            <p>
              We provide non-medical support in the home — personal care, mobility, meals, housekeeping,
              memory support and companionship — delivered by caregivers we would trust with our own families.
            </p>
            <Button to="/about" variant="outline">More About {business.shortName}</Button>
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="alt">
        <div className="wrap">
          <SectionHeader
            eyebrow="Our Services" icon="clipboard"
            title="Support shaped around your family"
            lead="From a few hours a week to round-the-clock care — every plan is built for one person."
          />
          <div className="grid3">
            {services.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section>
        <div className="wrap">
          <SectionHeader eyebrow="Why Families Choose Us" icon="check" title={`What sets ${business.shortName} apart`} />
          <div className="grid3">
            {whyChooseUs.map((v) => (
              <div className="val reveal" key={v.title}>
                <span className="i"><Icon name={v.icon} size={26} /></span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="alt">
        <div className="wrap">
          <SectionHeader eyebrow="Getting Started" icon="calendar" title="Three steps, no pressure" />
          <div className="steps">
            {steps.map((s) => (
              <div className="step reveal" key={s.n}>
                <div className="n">{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="mission">
        <div className="wrap">
          <h2>Our Mission</h2><hr className="rule c" />
          <p>{mission}</p>
          <h2 style={{ marginTop: '54px' }}>Our Vision</h2><hr className="rule c" />
          <p>{vision}</p>
        </div>
      </section>

      {/* Testimonials */}
      <section>
        <div className="wrap">
          <SectionHeader eyebrow="Families We Serve" icon="heart" title="What families tell us" />
          <div className="grid3">
            {testimonials.map((t) => (
              <blockquote className="val reveal" key={t.name} style={{ margin: 0 }}>
                <span className="i"><Icon name="heart" size={26} /></span>
                <p style={{ fontSize: '15px', color: 'var(--ink)', marginTop: '10px' }}>“{t.quote}”</p>
                <footer style={{ marginTop: '12px' }}>
                  <strong style={{ color: 'var(--navy)' }}>{t.name}</strong>
                  <span style={{ display: 'block', fontSize: '13px', color: 'var(--muted)' }}>{t.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Scope note */}
      <section className="alt">
        <div className="wrap">
          <SectionHeader eyebrow="Important" icon="shield" title="Scope of our care" />
          <div className="note" style={{ maxWidth: '900px', margin: '0 auto' }}>{scopeNote}</div>
        </div>
      </section>

      {/* Latest blog posts */}
      <section>
        <div className="wrap">
          <SectionHeader eyebrow="From the Blog" icon="book" title="Guidance for families" lead="Practical writing on senior care, dementia, VA benefits and paying for care in Texas." />
          <div className="posts">
            {latestPosts.map((p) => <PostCard key={p.slug} post={p} />)}
          </div>
          <div className="center" style={{ marginTop: '34px' }}>
            <Button to="/blog" variant="outline">Read the Blog</Button>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
