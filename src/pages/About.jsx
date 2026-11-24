import Seo from '../components/seo/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import Icon from '../components/ui/Icon.jsx';
import Button from '../components/ui/Button.jsx';
import CtaBand from '../components/ui/CtaBand.jsx';
import { business } from '../data/business.js';
import { whyChooseUs, mission, vision, scopeNote, ourStory } from '../data/content.js';
import { breadcrumbSchema } from '../utils/structuredData.js';

export default function About() {
  const trail = [{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }];

  return (
    <>
      <Seo
        title="About Us — Veteran-Owned Senior Care"
        description={`${business.name} is a veteran-owned, family-run non-medical senior care agency in ${business.address.city}, TX. Founded by a wife-and-husband team who cared for their own loved ones through Alzheimer's and dementia. Serving families across the Dallas–Fort Worth area, surrounding communities and East Texas.`}
        path="/about"
        keywords="veteran-owned senior care Rowlett TX, family-run home care, about Grace & Valor Senior Care, non-medical home care Dallas County, Alzheimer's dementia family caregivers"
        jsonLd={breadcrumbSchema(trail)}
      />

      <section className="page-intro">
        <div className="wrap">
          <Breadcrumbs trail={trail} />
          <span className="eyebrow"><span className="i"><Icon name="hands" size={16} /></span>About Us</span>
          <h1>Warm, trustworthy, and focused on the individual.</h1>
          <div className="badge-row">
            <span className="pay-strip" style={{ margin: 0 }}>
              <span><span className="i"><Icon name="medal" size={14} /></span>Veteran-Owned &amp; Family-Run</span>
            </span>
            <span className="pay-strip" style={{ margin: 0 }}>
              <span><span className="i"><Icon name="pin" size={14} /></span>DFW, Surrounding Communities &amp; East Texas</span>
            </span>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: '20px' }}>
        <div className="wrap grid2">
          <div className="media">
            <img src="/images/3.png" alt={`A ${business.shortName} caregiver supporting an older client at home`} width="520" height="440" />
          </div>
          <div>
            <SectionHeader eyebrow="Who We Are" icon="person" title="Senior care that treats every client like family" centered={false} />
            <p>
              {business.name} is a non-medical senior care agency based at {business.address.street} in
              {' '}{business.address.city}, {business.address.regionName}, serving families across the Dallas–Fort Worth
              area, surrounding communities and East Texas.
            </p>
            <p>
              We provide caregivers who help older adults stay safe, comfortable and independent in their own
              homes — from a few hours a week to full 24-hour support.
            </p>
            <p>
              {business.shortName} is built to feel different from large, impersonal agencies — warm, trustworthy,
              professional, and genuinely focused on the individual.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story — the founders */}
      <section className="alt">
        <div className="wrap grid2" style={{ alignItems: 'center' }}>
          <div>
            <SectionHeader eyebrow={ourStory.eyebrow} icon="medal" title={ourStory.title} centered={false} />
            {ourStory.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic', color: 'var(--navy)', marginTop: '6px' }}>
              — {ourStory.signature}
            </p>
          </div>
          <div className="media reveal r-right">
            <img src="/images/1.png" alt="A caregiver sharing a tender moment with an older client outdoors" width="520" height="440" loading="lazy" />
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

      {/* What the name means */}
      <section className="alt">
        <div className="wrap">
          <SectionHeader eyebrow="Our Name" icon="medal" title="What the name means" />
          <div className="grid2" style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div className="val">
              <span className="i"><Icon name="hands" size={26} /></span>
              <h3>Grace</h3>
              <p>is how we expect care to be delivered: with patience, kindness and dignity, at the client’s pace.</p>
            </div>
            <div className="val">
              <span className="i"><Icon name="medal" size={26} /></span>
              <h3>Valor</h3>
              <p>honours those we serve who have served, and the VA benefits many of them have never claimed.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section>
        <div className="wrap">
          <SectionHeader eyebrow="How We Work" icon="check" title="What families can expect" />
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

      {/* Clarity we insist on */}
      <section className="alt">
        <div className="wrap">
          <SectionHeader eyebrow="Being Clear" icon="shield" title="Two levels of clarity we insist on" lead="We think being clear protects families, so we say both of these plainly." />
          <div className="grid2" style={{ maxWidth: '920px', margin: '0 auto' }}>
            <div className="val">
              <h3>What we do not do</h3>
              <p>
                {business.shortName} provides <strong>non-medical</strong> care. We do not provide skilled nursing,
                wound care, injections or therapy, and our caregivers do not administer medication — they remind,
                assist, observe and report.
              </p>
            </div>
            <div className="val">
              <h3>On VA benefits</h3>
              <p>
                We accept VA benefits as a payment route, but we are not accredited VA claims agents and we do not
                prepare or file claims. We will help you understand the landscape and gather what you need, and point
                you to accredited help that is free.
              </p>
            </div>
          </div>
          <div className="note" style={{ maxWidth: '920px', margin: '28px auto 0' }}>{scopeNote}</div>
        </div>
      </section>

      <section className="center" style={{ paddingBottom: '40px' }}>
        <div className="wrap">
          <SectionHeader eyebrow="Ready to talk?" icon="phone" title="The in-home consultation is free and carries no obligation." />
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button href={business.phoneHref} variant="outline">Call {business.phone}</Button>
            <Button to="/request-consultation" variant="gold">Request a Consultation</Button>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
