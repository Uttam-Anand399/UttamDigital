export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: string;
  content: string[];
}

export const blogCategories = [
  'Digital Marketing',
  'Website Development',
  'Local SEO',
  'Google Business Profile',
  'Ecommerce',
  'AI & Automation',
  'Business Growth',
  'Social Media',
] as const;

export const blogPosts: BlogPost[] = [
  {
    slug: 'why-every-local-business-in-bettiah-needs-google-business-profile',
    title:
      'Why Every Local Business in Bettiah Needs a Google Business Profile',
    excerpt:
      'A Google Business Profile helps customers in your area find you on Google Search and Maps. Here is why it matters for businesses in Bettiah.',
    category: 'Google Business Profile',
    date: '2026-01-15',
    readingTime: '4 min read',
    content: [
      'When someone in Bettiah searches for a product or service, Google shows them businesses that are nearby and relevant. If your business does not have a Google Business Profile, you are likely missing out on those searches — even if you are the closest or best option.',
      'A Google Business Profile is a free tool from Google that lets you manage how your business appears on Google Search and Google Maps. It includes your business name, address, phone number, hours, photos, services and customer reviews.',
      'For local businesses in Bettiah and West Champaran, this is one of the most practical first steps to build an online presence. It does not require a website and it helps you appear in local search results immediately.',
      'A well-optimized profile helps customers find your location, call you directly, visit your website, check your hours and read reviews from other customers. It builds trust before a customer even walks through your door.',
      'At Uttam Digital, we help businesses in Bettiah set up, optimize and manage their Google Business Profile so it accurately represents the business and is more likely to appear in relevant local searches.',
      'If you run a shop, restaurant, salon, clinic, coaching institute or any business serving the Bettiah area, a Google Business Profile is a simple but powerful step toward being found online by the customers already searching for you.',
    ],
  },
  {
    slug: 'how-a-website-can-help-local-business-get-more-customers',
    title:
      'How a Website Can Help a Local Business Get More Customers',
    excerpt:
      'A website is more than an online brochure — it helps customers find, trust and contact your business. Here is how it works.',
    category: 'Website Development',
    date: '2026-01-20',
    readingTime: '5 min read',
    content: [
      'Many local business owners wonder whether they really need a website when they already have a social media page or a Google Business Profile. The short answer is that a website gives you something no social platform can: full control over how your business is presented online.',
      'A website is your own digital storefront. It is open 24 hours a day, it works on every device and it does not change its rules or algorithm. Customers can visit it anytime to learn about your services, see your work and contact you directly.',
      'When someone hears about your business, the first thing many of them do is search for it online. If they find a professional website, it creates trust. If they find nothing — or only a random social post — they may choose a competitor instead.',
      'A website also helps with search visibility. When properly built, it can appear in search results when people look for the products or services you offer in your area. This is especially valuable for businesses in Bettiah and nearby towns where local search is growing.',
      'A good website includes clear information about what you do, easy ways to contact you, integration with WhatsApp and Google Maps, and a design that looks professional on mobile phones — which is how most of your customers will view it.',
      'At Uttam Digital, we build websites that are fast, mobile-friendly and designed to help local businesses attract and convert more customers. It is not about having a fancy website — it is about having one that genuinely helps your business grow.',
    ],
  },
  {
    slug: 'google-business-profile-vs-website-what-does-your-business-need',
    title:
      'Google Business Profile vs Website: What Does Your Business Need?',
    excerpt:
      'Both are valuable, but they serve different purposes. Here is a simple comparison to help you decide.',
    category: 'Local SEO',
    date: '2026-01-25',
    readingTime: '4 min read',
    content: [
      'A common question from local business owners is whether they should start with a Google Business Profile or a website. The honest answer is that both are important, but they do different things — and for most businesses, the best approach is to have both.',
      'A Google Business Profile helps you appear on Google Search and Google Maps when people search for businesses like yours in your area. It is free, quick to set up and extremely effective for local discovery. It shows your location, hours, phone number and reviews.',
      'A website, on the other hand, is your own space on the internet. You control the design, the content and the experience. It can include detailed information about your services, a portfolio, a blog, a contact form, an online store and anything else your business needs.',
      'Think of it this way: your Google Business Profile helps people find you, and your website helps them understand and trust you. The profile gets you on the map — the website closes the deal.',
      'If budget is limited, start with a Google Business Profile. It gives you immediate local visibility at no cost. Then, as your business grows, invest in a website to give customers a richer, more professional experience.',
      'At Uttam Digital, we help businesses in Bettiah and across India with both. Whether you are starting from scratch or looking to upgrade your existing online presence, we can guide you on the right approach for your business and budget.',
    ],
  },
  {
    slug: 'how-whatsapp-can-help-small-businesses-manage-customer-enquiries',
    title:
      'How WhatsApp Can Help Small Businesses Manage Customer Enquiries',
    excerpt:
      'WhatsApp is already on every phone. Here is how small businesses can use it as a practical customer communication tool.',
    category: 'Business Growth',
    date: '2026-02-01',
    readingTime: '4 min read',
    content: [
      'For most small businesses in India, WhatsApp is already the primary way customers reach out. But many businesses use it in an unorganized way — missing messages, forgetting follow-ups and spending time answering the same questions repeatedly.',
      'WhatsApp Business is a free app designed specifically for small businesses. It lets you create a business profile, set up automated greeting and away messages, create quick replies for common questions and organize chats with labels.',
      'With a well-set-up WhatsApp Business profile, you can respond faster, look more professional and avoid losing track of customer conversations. You can also add a click-to-WhatsApp button to your website or Google Business Profile so customers can message you with one tap.',
      'For businesses that receive a lot of enquiries, automation can take it further. Automated responses can acknowledge messages instantly, answer common FAQs and even qualify leads by asking a few questions before you step in.',
      'This is especially useful for restaurants taking orders, clinics managing appointments, salons handling bookings and service providers answering enquiries. Instead of juggling calls and messages, everything flows through one organized channel.',
      'At Uttam Digital, we help businesses set up and optimize WhatsApp Business, create practical automation workflows and integrate WhatsApp with websites and other tools so customer communication becomes smoother and more efficient.',
    ],
  },
  {
    slug: 'how-ai-automation-can-save-time-for-small-businesses',
    title: 'How AI Automation Can Save Time for Small Businesses',
    excerpt:
      'AI is not just for big companies. Here are practical ways small businesses can use AI to save time on everyday tasks.',
    category: 'AI & Automation',
    date: '2026-02-10',
    readingTime: '5 min read',
    content: [
      'AI is often discussed as something complex and futuristic, but for small businesses, the most valuable use of AI is surprisingly simple: saving time on repetitive tasks that take attention away from running the business.',
      'One of the most practical applications is an AI chatbot on your website or WhatsApp. Instead of answering the same questions about hours, location, services and pricing over and over, a chatbot can handle those instantly — and hand off to you when a conversation needs a human touch.',
      'AI can also help with content. Writing social media posts, drafting product descriptions or creating email replies can take hours each week. AI assistants can draft these quickly, giving you a starting point that you simply review and adjust.',
      'For businesses that process documents — invoices, enquiry forms, orders — AI can help extract and organize information automatically. This reduces manual data entry and the errors that come with it.',
      'Another useful area is lead qualification. When a customer fills out a form or sends a message, AI can assess whether they are a good fit based on their responses and prioritize the most promising enquiries for you to follow up first.',
      'The key is to start small. You do not need to automate everything at once. Pick one repetitive task that consumes your time and see if AI can help. Once that works, expand from there.',
      'At Uttam Digital, we focus on practical AI — tools and automations that genuinely help businesses save time and operate more efficiently. No hype, just real solutions for real business needs.',
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const post = getPost(slug);
  if (!post) return blogPosts.slice(0, limit);
  return blogPosts
    .filter((p) => p.slug !== slug && p.category === post.category)
    .concat(blogPosts.filter((p) => p.slug !== slug && p.category !== post.category))
    .slice(0, limit);
}
