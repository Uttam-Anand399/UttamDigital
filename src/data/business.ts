export const business = {
  name: 'Uttam Digital',
  tagline: 'Build Online. Grow Faster.',
  secondaryMessage: 'We Digitize, You Grow!',
  shortDescription:
    'One Stop Digital Solutions for Every Business',
  description:
    'Uttam Digital helps businesses build a powerful online presence, reach more customers and use digital technology to grow smarter.',
  phone: '8340704529',
  phoneE164: '+918340704529',
  whatsapp: '918340704529',
  email: 'Uttamdigitalbth@gmail.com',
  website: 'https://uttamdigital.in',
  address: {
    line1: 'Basant Vihar, Sariswa Road',
    line2: 'Bettiah, West Champaran',
    line3: 'Bihar 845438, India',
    full: 'Basant Vihar, Sariswa Road, Bettiah, West Champaran, Bihar 845438, India',
    short: 'Bettiah, Bihar',
    city: 'Bettiah',
    region: 'West Champaran, Bihar',
  },
  primaryMarket: 'Bettiah and West Champaran, Bihar',
  secondaryMarket: 'Businesses throughout India through remote/online services',
  serviceAreas: [
    'Bettiah',
    'West Champaran',
    'Bihar',
    'India (remote/online)',
  ],
  social: {
    instagram: '',
    facebook: '',
    linkedin: '',
    youtube: '',
    twitter: '',
  },
} as const;

export const contactLinks = {
  phone: `tel:${business.phoneE164}`,
  whatsapp: `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
    'Hello Uttam Digital, I would like to discuss a digital solution for my business.'
  )}`,
  whatsappSimple: `https://wa.me/${business.whatsapp}`,
  email: `mailto:${business.email}`,
} as const;

export type Business = typeof business;
