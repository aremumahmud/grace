import Seo from '../components/seo/Seo.jsx';
import Button from '../components/ui/Button.jsx';
import { business } from '../data/business.js';

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" path="/404" noindex />
      <section className="notfound">
        <div className="wrap">
          <h1>404</h1>
          <h2>We couldn’t find that page</h2>
          <p className="lead" style={{ maxWidth: '520px', margin: '10px auto 26px' }}>
            The page you’re looking for may have moved or no longer exists. Let’s get you back to familiar ground.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button to="/" variant="gold">Back to Home</Button>
            <Button href={business.phoneHref} variant="outline">Call {business.phone}</Button>
          </div>
        </div>
      </section>
    </>
  );
}
