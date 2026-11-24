import Seo from '../components/seo/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import ServiceCard from '../components/ui/ServiceCard.jsx';
import CtaBand from '../components/ui/CtaBand.jsx';
import { services } from '../data/services.js';
import { business } from '../data/business.js';
import { breadcrumbSchema } from '../utils/structuredData.js';

export default function Services() {
  const trail = [{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }];

  return (
    <>
      <Seo
        title="Senior Care Services in Rowlett, TX"
        description="Non-medical senior care services from Grace & Valor — personal care, mobility assistance, meal preparation, companionship, dementia support and more across the Dallas–Fort Worth area, surrounding communities and East Texas."
        path="/services"
        keywords="senior care services Rowlett, personal care, dementia support, companionship, meal preparation, mobility assistance, medication reminders"
        jsonLd={breadcrumbSchema(trail)}
      />

      <section className="page-intro">
        <div className="wrap">
          <Breadcrumbs trail={trail} />
          <div className="sec-head" style={{ marginBottom: '34px' }}>
            <SectionHeader
              eyebrow="Our Services" icon="clipboard" as="h1"
              title={`Senior care at home in ${business.address.city}`}
              lead={`${business.name} is built to feel different from large, impersonal agencies — warm, trustworthy, professional, and genuinely focused on the individual. ${business.paymentAcceptedText}.`}
            />
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid3">
            {services.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>

      <CtaBand title="Not sure which you need?" text="Tell us what is happening at home and we will help you work it out. No pressure, no obligation." />
    </>
  );
}
