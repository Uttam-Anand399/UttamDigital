export interface PortfolioItem {
  slug: string;
  title: string;
  category: string;
  type: 'demo' | 'concept';
  description: string;
  tags: string[];
  image?: string;
}

export const portfolioCategories = [
  'All',
  'Websites',
  'Ecommerce',
  'Branding',
  'Social Media',
  'Marketing',
  'Automation',
  'AI',
] as const;

export const portfolioItems: PortfolioItem[] = [
  {
    slug: 'restaurant-website-concept',
    title: 'Restaurant Website',
    category: 'Websites',
    type: 'concept',
    description:
      'A modern, responsive website concept for a restaurant with menu display, online table reservation and WhatsApp ordering integration.',
    tags: ['Website', 'Restaurant', 'Responsive', 'WhatsApp'],
  },
  {
    slug: 'ecommerce-store-concept',
    title: 'Ecommerce Store',
    category: 'Ecommerce',
    type: 'concept',
    description:
      'A complete ecommerce store concept with product catalog, cart, checkout and order management for a retail business.',
    tags: ['Ecommerce', 'Online Store', 'Checkout', 'Mobile'],
  },
  {
    slug: 'clinic-website-concept',
    title: 'Clinic Website',
    category: 'Websites',
    type: 'concept',
    description:
      'A professional website concept for a healthcare clinic with doctor profiles, appointment booking and contact forms.',
    tags: ['Website', 'Clinic', 'Booking', 'Healthcare'],
  },
  {
    slug: 'brand-identity-concept',
    title: 'Brand Identity Design',
    category: 'Branding',
    type: 'concept',
    description:
      'A brand identity concept including logo, visiting card and social media creatives for a local business.',
    tags: ['Branding', 'Logo', 'Visiting Card', 'Social Media'],
  },
  {
    slug: 'social-media-content-concept',
    title: 'Social Media Content Set',
    category: 'Social Media',
    type: 'concept',
    description:
      'A set of social media post concepts designed for consistent brand presence across platforms.',
    tags: ['Social Media', 'Content', 'Design'],
  },
  {
    slug: 'local-seo-marketing-concept',
    title: 'Local SEO & Marketing Setup',
    category: 'Marketing',
    type: 'concept',
    description:
      'A local SEO and marketing setup concept including Google Business Profile optimization and local search visibility strategy.',
    tags: ['Marketing', 'Local SEO', 'Google Business Profile'],
  },
  {
    slug: 'whatsapp-automation-concept',
    title: 'WhatsApp Automation Workflow',
    category: 'Automation',
    type: 'concept',
    description:
      'A WhatsApp automation concept for lead capture, automated responses and follow-up reminders for a service business.',
    tags: ['Automation', 'WhatsApp', 'Lead Capture'],
  },
  {
    slug: 'ai-chatbot-concept',
    title: 'AI Customer Support Chatbot',
    category: 'AI',
    type: 'concept',
    description:
      'An AI chatbot concept that handles customer FAQs, qualifies leads and routes inquiries to the right channel.',
    tags: ['AI', 'Chatbot', 'Customer Support', 'Automation'],
  },
];
