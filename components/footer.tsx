import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { services } from '@/data/services';
import { industries } from '@/data/industries';
import { site, whatsappUrl } from '@/data/site';
import { Wordmark } from './header';
import { CookiePreferencesButton } from './privacy';

const companyLinks = [
  { href: '/company', name: 'About Buildvo' },
  { href: '/process', name: 'How we work' },
  { href: '/case-studies', name: 'Concept projects' },
  { href: '/insights', name: 'Field notes' },
  { href: '/careers', name: 'Careers' },
  { href: '/contact', name: 'Contact' },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <Link prefetch={false} href="/" aria-label="Buildvo home"><Wordmark /></Link>
          <p>CRMs, internal tools and the connections between them.</p>
          <a className="footer-email" href={`mailto:${site.email}`}>
            {site.email}<ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="footer-columns">
          <div className="footer-services">
            <h2>Build, design & automate</h2>
            <div>{services.map(service => (
              <Link prefetch={false} key={service.slug} href={`/services/${service.slug}`}>{service.shortTitle}</Link>
            ))}</div>
          </div>
          <div>
            <h2>Industries</h2>
            {industries.map(industry => <Link prefetch={false} key={industry.slug} href={`/industries/${industry.slug}`}>{industry.name}</Link>)}
          </div>
          <div>
            <h2>Buildvo</h2>
            {companyLinks.map(link => <Link prefetch={false} key={link.href} href={link.href}>{link.name}</Link>)}
          </div>
          <div className="footer-contact">
            <h2>Talk through a workflow</h2>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">Message on WhatsApp<ArrowUpRight size={14} aria-hidden="true" /></a>
            <a href={`tel:+${site.whatsapp}`}>{site.phone}</a>
            <p>{site.location}</p>
            {site.social.map(link => <a href={link.url} key={link.label} target="_blank" rel="noopener noreferrer">{link.label}<ArrowUpRight size={14} aria-hidden="true" /></a>)}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Buildvo</span>
          <div>
            <Link prefetch={false} href="/privacy-policy">Privacy policy</Link>
            <Link prefetch={false} href="/terms-of-service">Terms</Link>
            <CookiePreferencesButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
