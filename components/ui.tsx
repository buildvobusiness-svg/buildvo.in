import Link from 'next/link';
import { ArrowUpRight, Plus } from 'lucide-react';
import { JsonLd } from './seo';
import { StudioImage, type StudioScene } from './studio-image';

export function Button({ href, children, secondary = false, className = '' }: { href: string; children: React.ReactNode; secondary?: boolean; className?: string }) {
  return <Link prefetch={false} className={`button ${secondary ? 'button-secondary' : 'button-primary'} ${className}`} href={href}>{children}<ArrowUpRight size={17} strokeWidth={1.5} aria-hidden="true" /></Link>;
}
export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link prefetch={false} href={href} className="text-link">{children}<ArrowUpRight size={17} strokeWidth={1.5} aria-hidden="true" /></Link>;
}
export function Label({ number, children }: { number?: string; children: React.ReactNode }) {
  return <div className="eyebrow">{number && <span>{number} /</span>} {children}</div>;
}
export function SectionHeading({ number, label, title, text, link }: { number?: string; label: string; title: React.ReactNode; text?: string; link?: { href: string; text: string } }) {
  return <div className="section-heading"><div><Label number={number}>{label}</Label><h2>{title}</h2>{text && <p className="section-intro">{text}</p>}</div>{link && <TextLink href={link.href}>{link.text}</TextLink>}</div>;
}
export type FaqItem = { question: string; answer: string };
export function FAQ({ items, title = <>A few good questions.</>, number, scene }: { items: FaqItem[]; title?: React.ReactNode; number?: string; scene?: StudioScene }) {
  return <section className="section container faq-section"><div><Label number={number}>Things worth asking</Label><h2>{title}</h2><p className="section-intro">A clear answer is a good place to start.</p><TextLink href="/contact">Ask us something else</TextLink>{scene && <StudioImage scene={scene} className="faq-story-image" />}</div><div className="faq-list">{items.map((item, i) => <details key={item.question}><summary><span className="faq-number">{String(i + 1).padStart(2, '0')}</span><span>{item.question}</span><Plus size={18} strokeWidth={1.5} aria-hidden="true" /></summary><p>{item.answer}</p></details>)}</div><JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(item => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })) }} /></section>;
}
export function ClosingCTA({ compact = false, scene }: { compact?: boolean; scene?: StudioScene }) {
  return <section className={`visual-closing ${compact ? 'compact' : ''} ${scene ? 'with-image' : 'closing-type'}`}><div className="container"><div><Label>Your next chapter</Label><h2>Got a “what if”?<br /><em>Let’s build on it.</em></h2><Button href="/contact">Tell us your idea</Button></div>{scene && <StudioImage scene={scene} />}</div></section>;
}
