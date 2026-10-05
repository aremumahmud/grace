import Button from './Button.jsx';
import { business } from '../../data/business.js';

export default function CtaBand({
  title = 'Let’s talk about what your family needs',
  text = `The in-home consultation is free and there is no obligation. ${business.paymentAcceptedText}.`,
}) {
  return (
    <section className="cta">
      <div className="wrap">
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="btns">
          <Button href={business.phoneHref} variant="white">Call {business.phone}</Button>
          <Button to="/request-consultation" variant="gold">Request a Consultation</Button>
        </div>
      </div>
    </section>
  );
}
