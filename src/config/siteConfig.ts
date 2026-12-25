export const siteConfig = {
  brandName: 'Northlane Realty',
  tagline: 'Clear guidance for thoughtful homes.',
  web3forms: {
    endpoint: 'https://api.web3forms.com/submit',
    // Replace with your live Web3Forms access key before launching.
    accessKey: 'YOUR_WEB3FORMS_ACCESS_KEY',
  },
  contact: {
    phoneDisplay: '+91 98200 41234',
    phoneHref: 'tel:+919820041234',
    whatsappNumber: '919820041234',
    whatsappHref:
      'https://wa.me/919820041234?text=Hello%20Northlane%20Realty%2C%20I%20would%20like%20to%20discuss%20a%20property.',
    email: 'hello@northlanerealty.example',
    officeAddress: 'Suite 402, Harbourview House, 18 North Lane, Bengaluru 560001',
    officeHours: 'Mon – Sat, 9:30 AM – 6:30 PM',
  },
  regulatory: {
    reraPlaceholder: 'RERA Registration: PRM/KA/RERA/DEMO/000000 (Placeholder)',
    disclaimer:
      'Demo listing data, sample reviews, and placeholder registration details are displayed for presentation purposes.',
  },
} as const;
