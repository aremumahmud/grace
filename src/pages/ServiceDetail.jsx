import { useParams, Link, Navigate } from 'react-router-dom';
import Seo from '../components/seo/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import Button from '../components/ui/Button.jsx';
import Icon from '../components/ui/Icon.jsx';
import CtaBand from '../components/ui/CtaBand.jsx';
import { getService, services } from '../data/services.js';
import { business } from '../data/business.js';
import { breadcrumbSchema, serviceSchema } from '../utils/structuredData.js';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);

  if (!service) return <Navigate to="/services" replace />;

  const others = services.filter((s) => s.slug !== slug).slice(0, 3);
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.title, path: `/services/${service.slug}` },
  ];

  return (
    <>
      <Seo
        title={`${service.title} — ${service.heading}`}
        description={`${service.lead} ${service.title} from ${business.name} in ${business.address.city}, TX. ${business.paymentAcceptedText}.`}
        path={`/services/${service.slug}`}
        image={service.image}
        keywords={`${service.title} Rowlett TX, in-home ${service.title.toLowerCase()}, senior care Dallas County`}
        jsonLd={[breadcrumbSchema(trail), serviceSchema(service)]}
      />

      <section className="page-intro">
        <div className="wrap">
          <Breadcrumbs trail={trail} />
          <span className="eyebrow"><span className="i"><Icon name={service.icon} size={16} /></span>{service.title}</span>
          <h1>{service.heading}</h1>
          <p className="lead" style={{ maxWidth: '720px' }}>{service.lead}</p>
          <div className="media" style={{ marginTop: '34px', minHeight: '340px' }}>
            <img src={service.image} alt={`${service.title} — ${business.name}`} width="1180" height="340" />
          </div>
        </div>
      </section>

      <section style={{ paddingTop: '20px' }}>
        <div className="wrap svc-body">
          <div>
            <h3>What’s included</h3>
            <ul className="inc">
              {service.included.map((item) => (
                <li key={item}><span className="i"><Icon name="check" size={18} /></span>{item}</li>
              ))}
            </ul>

            <h3 style={{ marginTop: '34px' }}>Who it’s for</h3>
            <p>{service.who}</p>

            <h3 style={{ marginTop: '26px' }}>Our approach</h3>
            {service.approach.map((para, i) => <p key={i}>{para}</p>)}

            <Button to="/request-consultation" variant="gold" className="mt-cta">Request a Free Consultation</Button>
          </div>

          <aside className="aside">
            <h4>Explore other services</h4>
            {others.map((o) => (
              <Link key={o.slug} to={`/services/${o.slug}`}>
                <span className="i"><Icon name={o.icon} size={17} /></span>
                <span><b>{o.title}</b><span>{o.short}</span></span>
              </Link>
            ))}
            <Button href={business.phoneHref} variant="outline" style={{ width: '100%', justifyContent: 'center', marginTop: '18px' }}>
              <span className="i"><Icon name="phone" size={16} /></span>{business.phone}
            </Button>
          </aside>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
