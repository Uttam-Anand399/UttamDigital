import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { useSEO } from '@/hooks/useSEO';
import { business } from '@/data/business';
import type { Crumb } from '@/lib/types';

interface LegalPageProps {
  title: string;
  crumbs: Crumb[];
  sections: { heading: string; body: string[] }[];
  seoTitle: string;
  seoDescription: string;
  canonicalPath: string;
}

export function LegalPage({
  title,
  crumbs,
  sections,
  seoTitle,
  seoDescription,
  canonicalPath,
}: LegalPageProps) {
  useSEO({
    title: seoTitle,
    description: seoDescription,
    canonicalPath,
  });

  return (
    <>
      <div className="border-b border-navy-50 bg-navy-50/30">
        <div className="container-px py-10">
          <Breadcrumbs items={crumbs} />
          <h1 className="text-4xl font-extrabold text-navy-900 sm:text-5xl">{title}</h1>
          <p className="mt-3 text-sm text-navy-500">
            Last updated: January 2026
          </p>
        </div>
      </div>

      <section className="section-padding">
        <div className="container-px">
          <div className="mx-auto max-w-3xl space-y-8">
            <div className="rounded-2xl border border-gold-200 bg-gold-50 p-5">
              <p className="text-sm leading-relaxed text-navy-800">
                <strong>Disclaimer:</strong> This page is provided for informational
                purposes only and does not constitute legal advice. Please consult a
                qualified legal professional for advice specific to your situation.
              </p>
            </div>

            {sections.map((section) => (
              <div key={section.heading}>
                <h2 className="mb-3 text-xl font-bold text-navy-900">{section.heading}</h2>
                {section.body.map((paragraph, index) => (
                  <p key={index} className="mb-3 text-[16px] leading-relaxed text-navy-700">
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}

            <div className="mt-10 rounded-2xl border border-navy-100 bg-navy-50/50 p-6">
              <p className="text-sm font-semibold text-navy-900">Contact Us</p>
              <p className="mt-2 text-sm text-navy-600">
                If you have any questions about this page, please contact us at{' '}
                <a href={`mailto:${business.email}`} className="font-semibold text-electric-600 hover:underline">
                  {business.email}
                </a>{' '}
                or call{' '}
                <a href={`tel:${business.phoneE164}`} className="font-semibold text-electric-600 hover:underline">
                  {business.phone}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      crumbs={[{ label: 'Privacy Policy', href: '/privacy-policy' }]}
      seoTitle="Privacy Policy — Uttam Digital"
      seoDescription="Privacy policy for Uttam Digital detailing how we handle your information."
      canonicalPath="/privacy-policy"
      sections={[
        {
          heading: 'Introduction',
          body: [
            'Uttam Digital ("we", "us", "our") respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use and protect information when you visit our website or contact us.',
            'By using our website and services, you agree to the practices described in this Privacy Policy.',
          ],
        },
        {
          heading: 'Information We Collect',
          body: [
            'When you contact us through our contact form, WhatsApp, phone or email, we may collect the following information:',
            'Your name, business name, phone number, email address, service requirements, project details and any other information you choose to provide.',
            'We do not collect sensitive personal information such as Aadhaar numbers, bank account details or passwords through our website.',
          ],
        },
        {
          heading: 'How We Use Your Information',
          body: [
            'We use the information you provide to:',
            'Respond to your enquiries and provide information about our services. Communicate with you about your project or service requirements. Improve our website and services. Send you relevant updates if you have requested them.',
            'We do not sell, rent or share your personal information with third parties for marketing purposes.',
          ],
        },
        {
          heading: 'Cookies and Analytics',
          body: [
            'Our website may use cookies and analytics tools (such as Google Analytics) to understand how visitors use the site. This helps us improve the website and user experience.',
            'You can control cookies through your browser settings. Analytics tools may be configured in the future using environment variables — no external API keys are required during the initial build.',
          ],
        },
        {
          heading: 'Data Security',
          body: [
            'We take reasonable measures to protect your information from unauthorized access, alteration or disclosure. We do not store unnecessary personal information.',
            'However, no method of transmission over the internet is completely secure. We cannot guarantee absolute security of your information.',
          ],
        },
        {
          heading: 'Third-Party Links',
          body: [
            'Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those websites. We encourage you to review their privacy policies.',
          ],
        },
        {
          heading: 'Your Rights',
          body: [
            'You have the right to request access to, correction of, or deletion of your personal information. To exercise these rights, please contact us using the details below.',
          ],
        },
        {
          heading: 'Changes to This Policy',
          body: [
            'We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date.',
          ],
        },
      ]}
    />
  );
}

export function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      crumbs={[{ label: 'Terms & Conditions', href: '/terms' }]}
      seoTitle="Terms & Conditions — Uttam Digital"
      seoDescription="Terms and conditions for using Uttam Digital's website and services."
      canonicalPath="/terms"
      sections={[
        {
          heading: 'Introduction',
          body: [
            'These Terms & Conditions govern your use of the Uttam Digital website and our services. By accessing our website or engaging our services, you agree to these terms.',
            'If you do not agree with any part of these terms, please do not use our website or services.',
          ],
        },
        {
          heading: 'Services',
          body: [
            'Uttam Digital provides digital solutions including but not limited to website development, ecommerce development, digital marketing, social media management, Google Business Profile services, WhatsApp solutions, online ordering and booking systems, business automation, AI solutions and branding design.',
            'The specific scope, timeline and cost of each project will be agreed upon separately with each client before work begins.',
          ],
        },
        {
          heading: 'No Guarantees',
          body: [
            'We do not guarantee specific results including but not limited to Google rankings, leads, sales, ROI or business outcomes. Digital marketing and SEO results depend on many factors including market conditions, competition, budget, offer and execution.',
            'Our role is to provide professional services using best practices. Results may vary based on factors beyond our control.',
          ],
        },
        {
          heading: 'Client Responsibilities',
          body: [
            'Clients are responsible for providing accurate information, timely content (text, images, logos) and necessary access to platforms where required.',
            'Delays in providing required information or materials may affect project timelines.',
          ],
        },
        {
          heading: 'Payment',
          body: [
            'Payment terms, including amounts, milestones and schedules, will be agreed upon before starting each project. Unless otherwise agreed, projects typically require an advance payment before work begins.',
          ],
        },
        {
          heading: 'Intellectual Property',
          body: [
            'Upon full payment, the client receives ownership of the final deliverables created specifically for their project. Uttam Digital retains the right to use tools, frameworks and code libraries developed independently.',
            'Third-party tools, plugins and platforms used in projects are subject to their respective licenses.',
          ],
        },
        {
          heading: 'Limitation of Liability',
          body: [
            'Uttam Digital is not liable for any indirect, incidental or consequential damages arising from the use of our services. Our liability is limited to the fees paid for the specific service in question.',
          ],
        },
        {
          heading: 'Changes to Terms',
          body: [
            'We may update these Terms & Conditions from time to time. Changes will be posted on this page with an updated date.',
          ],
        },
      ]}
    />
  );
}

export function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      crumbs={[{ label: 'Disclaimer', href: '/disclaimer' }]}
      seoTitle="Disclaimer — Uttam Digital"
      seoDescription="Disclaimer for Uttam Digital's website and services."
      canonicalPath="/disclaimer"
      sections={[
        {
          heading: 'General Information',
          body: [
            'The information provided on the Uttam Digital website is for general informational purposes only. While we strive to keep information accurate and up to date, we make no representations or warranties of any kind about the completeness, accuracy or reliability of the information.',
          ],
        },
        {
          heading: 'No Guarantees',
          body: [
            'Uttam Digital does not guarantee specific results from its services. This includes but is not limited to:',
            'Guaranteed #1 Google rankings. Guaranteed leads or sales. Guaranteed ROI. Guaranteed business growth.',
            'Digital marketing, SEO and online presence results depend on many factors including market conditions, competition, budget, offer, execution and factors beyond our control.',
          ],
        },
        {
          heading: 'Portfolio and Examples',
          body: [
            'Projects displayed in our portfolio that are labeled as "Concept Project" or "Demo Project" are conceptual demonstrations of the type of work we can deliver. They are not representations of specific real client work unless explicitly stated.',
            'We do not invent clients, client logos or project statistics.',
          ],
        },
        {
          heading: 'Testimonials',
          body: [
            'We do not create fake testimonials or fake star ratings. Client testimonials displayed on our website are genuine feedback from real clients. If no testimonials are available, we clearly state "Client stories coming soon."',
          ],
        },
        {
          heading: 'External Links',
          body: [
            'Our website may contain links to external websites. We are not responsible for the content, accuracy or practices of those websites.',
          ],
        },
        {
          heading: 'Professional Advice',
          body: [
            'Information on this website does not constitute legal, financial or professional advice. For specific advice related to your business, please consult a qualified professional.',
          ],
        },
        {
          heading: 'Changes to This Disclaimer',
          body: [
            'We may update this Disclaimer from time to time. Changes will be posted on this page with an updated date.',
          ],
        },
      ]}
    />
  );
}
