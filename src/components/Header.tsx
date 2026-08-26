import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, MessageCircle, Sparkles } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { mainNav } from '@/data/navigation';
import { business, contactLinks } from '@/data/business';
import { useScrollPosition } from '@/hooks/useScrollPosition';

export function Header() {
  const scrolled = useScrollPosition();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleServicesEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };

  const handleServicesLeave = () => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 150);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-navy-100 bg-white/95 py-2 shadow-sm backdrop-blur-md'
            : 'border-b border-transparent bg-white py-3'
        }`}
      >
        <div className="container-px">
          <div className="flex items-center justify-between gap-4">
            <Logo compact={scrolled} />

            <nav className="hidden items-center gap-1 lg:flex">
              {mainNav.map((item) => {
                if (item.children) {
                  return (
                    <div
                      key={item.label}
                      className="relative"
                      onMouseEnter={handleServicesEnter}
                      onMouseLeave={handleServicesLeave}
                    >
                      <NavLink
                        to={item.href}
                        className={({ isActive }) =>
                          `flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                            isActive
                              ? 'text-electric-600'
                              : 'text-navy-700 hover:text-electric-600'
                          }`
                        }
                      >
                        {item.label}
                        <ChevronDown className={`h-4 w-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                      </NavLink>

                      <div
                        className={`absolute left-1/2 top-full -translate-x-1/2 pt-3 transition-all duration-200 ${
                          servicesOpen
                            ? 'visible opacity-100 translate-y-0'
                            : 'invisible opacity-0 -translate-y-2'
                        }`}
                      >
                        <div className="w-[640px] rounded-2xl border border-navy-100 bg-white p-4 shadow-premium">
                          <div className="grid grid-cols-2 gap-1.5">
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                to={child.href}
                                className="rounded-xl px-4 py-3 transition-colors hover:bg-electric-50"
                              >
                                <span className="block text-sm font-semibold text-navy-900 transition-colors hover:text-electric-700">
                                  {child.label}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <NavLink
                    key={item.label}
                    to={item.href}
                    className={({ isActive }) =>
                      `rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'text-electric-600'
                          : 'text-navy-700 hover:text-electric-600'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <a
                href={contactLinks.phone}
                className="flex items-center gap-1.5 text-sm font-semibold text-navy-700 hover:text-electric-600 transition-colors"
              >
                <Phone className="h-4 w-4" />
                {business.phone}
              </a>
              <Link
                to="/contact"
                className="btn-primary"
                data-track="consultation-cta"
              >
                <Sparkles className="h-4 w-4" />
                Get Free Consultation
              </Link>
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <a
                href={contactLinks.phone}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50 text-navy-700 transition-colors hover:bg-navy-100"
                aria-label="Call us"
              >
                <Phone className="h-5 w-5" />
              </a>
              <a
                href={contactLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#25D366]/10 text-[#25D366] transition-colors hover:bg-[#25D366]/20"
                aria-label="WhatsApp us"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <button
                onClick={() => setMobileOpen(true)}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-white transition-colors hover:bg-navy-800"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[60] lg:hidden ${mobileOpen ? '' : 'pointer-events-none'}`}
        aria-hidden={!mobileOpen}
      >
        <div
          className={`absolute inset-0 bg-navy-950/60 backdrop-blur-sm transition-opacity duration-300 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 h-full w-[85%] max-w-sm overflow-y-auto bg-white shadow-2xl transition-transform duration-300 ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-navy-100 p-4">
            <Logo />
            <button
              onClick={() => setMobileOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50 text-navy-700"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex flex-col p-4">
            {mainNav.map((item) => {
              if (item.children) {
                return (
                  <div key={item.label} className="border-b border-navy-50 py-2">
                    <div className="flex items-center justify-between">
                      <NavLink
                        to={item.href}
                        className={({ isActive }) =>
                          `py-2.5 text-base font-bold ${isActive ? 'text-electric-600' : 'text-navy-900'}`
                        }
                      >
                        {item.label}
                      </NavLink>
                      <button
                        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-navy-500"
                        aria-label="Toggle services"
                      >
                        <ChevronDown className={`h-5 w-5 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                      </button>
                    </div>
                    {mobileServicesOpen && (
                      <div className="mt-2 flex flex-col gap-1 pl-4">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            to={child.href}
                            className="rounded-lg py-2 text-sm font-medium text-navy-600 hover:text-electric-600"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <NavLink
                  key={item.label}
                  to={item.href}
                  className={({ isActive }) =>
                    `border-b border-navy-50 py-3 text-base font-bold ${
                      isActive ? 'text-electric-600' : 'text-navy-900'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}

            <Link to="/contact" className="btn-primary mt-6 w-full">
              <Sparkles className="h-4 w-4" />
              Get Free Consultation
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
}
