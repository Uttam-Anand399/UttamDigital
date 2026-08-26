import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { business, contactLinks } from '@/data/business';
import {
  footerQuickLinks,
  footerServiceLinks,
  footerLegalLinks,
} from '@/data/navigation';
import { services } from '@/data/services';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-navy-200">
      <div className="container-px py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-navy-300">
              {business.shortDescription}. {business.description}
            </p>
            <p className="mt-4 text-sm font-semibold text-gold-400">
              {business.secondaryMessage}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {business.serviceAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-navy-700 px-3 py-1 text-xs font-medium text-navy-300"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-navy-300 transition-colors hover:text-electric-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="space-y-2.5">
              {footerServiceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-navy-300 transition-colors hover:text-electric-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="space-y-3.5">
              <li>
                <a
                  href={contactLinks.phone}
                  className="flex items-start gap-3 text-sm text-navy-300 transition-colors hover:text-electric-400"
                >
                  <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-electric-500" />
                  {business.phone}
                </a>
              </li>
              <li>
                <a
                  href={contactLinks.email}
                  className="flex items-start gap-3 text-sm text-navy-300 transition-colors hover:text-electric-400 break-all"
                >
                  <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-electric-500" />
                  {business.email}
                </a>
              </li>
              <li>
                <span className="flex items-start gap-3 text-sm text-navy-300">
                  <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-electric-500" />
                  <span>
                    {business.address.line1},<br />
                    {business.address.line2},<br />
                    {business.address.line3}
                  </span>
                </span>
              </li>
            </ul>
            <a
              href={contactLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp mt-5 w-full text-sm"
            >
              Chat With Us
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-navy-800 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-navy-400">
            &copy; {year} {business.name}. All Rights Reserved.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {footerLegalLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-sm text-navy-400 transition-colors hover:text-electric-400"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
