export interface NavItem {
  label: string;
  href: string;
}

export interface NavItemWithChildren extends NavItem {
  children?: NavItem[];
}

export const mainNav: NavItemWithChildren[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Website Development', href: '/services/website-development' },
      { label: 'Ecommerce Website', href: '/services/ecommerce-website-development' },
      { label: 'Digital Marketing', href: '/services/digital-marketing' },
      { label: 'Social Media Management', href: '/services/social-media-management' },
      { label: 'Google Business Profile', href: '/services/google-business-profile' },
      { label: 'WhatsApp Business Solutions', href: '/services/whatsapp-business-solutions' },
      { label: 'Online Ordering & Booking', href: '/services/online-ordering-booking' },
      { label: 'Business Automation', href: '/services/business-automation' },
      { label: 'AI Solutions', href: '/services/ai-solutions' },
      { label: 'Branding & Design', href: '/services/branding-design' },
    ],
  },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const footerQuickLinks: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const footerServiceLinks: NavItem[] = [
  { label: 'Website Development', href: '/services/website-development' },
  { label: 'Ecommerce', href: '/services/ecommerce-website-development' },
  { label: 'Digital Marketing', href: '/services/digital-marketing' },
  { label: 'Social Media', href: '/services/social-media-management' },
  { label: 'Google Business Profile', href: '/services/google-business-profile' },
  { label: 'AI & Automation', href: '/services/ai-solutions' },
];

export const footerLegalLinks: NavItem[] = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Disclaimer', href: '/disclaimer' },
];
