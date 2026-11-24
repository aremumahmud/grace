import Seo from '../components/seo/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import Icon from '../components/ui/Icon.jsx';
import ContactForm from '../components/form/ContactForm.jsx';
import { business } from '../data/business.js';
import { breadcrumbSchema } from '../utils/structuredData.js';

const mapQuery = encodeURIComponent(business.address.full);

export default function Contact() {
  const trail = [{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }];

  const details = [
    { icon: 'phone', label: 'Phone', value: business.phone, href: business.phoneHref },
    { icon: 'mail', label: 'Email', value: business.email, href: business.emailHref },
    { icon: 'pin', label: 'Address', value: `${business.address.street}, ${business.address.city}, ${business.address.region} ${business.address.postalCode}` },
    { icon: 'clock', label: 'Availability', value: business.hours },
    { icon: 'people', label: 'Service Area', value: 'Dallas–Fort Worth, surrounding communities & East Texas' },
    { icon: 'card', label: 'Payment Accepted', value: business.paymentAcceptedText },
  ];

  return (
    <>
      <Seo
        title="Contact Us"
        description={`Contact ${business.name} in ${business.address.city}, TX. Call ${business.phone} or send us a message. Available 24/7. ${business.paymentAcceptedText}.`}
        path="/contact"
        keywords="contact Grace & Valor Senior Care, senior care phone Rowlett TX, home care contact Dallas County"
        jsonLd={breadcrumbSchema(trail)}
      />

      <section className="page-intro">
        <div className="wrap">
          <Breadcrumbs trail={trail} />
          <span className="eyebrow"><span className="i"><Icon name="mail" size={16} /></span>Contact</span>
          <h1>Let’s talk about your family</h1>
          <p className="lead" style={{ maxWidth: '720px' }}>
            Tell us what is happening at home. The consultation is free and there is no obligation.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: '20px' }}>
        <div className="wrap c-grid">
          <div>
            {details.map((d) => (
              <div className="c-row" key={d.label}>
                <span className="i"><Icon name={d.icon} size={21} /></span>
                <div>
                  <b>{d.label}</b>
                  {d.href ? <a href={d.href}><span>{d.value}</span></a> : <span>{d.value}</span>}
                </div>
              </div>
            ))}

            <div className="map-embed">
              <iframe
                title={`Map showing ${business.name} in ${business.address.city}, ${business.address.region}`}
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                height="300"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
