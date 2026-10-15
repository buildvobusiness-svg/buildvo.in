import Link from 'next/link';
import type { Metadata } from 'next';
import { site } from '@/data/site';
import { seoTitles,searchDescription } from '@/data/seo';

export function metadata(title: string, description: string, path: string): Metadata {
  title=seoTitles[path]||title;
  description=searchDescription(description,path);
  const fullTitle = `${title} | Buildvo`;
  const url = new URL(path, site.url).toString();
  const image = process.env.BUILDVO_STATIC_PREVIEW === 'true' ? '/social-preview.png' : `/og?title=${encodeURIComponent(title)}`;
  return { title:{absolute:fullTitle}, description, alternates: { canonical: url }, openGraph: { title: fullTitle, description, url, type: 'website', siteName: site.name, locale: 'en_US', images: [{ url: image, width: 1200, height: 630, alt: title }] }, twitter: { card: 'summary_large_image', title: fullTitle, description, images: [image] } };
}
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  const all = [{ name: 'Home', href: '/' }, ...items];
  return <><nav aria-label="Breadcrumb" className="breadcrumbs container"><ol>{all.map((item, index) => <li key={item.name}>{index > 0 && <span aria-hidden="true">/</span>}{item.href ? <Link prefetch={false} href={item.href}>{item.name}</Link> : <span aria-current="page">{item.name}</span>}</li>)}</ol></nav><JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: all.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, ...(item.href ? { item: new URL(item.href, site.url).toString() } : {}) })) }} /></>;
}
export function OrganizationSchema() {
  return <><JsonLd data={{ '@context': 'https://schema.org', '@type': 'Organization', '@id': `${site.url}/#organization`, name: site.name, url: site.url, email: site.email, telephone: `+${site.whatsapp}`, description: 'Custom CRM, business software, web platforms, and AI automation from Indore, India.', address: { '@type': 'PostalAddress', addressLocality: 'Indore', addressCountry: 'IN' }, ...(site.social.length ? { sameAs: site.social.map(link => link.url) } : {}) }} /><JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${site.url}/#website`, name: site.name, url: site.url, inLanguage: 'en', publisher: { '@id': `${site.url}/#organization` } }} /></>;
}
export function ProfessionalSchema() {
  return <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ProfessionalService', '@id': `${site.url}/#business`, name: site.name, url: site.url, telephone: `+${site.whatsapp}`, email: site.email, address: { '@type': 'PostalAddress', addressLocality: 'Indore', addressRegion: 'Madhya Pradesh', addressCountry: 'IN' }, areaServed: site.regions.map(name => ({ '@type': 'Country', name })), currenciesAccepted: 'USD' }} />;
}
