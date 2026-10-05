import Seo from '../components/seo/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import Icon from '../components/ui/Icon.jsx';
import ConsultationForm from '../components/form/ConsultationForm.jsx';
import { business } from '../data/business.js';
import { steps } from '../data/content.js';
import { breadcrumbSchema } from '../utils/structuredData.js';

export default function RequestConsultation() {
  const trail = [{ name: 'Home', path: '/' }, { name: 'Request Consultation', path: '/request-consultation' }];

  return (
    <>
      <Seo
        title="Request a Free Consultation"
        description={`Request a free, no-obligation in-home senior care consultation with ${business.name} in ${business.address.city}, TX. ${business.paymentAcceptedText}.`}
        path="/request-consultation"
        keywords="free senior care consultation Rowlett, request home care Dallas County, in-home care assessment"
        jsonLd={breadcrumbSchema(trail)}
      />

      <section className="page-intro">
        <div className="wrap">
          <Breadcrumbs trail={trail} />
          <span className="eyebrow"><span className="i"><Icon name="calendar" size={16} /></span>Free Consultation</span>
          <h1>Request a free consultation</h1>
          <p className="lead" style={{ maxWidth: '720px' }}>
            Tell us what is happening at home and when suits you. The in-home consultation is free and there is no
            obligation. {business.paymentAcceptedText}.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: '20px' }}>
        <div className="wrap grid2" style={{ alignItems: 'start' }}>
          <div>
            <SectionHeader eyebrow="How It Works" icon="check" title="Three steps, no pressure" centered={false} />
            <div className="steps" style={{ gridTemplateColumns: '1fr', gap: '18px', textAlign: 'left' }}>
              {steps.map((s) => (
                <div key={s.n} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div className="n" style={{ margin: 0, flex: '0 0 auto' }}>{s.n}</div>
                  <div>
                    <h3 style={{ marginBottom: '4px' }}>{s.title}</h3>
                    <p style={{ fontSize: '14.5px', color: 'var(--muted)', margin: 0 }}>{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="note" style={{ marginTop: '28px' }}>
              Prefer to talk now? Call <a href={business.phoneHref}><strong>{business.phone}</strong></a> — we are
              {' '}available 24 hours a day, 7 days a week.
            </div>
          </div>
          <ConsultationForm />
        </div>
      </section>
    </>
  );
}
