import { services } from './services.js';

export const mainNav = [
  { label: 'About Us', to: '/about' },
  {
    label: 'Services',
    to: '/services',
    children: services.map((s) => ({ label: s.title, to: `/services/${s.slug}`, desc: s.short, icon: s.icon })),
  },
  { label: 'Blog', to: '/blog' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact Us', to: '/contact' },
];

export const footerServiceLinks = services.map((s) => ({ label: s.title, to: `/services/${s.slug}` }));

export const footerCompanyLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'Careers', to: '/careers' },
  { label: 'Request Consultation', to: '/request-consultation' },
  { label: 'Contact', to: '/contact' },
];

export const footerLegalLinks = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms-and-conditions' },
];
