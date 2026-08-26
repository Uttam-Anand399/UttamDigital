import type { LucideIcon } from 'lucide-react';
import {
  Globe,
  ShoppingCart,
  TrendingUp,
  Share2,
  MapPin,
  MessageCircle,
  CalendarCheck,
  Workflow,
  Bot,
  Palette,
} from 'lucide-react';

export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  shortDescription: string;
  heroHeading: string;
  heroSubheading: string;
  description: string;
  features: string[];
  suitableFor: string[];
  cta: string;
  ctaLink: string;
}

export const services: Service[] = [
  {
    slug: 'website-development',
    title: 'Website Development',
    shortTitle: 'Website Development',
    icon: Globe,
    shortDescription:
      'Professional, responsive and SEO-friendly websites for businesses.',
    heroHeading: 'Professional Website Development',
    heroSubheading:
      'Build a fast, modern, mobile-friendly website that helps customers find and trust your business.',
    description:
      'Uttam Digital builds professional, responsive and SEO-friendly websites tailored to your business. Whether you run a shop, a clinic, a restaurant, a coaching institute, a hotel, a real estate business or a growing company, your website becomes the online face of your brand — helping customers discover you, understand your services and contact you easily.',
    features: [
      'Responsive, mobile-first design',
      'SEO-friendly architecture',
      'Fast loading pages',
      'Contact forms with spam protection',
      'WhatsApp integration',
      'Google Maps integration',
      'Analytics readiness (GA4, Search Console)',
      'Secure HTTPS-ready deployment',
      'Future scalability for new features',
    ],
    suitableFor: [
      'Businesses',
      'Corporate companies',
      'Service providers',
      'Restaurants',
      'Coaching institutes',
      'Clinics',
      'Hotels',
      'Real estate',
      'Local businesses',
      'Startups',
      'Professionals',
    ],
    cta: 'Discuss Your Website',
    ctaLink: '/contact',
  },
  {
    slug: 'ecommerce-website-development',
    title: 'Ecommerce Website Development',
    shortTitle: 'Ecommerce Website',
    icon: ShoppingCart,
    shortDescription:
      'Online stores designed to help businesses sell products and manage orders online.',
    heroHeading: 'Ecommerce Website Development',
    heroSubheading:
      'Launch a complete online store with product catalog, cart, checkout and order management.',
    description:
      'Uttam Digital designs and develops ecommerce websites that help businesses sell products online with ease. From product catalog to checkout, your online store is built to provide a smooth shopping experience for your customers and simple order management for you.',
    features: [
      'Complete online store setup',
      'Product catalog with categories',
      'Detailed product pages',
      'Shopping cart',
      'Secure checkout flow',
      'Payment gateway integration (based on selected platform and provider)',
      'Order management system',
      'WhatsApp integration for orders',
      'Mobile responsive design',
      'SEO-friendly product pages',
    ],
    suitableFor: [
      'Retail businesses',
      'Wholesalers',
      'Manufacturers',
      'Local shops',
      'D2C brands',
      'Startups',
    ],
    cta: 'Build My Online Store',
    ctaLink: '/contact',
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    shortTitle: 'Digital Marketing',
    icon: TrendingUp,
    shortDescription:
      'Digital marketing solutions designed to improve visibility, reach and customer acquisition.',
    heroHeading: 'Digital Marketing That Supports Business Growth',
    heroSubheading:
      'Reach more customers through SEO, local search, social media and strategic marketing.',
    description:
      'Uttam Digital provides digital marketing solutions designed to improve your visibility, reach and customer acquisition. We focus on practical strategies that align with your business goals and target market. Marketing results depend on market conditions, competition, budget, offer and execution — we help you make the most of these factors without making false promises.',
    features: [
      'Search Engine Optimization (SEO)',
      'Local SEO for your area',
      'Google Business Profile optimization',
      'Social media marketing',
      'Paid advertising guidance',
      'Lead generation strategies',
      'Content strategy',
      'Landing pages for conversions',
    ],
    suitableFor: [
      'Local businesses',
      'Startups',
      'Service providers',
      'Retail businesses',
      'Restaurants and cafes',
      'Professionals',
    ],
    cta: 'Grow My Business',
    ctaLink: '/contact',
  },
  {
    slug: 'social-media-management',
    title: 'Social Media Management',
    shortTitle: 'Social Media Management',
    icon: Share2,
    shortDescription:
      'Professional social media management and content support for growing brands.',
    heroHeading: 'Professional Social Media Management',
    heroSubheading:
      'Keep your brand active and professional across social platforms with consistent content.',
    description:
      'Uttam Digital offers professional social media management and content support for growing brands. We help you maintain a consistent, professional presence on social platforms so your audience stays engaged and informed about your products and services.',
    features: [
      'Social media profile setup and optimization',
      'Content planning and scheduling',
      'Post and creative design',
      'Engagement management',
      'Platform-specific strategy',
      'Growth-focused content approach',
    ],
    suitableFor: [
      'Growing brands',
      'Local businesses',
      'Restaurants and cafes',
      'Salons and beauty parlours',
      'Coaching institutes',
      'Startups',
    ],
    cta: 'Manage My Social Media',
    ctaLink: '/contact',
  },
  {
    slug: 'google-business-profile',
    title: 'Google Business Profile',
    shortTitle: 'Google Business Profile',
    icon: MapPin,
    shortDescription:
      'Setup, optimization and management to improve local online visibility.',
    heroHeading: 'Get Found on Google & Google Maps',
    heroSubheading:
      'Make sure customers searching in your area can find, trust and contact your business.',
    description:
      'Uttam Digital helps businesses set up, optimize and manage their Google Business Profile so customers searching in your area can find you on Google Search and Google Maps. A well-maintained profile improves your local online visibility and makes it easier for customers to discover, trust and contact you.',
    features: [
      'Business Profile setup',
      'Profile optimization',
      'Category and service selection',
      'Photo management',
      'Post creation support',
      'Review management support',
      'Local SEO alignment',
      'Website integration',
    ],
    suitableFor: [
      'Local shops',
      'Restaurants and cafes',
      'Salons and beauty parlours',
      'Clinics',
      'Service providers',
      'Hotels',
      'Any business serving a local area',
    ],
    cta: 'Improve My Google Presence',
    ctaLink: '/contact',
  },
  {
    slug: 'whatsapp-business-solutions',
    title: 'WhatsApp Business Solutions',
    shortTitle: 'WhatsApp Business',
    icon: MessageCircle,
    shortDescription:
      'WhatsApp-based customer communication, lead capture and automation solutions.',
    heroHeading: 'WhatsApp Business Solutions',
    heroSubheading:
      'Use WhatsApp to communicate with customers, capture leads and automate responses.',
    description:
      'Uttam Digital sets up and optimizes WhatsApp Business for your business so you can communicate with customers efficiently, capture leads and automate routine responses. WhatsApp is one of the most-used messaging platforms in India — we help you make it a practical business tool.',
    features: [
      'WhatsApp Business setup',
      'Business profile optimization',
      'Click-to-WhatsApp links',
      'Customer communication workflows',
      'Automated responses',
      'FAQ automation',
      'Lead capture',
      'Campaign support',
      'Workflow automation',
    ],
    suitableFor: [
      'Local businesses',
      'Service providers',
      'Retail shops',
      'Restaurants',
      'Clinics',
      'Real estate businesses',
      'Startups',
    ],
    cta: 'Automate My WhatsApp',
    ctaLink: '/contact',
  },
  {
    slug: 'online-ordering-booking',
    title: 'Online Ordering & Booking',
    shortTitle: 'Online Ordering & Booking',
    icon: CalendarCheck,
    shortDescription:
      'Digital ordering, appointment and booking systems for businesses.',
    heroHeading: 'Online Ordering & Booking Systems',
    heroSubheading:
      'Let customers place orders or book appointments online — anytime, from any device.',
    description:
      'Uttam Digital builds digital ordering, appointment and booking systems for businesses. Whether you run a restaurant that needs online ordering, a salon that needs appointment booking, or a clinic that needs patient scheduling, we create a system that works for your specific workflow.',
    features: [
      'Online ordering system',
      'Appointment booking system',
      'Table reservation system',
      'Service scheduling',
      'Automated confirmation messages',
      'WhatsApp notification integration',
      'Mobile-friendly interface',
      'Order and booking management dashboard',
    ],
    suitableFor: [
      'Restaurants and cafes',
      'Salons and beauty parlours',
      'Clinics',
      'Coaching institutes',
      'Service providers',
      'Hotels',
    ],
    cta: 'Set Up Online Ordering',
    ctaLink: '/contact',
  },
  {
    slug: 'business-automation',
    title: 'Business Automation',
    shortTitle: 'Business Automation',
    icon: Workflow,
    shortDescription:
      'Digital workflows and automation that reduce repetitive work and save time.',
    heroHeading: 'Business Automation Solutions',
    heroSubheading:
      'Reduce repetitive work and save time with digital workflows tailored to your business.',
    description:
      'Uttam Digital helps businesses reduce repetitive manual work through practical automation. We build digital workflows that handle routine tasks so you and your team can focus on growth. Automation solutions depend on your actual workflow and available integrations — we work with what you use and build from there.',
    features: [
      'Lead capture automation',
      'Follow-up automation',
      'Appointment reminders',
      'Inquiry management',
      'Internal notifications',
      'Form-to-spreadsheet workflows',
      'CRM workflows',
      'WhatsApp workflows',
      'Reporting automation',
    ],
    suitableFor: [
      'Growing businesses',
      'Service providers',
      'Retail businesses',
      'Coaching institutes',
      'Clinics',
      'Startups',
    ],
    cta: 'Automate My Business',
    ctaLink: '/contact',
  },
  {
    slug: 'ai-solutions',
    title: 'AI Solutions & Automation',
    shortTitle: 'AI Solutions',
    icon: Bot,
    shortDescription:
      'AI-powered tools, assistants, chatbots and automation for practical business use cases.',
    heroHeading: 'AI Solutions for Modern Businesses',
    heroSubheading:
      'Use AI chatbots, assistants and automation for practical, real-world business tasks.',
    description:
      'Uttam Digital helps businesses use AI in practical, meaningful ways. From AI chatbots that handle customer queries to AI assistants that support daily operations, we focus on real business use cases rather than hype. AI is a tool — we help you apply it where it genuinely saves time and improves results.',
    features: [
      'AI chatbots for customer support',
      'AI customer support assistants',
      'AI content workflows',
      'AI lead qualification',
      'AI business assistants',
      'AI document processing',
      'AI-powered automation',
      'Custom AI integrations',
    ],
    suitableFor: [
      'Businesses looking to save time',
      'Customer-focused businesses',
      'Service providers',
      'Growing companies',
      'Startups',
    ],
    cta: 'Explore AI for My Business',
    ctaLink: '/contact',
  },
  {
    slug: 'branding-design',
    title: 'Branding & Design',
    shortTitle: 'Branding & Design',
    icon: Palette,
    shortDescription:
      'Professional logos, posters, visiting cards, banners and digital marketing creatives.',
    heroHeading: 'Branding & Design Services',
    heroSubheading:
      'Professional logos, marketing materials and digital creatives that make your brand stand out.',
    description:
      'Uttam Digital provides professional branding and design services to give your business a strong, consistent visual identity. From logos to marketing materials, we create designs that look professional and communicate your brand clearly across every platform.',
    features: [
      'Logo design',
      'Visiting card design',
      'Poster design',
      'Banner design',
      'Brochure design',
      'Social media creatives',
      'Business profile graphics',
      'Marketing materials',
    ],
    suitableFor: [
      'New businesses',
      'Local shops',
      'Restaurants and cafes',
      'Salons and beauty parlours',
      'Coaching institutes',
      'Startups',
      'Professionals',
    ],
    cta: 'Design My Brand',
    ctaLink: '/contact',
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export const serviceList = services.map((s) => ({
  slug: s.slug,
  title: s.title,
  shortTitle: s.shortTitle,
  icon: s.icon,
  shortDescription: s.shortDescription,
}));
