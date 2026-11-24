import Seo from '../components/seo/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import Icon from '../components/ui/Icon.jsx';
import CareerForm from '../components/form/CareerForm.jsx';
import { business } from '../data/business.js';
import { breadcrumbSchema } from '../utils/structuredData.js';

const lookFor = [
  'Patience, warmth and genuine respect for older adults',
  'Reliability — families plan their week around you',
  'Willingness to pass a background check and verification',
  'Valid driver’s licence and insurance for transport roles',
  'Experience with dementia care is welcome, not required',
  'Comfort working with veterans and their families',
];

const offer = [
  'Consistent clients, so you build real relationships',
  'Schedules built around your availability',
  'Ongoing training and supervisory support',
  'A team that answers the phone when you need us',
  'Work close to home across the Dallas–Fort Worth area, surrounding communities and East Texas',
];

const openRoles = [
  { title: 'Caregiver / Personal Care Aide', type: 'Full-time & Part-time', area: 'DFW & surrounding communities' },
  { title: 'Companion Caregiver', type: 'Part-time', area: 'Rowlett, Garland, Sachse' },
  { title: 'Dementia Care Specialist', type: 'Full-time', area: 'DFW Metroplex' },
  { title: 'Overnight / Live-in Caregiver', type: 'Flexible', area: 'DFW & East Texas' },
];

export default function Careers() {
  const trail = [{ name: 'Home', path: '/' }, { name: 'Careers', path: '/careers' }];

  return (
    <>
      <Seo
        title="Careers — Caregiver Jobs in Rowlett & DFW"
        description={`Join ${business.name}. We hire caregivers for temperament as much as experience. Consistent clients, flexible schedules and real support across the Dallas–Fort Worth area, surrounding communities and East Texas.`}
        path="/careers"
        keywords="caregiver jobs Rowlett TX, senior care careers Dallas County, home care jobs, caregiver hiring"
        jsonLd={breadcrumbSchema(trail)}
      />

      <section className="page-intro">
        <div className="wrap">
          <Breadcrumbs trail={trail} />
          <span className="eyebrow"><span className="i"><Icon name="people" size={16} /></span>Careers</span>
          <h1>Come and do work that matters</h1>
          <p className="lead" style={{ maxWidth: '720px' }}>
            We hire for temperament as much as experience. Skills can be taught; patience largely cannot.
          </p>
        </div>
      </section>

      {/* Open roles */}
      <section style={{ paddingTop: '20px' }}>
        <div className="wrap">
          <SectionHeader eyebrow="Open Positions" icon="clipboard" title="Roles we’re hiring for" />
          <div className="grid2">
            {openRoles.map((r) => (
              <div className="val reveal" key={r.title}>
                <span className="i"><Icon name="person" size={26} /></span>
                <h3>{r.title}</h3>
                <p>{r.type} · {r.area}</p>
                <a className="role-apply" href="#apply">Apply for this role <span aria-hidden="true">→</span></a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture: what we look for + what we offer */}
      <section className="alt">
        <div className="wrap grid2" style={{ alignItems: 'start' }}>
          <div>
            <SectionHeader eyebrow="Our Culture" icon="heart" title="What we look for" centered={false} />
            <ul className="inc" style={{ gridTemplateColumns: '1fr' }}>
              {lookFor.map((item) => (
                <li key={item}><span className="i"><Icon name="check" size={18} /></span>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeader eyebrow="Benefits" icon="shield" title="What we offer" centered={false} />
            <ul className="inc" style={{ gridTemplateColumns: '1fr' }}>
              {offer.map((item) => (
                <li key={item}><span className="i"><Icon name="check" size={18} /></span>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Apply */}
      <section id="apply">
        <div className="wrap grid2" style={{ alignItems: 'start' }}>
          <div>
            <SectionHeader eyebrow="Apply" icon="mail" title="Join the team" centered={false} />
            <p>
              Tell us a little about yourself and why this work appeals to you — or call and ask for the hiring
              team. You can attach your résumé below, or email it to <a href={business.emailHref}>{business.email}</a>.
            </p>
            <p className="lead">Prefer to talk first? Call <a href={business.phoneHref}><strong>{business.phone}</strong></a>.</p>
          </div>
          <CareerForm />
        </div>
      </section>
    </>
  );
}
