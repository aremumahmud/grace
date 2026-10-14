// Centralized business information — single source of truth across the site.

export const business = {
  name: 'Grace & Valor Senior Care',
  shortName: 'Grace & Valor',
  tagline: 'Compassionate non-medical senior care in Rowlett, TX',
  phone: '(469) 853-2397',
  phoneRaw: '4698532397',
  phoneHref: 'tel:+14698532397',
  email: 'rachaelcastillo88@gmail.com',
  emailHref: 'mailto:rachaelcastillo88@gmail.com',
  address: {
    street: '4830 Gordon Smith Dr',
    city: 'Rowlett',
    region: 'TX',
    regionName: 'Texas',
    postalCode: '75088',
    country: 'US',
    full: '4830 Gordon Smith Dr, Rowlett, TX 75088',
  },
  hours: 'Available 24 hours a day, 7 days a week',
  openingHours: 'Mo-Su 00:00-23:59',
  paymentAccepted: ['Private pay', 'Medicaid', 'VA benefits'],
  paymentAcceptedText: 'Private pay, Medicaid and VA benefits accepted',
  serviceAreas: ['Rowlett', 'Garland', 'Sachse', 'Wylie', 'Rockwall', 'Heath', 'Murphy'],
  serviceAreaText: 'Rowlett and all of DFW and surrounding areas',
  geo: { lat: 32.9029, lng: -96.5638 },
  // Update to the production domain when deployed.
  siteUrl: 'https://graceandvalorseniorcare.com',
  social: {
    facebook: '',
    instagram: '',
  },
  copyrightYear: 2026,
};

export const paymentMethods = ['Private Pay', 'Medicaid', 'VA Benefits'];
