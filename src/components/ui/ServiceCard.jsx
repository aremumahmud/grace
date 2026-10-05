import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

export default function ServiceCard({ service }) {
  return (
    <Link className="svc-card reveal" to={`/services/${service.slug}`}>
      <span className="i"><Icon name={service.icon} size={30} /></span>
      <h3>{service.title}</h3>
      <p>{service.short}</p>
      <span className="more">
        Learn more <span className="i"><Icon name="arrow" size={15} /></span>
      </span>
    </Link>
  );
}
