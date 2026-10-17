import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, FileCheck2 } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui';
import facade from '@/public/images/golden-hour-facade.webp';
import mobileFacade from '@/public/images/golden-hour-facade-mobile.webp';
import './preview.css';

export const metadata: Metadata = {
  title: 'Golden Hour — Design foundations | Buildvo',
  description: 'Local review of the Golden Hour typography, palette, surfaces, and themes.',
  robots: { index: false, follow: false },
};

const swatches = [
  ['Mist', '#D9D3C8', 'mist'], ['Sand', '#EDE7DC', 'sand'], ['Cream', '#F7F3EC', 'cream'],
  ['Stone', '#CFC6B8', 'stone'], ['Copper', '#B5653A', 'copper'], ['Charcoal', '#1B1A18', 'charcoal'],
];

export default function DesignPreview() {
  if (process.env.NODE_ENV !== 'development') notFound();
  return <div className="foundation-preview">
    <div className="foundation-topbar">
      <Link href="/" className="foundation-name">Buildvo<span aria-hidden="true"> / </span><span>Golden Hour</span></Link>
      <div><span className="eyebrow">02 / Foundations</span><ThemeToggle /></div>
    </div>

    <section className="foundation-intro" aria-labelledby="foundation-title">
      <div><p className="eyebrow">Custom CRM · Web platforms · AI automation</p>
        <h1 id="foundation-title">Software,<br />built to <em className="headline-accent">spec.</em></h1>
      </div>
      <div className="foundation-type">
        <p className="foundation-caption">A warmer way to build.</p>
        <p>Clear scope. Considered software. A calm visual language, with copper details and room to breathe.</p>
        <dl><div><dt>Display</dt><dd>Newsreader <span>300–400</span></dd></div><div><dt>Body & UI</dt><dd>Hanken Grotesk <span>400–600</span></dd></div><div><dt>Labels</dt><dd>JetBrains Mono <span>400–500</span></dd></div></dl>
      </div>
    </section>

    <section className="foundation-palette" aria-label="Brand palette, light theme reference">
      {swatches.map(([name, hex, token]) => <div className="foundation-swatch" key={name}><span className={`swatch-color swatch-${token}`} /><div><strong>{name}</strong><span>{hex}</span></div></div>)}
    </section>

    <section className="stage-frame foundation-material" aria-label="Glass, buttons, and rounded surface samples">
      <Image src={facade} alt="Golden sunset reflected in the windows of a concrete facade." fill sizes="(max-width: 767px) 100vw, 95vw" preload placeholder="blur" className="foundation-photo foundation-photo-desktop photo-grade" />
      <Image src={mobileFacade} alt="" fill sizes="(max-width: 767px) 100vw, 1px" placeholder="blur" className="foundation-photo foundation-photo-mobile photo-grade" />
      <div className="foundation-material-content">
        <div className="glass glass-strong foundation-light-card">
          <p className="eyebrow"><FileCheck2 size={15} aria-hidden="true" /> A. Written scope</p>
          <h2>Every detail,<br />considered.</h2>
          <p>Define the screens, the rules, and what a finished release should do.</p>
          <Button href="/process">See our process</Button>
        </div>
        <div className="glass glass-dark foundation-dark-card">
          <span className="eyebrow">Build / Design / Automate</span>
          <h2>A system<br />of your own.</h2>
          <p>Start with the work you need to do.</p>
          <Link href="/contact" className="foundation-circle" aria-label="Discuss your project"><ArrowUpRight size={23} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>

    <div className="foundation-footnote"><p>Light and dark glass · Rounded stages · Solid, readable type</p><p>Photography: <a href="https://unsplash.com/photos/xjai6RSPEiI" target="_blank" rel="noopener noreferrer">BDS.Photo / Unsplash<ArrowUpRight size={13} aria-hidden="true" /></a></p></div>

    <section className="foundation-details" aria-label="Interface tokens">
      <div className="surface-card foundation-detail-card"><span className="eyebrow">Radius scale</span><div className="foundation-radii">{[12, 20, 28, 40].map(radius => <span key={radius} style={{ borderRadius: radius }}><span className="display-number">{radius}</span><small>px</small></span>)}</div></div>
      <div className="surface-card foundation-detail-card"><label className="eyebrow" htmlFor="sample-field">Input & focus</label><input id="sample-field" type="text" defaultValue="Your next project" /><p>Tab through the controls to see the copper focus ring.</p></div>
      <div className="surface-card foundation-detail-card"><span className="eyebrow">Next checkpoint</span><h2>The Buildvo mark.</h2><p>Logo options follow approval of these foundations.</p><Link href="/" className="text-link">View the current site<ArrowUpRight size={16} aria-hidden="true" /></Link></div>
    </section>
  </div>;
}
