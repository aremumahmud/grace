import LegalLayout from '../components/ui/LegalLayout.jsx';
import { business } from '../data/business.js';

const contactLine = `${business.name}, ${business.address.full}. Phone: ${business.phone}. Email: ${business.email}.`;

export default function PrivacyPolicy() {
  const sections = [
    {
      heading: 'Information We Collect',
      body: [
        'We collect information you provide directly to us when you request a consultation, contact us, apply for a position or otherwise communicate with us. This may include:',
        [
          'Your name, phone number and email address',
          'Your mailing or service address',
          'Details you choose to share about care needs for yourself or a loved one',
          'Preferred appointment dates, times and service interests',
          'Résumé and employment details if you apply to work with us',
        ],
        'We also collect limited technical information automatically, such as your browser type, device information and pages visited, through standard web analytics.',
      ],
    },
    {
      heading: 'How We Use Your Information',
      body: [
        'We use the information we collect to:',
        [
          'Respond to your enquiries and schedule consultations',
          'Provide, coordinate and improve our senior care services',
          'Communicate with you about your care or application',
          'Comply with legal, regulatory and insurance obligations',
          'Maintain the security and integrity of our website',
        ],
      ],
    },
    {
      heading: 'How We Share Your Information',
      body: [
        `${business.name} does not sell your personal information. We may share information with trusted service providers who help us operate our business (for example, email and form-processing providers such as Brevo), and only to the extent necessary to perform those services.`,
        'We may also disclose information when required by law, to protect our rights, or to protect the safety of clients, caregivers or the public.',
      ],
    },
    {
      heading: 'Health Information',
      body: [
        `${business.name} provides non-medical care and is not a covered entity under HIPAA for most purposes. Even so, we treat any information you share about a loved one's condition or care needs as confidential, and we limit access to those who need it to arrange or deliver care.`,
      ],
    },
    {
      heading: 'Data Retention',
      body: [
        'We retain personal information only for as long as necessary to fulfil the purposes described in this policy, to provide our services, and to comply with our legal obligations. When information is no longer needed, we take reasonable steps to securely delete or anonymise it.',
      ],
    },
    {
      heading: 'Your Choices and Rights',
      body: [
        'You may contact us at any time to request access to, correction of, or deletion of the personal information we hold about you. You can also opt out of non-essential communications by following the unsubscribe instructions in our emails or by contacting us directly.',
      ],
    },
    {
      heading: 'Cookies and Analytics',
      body: [
        'Our website may use cookies and similar technologies to understand how visitors use the site and to improve your experience. You can control cookies through your browser settings. Disabling cookies may affect some site functionality.',
      ],
    },
    {
      heading: 'Children’s Privacy',
      body: [
        'Our website and services are directed to adults. We do not knowingly collect personal information from children under 13. If you believe a child has provided us with personal information, please contact us so we can remove it.',
      ],
    },
    {
      heading: 'Changes to This Policy',
      body: [
        'We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically.',
      ],
    },
    {
      heading: 'Contact Us',
      body: [
        'If you have questions about this Privacy Policy or how we handle your information, please contact us:',
        contactLine,
      ],
    },
  ];

  return (
    <LegalLayout
      title="Privacy Policy"
      path="/privacy-policy"
      description={`Privacy Policy for ${business.name} — how we collect, use and protect your personal information.`}
      updated="October 5, 2026"
      intro={[
        `This Privacy Policy explains how ${business.name} ("we", "us" or "our") collects, uses and protects the personal information of visitors to our website and families who contact us about care. By using our website or sharing information with us, you agree to the practices described below.`,
      ]}
      sections={sections}
    />
  );
}
