import { Link } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';
import { business } from '../../data/business.js';
import { footerServiceLinks, footerCompanyLinks, footerLegalLinks } from '../../data/navigation.js';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="f-grid">
          <div>
            <img className="f-logo" src="/images/logo.png" alt={business.name} width="76" height="76" />
            <p className="f-intro">
              Non-medical senior care at home across the Dallas–Fort Worth area, surrounding communities and East Texas — personal
              care, companionship, memory support and veteran care.
            </p>
            <div className="badge-row">
              {business.paymentAccepted.map((p) => (
                <span key={p} className="pay-strip" style={{ margin: 0 }}>
                  <span><Icon name="check" size={13} /> {p}</span>
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4>Services</h4>
            <ul>
              {footerServiceLinks.map((l) => (
                <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Company</h4>
            <ul>
              {footerCompanyLinks.map((l) => (
                <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
              ))}
              {footerLegalLinks.map((l) => (
                <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Get in Touch</h4>
            <ul className="f-contact">
              <li>
                <span className="i"><Icon name="phone" size={17} /></span>
                <a href={business.phoneHref}>{business.phone}</a>
              </li>
              <li>
                <span className="i"><Icon name="mail" size={17} /></span>
                <a href={business.emailHref}>{business.email}</a>
              </li>
              <li>
                <span className="i"><Icon name="pin" size={17} /></span>
                <span>{business.address.street}<br />{business.address.city}, {business.address.region} {business.address.postalCode}</span>
              </li>
              <li>
                <span className="i"><Icon name="clock" size={17} /></span>
                <span>{business.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="f-bot">
          <span>© {business.copyrightYear} {business.name}. All rights reserved.</span>
          <span>{business.address.city}, {business.address.region} · Dallas–Fort Worth, surrounding communities &amp; East Texas</span>
        </div>
      </div>
    </footer>
  );
}
