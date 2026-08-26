import { Link } from 'react-router-dom';
import { MessageCircle, Sparkles, ArrowRight, MapPin, Monitor, Smartphone, TrendingUp, Bot, ShoppingCart, Share2 } from 'lucide-react';
import { contactLinks } from '@/data/business';
import { useReveal } from '@/hooks/useReveal';

export function Hero() {
  const { ref, visible } = useReveal();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-electric-950">
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: 'radial-gradient(circle at 25% 30%, rgba(59,107,255,0.3) 0%, transparent 50%), radial-gradient(circle at 75% 70%, rgba(244,196,36,0.15) 0%, transparent 50%)',
      }} />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-electric-500/30 to-transparent" />

      <div className="container-px relative py-20 sm:py-24 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div
            ref={ref}
            className={`reveal ${visible ? 'is-visible' : ''} text-center lg:text-left`}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-gold-400 backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              One Stop Digital Solutions for Every Business
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl xl:text-7xl">
              Build Online.
              <br />
              <span className="bg-gradient-to-r from-electric-400 via-electric-300 to-gold-400 bg-clip-text text-transparent">
                Grow Faster.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-navy-200 lg:mx-0">
              Uttam Digital helps businesses build a powerful online presence, reach more
              customers and use digital technology to grow smarter.
            </p>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              <Link to="/contact" className="btn-gold w-full sm:w-auto" data-track="consultation-cta">
                <Sparkles className="h-5 w-5" />
                Get a Free Consultation
              </Link>
              <a
                href={contactLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full border-white/25 bg-white/10 text-white hover:bg-white/20 hover:border-white/40 sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp Us
              </a>
            </div>

            <p className="mt-8 flex items-center justify-center gap-2 text-sm text-navy-300 lg:justify-start">
              <MapPin className="h-4 w-4 text-gold-400" />
              Based in Bettiah, Bihar
              <span className="text-navy-500">•</span>
              Serving Businesses Across India
            </p>
          </div>

          <div className="relative hidden lg:block">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative h-[520px]">
      {/* Main laptop/website mockup */}
      <div className="absolute left-1/2 top-1/2 h-[340px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/10 bg-navy-800/80 p-4 shadow-2xl backdrop-blur-sm animate-float">
        <div className="mb-3 flex gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <div className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
          <div className="h-2.5 w-2.5 rounded-full bg-green-400" />
        </div>
        <div className="space-y-3">
          <div className="h-8 rounded-lg bg-gradient-to-r from-electric-600/60 to-electric-800/60" />
          <div className="grid grid-cols-3 gap-3">
            <div className="h-20 rounded-lg bg-white/10" />
            <div className="h-20 rounded-lg bg-white/10" />
            <div className="h-20 rounded-lg bg-white/10" />
          </div>
          <div className="h-6 w-3/4 rounded-lg bg-white/10" />
          <div className="h-6 w-1/2 rounded-lg bg-white/10" />
          <div className="flex gap-3">
            <div className="h-10 w-32 rounded-lg bg-gold-500/80" />
            <div className="h-10 w-28 rounded-lg border border-white/20" />
          </div>
        </div>
      </div>

      {/* Smartphone mockup */}
      <div className="absolute -bottom-2 right-4 h-[240px] w-[130px] rounded-2xl border border-white/10 bg-navy-800/90 p-3 shadow-2xl backdrop-blur-sm" style={{ animation: 'float 6s ease-in-out infinite 1s' }}>
        <div className="mb-2 h-1.5 w-10 mx-auto rounded-full bg-white/20" />
        <div className="space-y-2">
          <div className="h-16 rounded-lg bg-gradient-to-br from-electric-600/50 to-electric-800/50" />
          <div className="h-4 w-3/4 rounded bg-white/10" />
          <div className="h-4 w-1/2 rounded bg-white/10" />
          <div className="h-8 w-full rounded-lg bg-[#25D366]/60" />
        </div>
      </div>

      {/* Floating cards */}
      <div className="absolute left-0 top-8 rounded-2xl border border-white/10 bg-white/10 p-3 shadow-xl backdrop-blur-md" style={{ animation: 'float 6s ease-in-out infinite 0.5s' }}>
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-electric-500/30">
            <TrendingUp className="h-5 w-5 text-electric-300" />
          </div>
          <div>
            <div className="text-xs font-bold text-white">Growth</div>
            <div className="text-[10px] text-navy-300">Analytics Ready</div>
          </div>
        </div>
      </div>

      <div className="absolute right-0 top-4 rounded-2xl border border-white/10 bg-white/10 p-3 shadow-xl backdrop-blur-md" style={{ animation: 'float 6s ease-in-out infinite 1.5s' }}>
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-500/30">
            <Bot className="h-5 w-5 text-gold-300" />
          </div>
          <div>
            <div className="text-xs font-bold text-white">AI Ready</div>
            <div className="text-[10px] text-navy-300">Automation</div>
          </div>
        </div>
      </div>

      <div className="absolute left-4 bottom-20 rounded-2xl border border-white/10 bg-white/10 p-3 shadow-xl backdrop-blur-md" style={{ animation: 'float 6s ease-in-out infinite 2s' }}>
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#25D366]/30">
            <MessageCircle className="h-5 w-5 text-[#25D366]" />
          </div>
          <div>
            <div className="text-xs font-bold text-white">WhatsApp</div>
            <div className="text-[10px] text-navy-300">Integrated</div>
          </div>
        </div>
      </div>

      {/* Icon row */}
      <div className="absolute bottom-0 right-8 flex gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/10 backdrop-blur-md">
          <Monitor className="h-5 w-5 text-electric-300" />
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/10 backdrop-blur-md">
          <ShoppingCart className="h-5 w-5 text-gold-300" />
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/10 backdrop-blur-md">
          <Share2 className="h-5 w-5 text-electric-300" />
        </div>
      </div>
    </div>
  );
}
