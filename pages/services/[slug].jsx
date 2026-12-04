import ServiceDetail from '../../src/pages/ServiceDetail.jsx';
import { services } from '../../src/data/services.js';

export default function ServicePage({ slug }) {
  return <ServiceDetail slug={slug} />;
}

export function getStaticPaths() {
  return {
    paths: services.map((s) => ({ params: { slug: s.slug } })),
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  return { props: { slug: params.slug } };
}
