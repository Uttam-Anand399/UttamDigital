import { ButtonLink } from '@/components/ui/ButtonLink';
import { contactLinks } from '@/data/business';
import { MessageCircle, Sparkles } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  primaryCTA?: string;
  primaryLink?: string;
}

export function CTASection({
  title = 'Ready to Build Your Digital Presence?',
  subtitle = "Let's discuss how Uttam Digital can help your business grow online. Get a free consultation today.",
  primaryCTA = 'Get a Free Consultation',
  primaryLink = '/contact',
}: CTASectionProps) {
  const { ref, visible } = useReveal();

  return (
    <section className="section-padding">
      <div className="container-px">
        <div
          ref={ref}
          className={`reveal ${visible ? 'is-visible' : ''} relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-electric-950 px-6 py-14 text-center sm:px-12 sm:py-20`}
        >
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(59,107,255,0.3) 0%, transparent 40%), radial-gradient(circle at 80% 30%, rgba(244,196,36,0.2) 0%, transparent 40%)',
          }} />
          <div className="relative">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-gold-400 backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              Free Consultation
            </span>
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-navy-200">
              {subtitle}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <ButtonLink to={primaryLink} variant="gold" className="w-full sm:w-auto">
                {primaryCTA}
              </ButtonLink>
              <a
                href={contactLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full border-white/30 bg-white/10 text-white hover:bg-white/20 hover:border-white/40 sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
