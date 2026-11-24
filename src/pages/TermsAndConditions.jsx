import LegalLayout from '../components/ui/LegalLayout.jsx';
import { business } from '../data/business.js';

const contactLine = `${business.name}, ${business.address.full}. Phone: ${business.phone}. Email: ${business.email}.`;

export default function TermsAndConditions() {
  const sections = [
    {
      heading: 'Acceptance of Terms',
      body: [
        `By accessing or using the ${business.name} website, you agree to be bound by these Terms & Conditions and our Privacy Policy. If you do not agree, please do not use the website.`,
      ],
    },
    {
      heading: 'Nature of Our Services',
      body: [
        `${business.name} provides <strong>non-medical personal care and companionship</strong> in the home. We are not a home health agency, hospice or licensed medical provider, and we do not provide skilled nursing, therapy, medical diagnosis or treatment. Our caregivers do not administer medications, perform injections or infusions, provide wound or catheter care, or carry out any task that Texas law reserves for licensed medical professionals.`,
        'Nothing on this website is medical, legal or benefits advice. For medical concerns, contact the client’s physician; in an emergency, call 911.',
      ],
    },
    {
      heading: 'No Guarantee of Results',
      body: [
        'Information on this website is provided for general informational purposes only. While we strive for accuracy, we make no warranties about the completeness, reliability or suitability of the information for any particular purpose. Any reliance you place on such information is at your own risk.',
      ],
    },
    {
      heading: 'Payment and Benefits',
      body: [
        `We accept private pay, Medicaid, VA benefits and long-term care insurance. If you have a long-term care insurance policy, contact us about your coverage and we will help you understand how it applies. We accept VA benefits as a payment route, but we are not accredited VA claims agents and we do not prepare or file claims. Specific care arrangements, rates and payment terms are set out in a separate service agreement provided before care begins.`,
      ],
    },
    {
      heading: 'Use of the Website',
      body: [
        'You agree to use this website only for lawful purposes and in a way that does not infringe the rights of, restrict or inhibit anyone else’s use of the website. You may not attempt to gain unauthorised access to any part of the website, its servers, or any connected systems.',
      ],
    },
    {
      heading: 'Intellectual Property',
      body: [
        `All content on this website — including text, graphics, logos and images — is the property of ${business.name} or its licensors and is protected by applicable intellectual property laws. You may not reproduce, distribute or create derivative works without our prior written permission.`,
      ],
    },
    {
      heading: 'Third-Party Links',
      body: [
        'Our website may contain links to third-party websites. We are not responsible for the content, policies or practices of any third-party sites, and inclusion of a link does not imply endorsement.',
      ],
    },
    {
      heading: 'Limitation of Liability',
      body: [
        `To the fullest extent permitted by law, ${business.name} shall not be liable for any indirect, incidental, special or consequential damages arising out of or related to your use of this website.`,
      ],
    },
    {
      heading: 'Governing Law',
      body: [
        'These Terms & Conditions are governed by the laws of the State of Texas, without regard to its conflict of law provisions. Any disputes shall be subject to the exclusive jurisdiction of the courts located in Dallas County, Texas.',
      ],
    },
    {
      heading: 'Changes to These Terms',
      body: [
        'We may revise these Terms & Conditions at any time by updating this page. Your continued use of the website after changes are posted constitutes acceptance of the revised terms.',
      ],
    },
    {
      heading: 'Contact Us',
      body: [
        'If you have questions about these Terms & Conditions, please contact us:',
        contactLine,
      ],
    },
  ];

  return (
    <LegalLayout
      title="Terms & Conditions"
      path="/terms-and-conditions"
      description={`Terms & Conditions for the ${business.name} website and services.`}
      updated="October 5, 2026"
      intro={[
        `These Terms & Conditions govern your use of the ${business.name} website. Please read them carefully before using the site.`,
      ]}
      sections={sections}
    />
  );
}
