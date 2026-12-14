'use client';

import Link from 'next/link';
import { StudioImage, serviceScene, industryScene } from './studio-image';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Home, LayoutGrid, Layers, Menu, MessageCircle, Play, Search, Users, X } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';
import { BuildvoMark } from './buildvo-mark';
import { bookingUrl, site, whatsappUrl } from '@/data/site';
import type { Service } from '@/data/services';
import type { Industry } from '@/data/industries';
import styles from './navigation.module.css';

type SearchEntry = { title: string; url: string; category: string };
type Props = { services: Pick<Service, 'slug' | 'title' | 'group' | 'pitch'>[]; industries: Pick<Industry, 'slug' | 'name'>[]; articles: SearchEntry[] };
const links = [{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: 'Industries', href: '/industries' }, { name: 'Concepts', href: '/case-studies' }, { name: 'Company', href: '/company' }, { name: 'Insights', href: '/insights' }];

export function Wordmark() { return <span className={styles.wordmark}><BuildvoMark /><span>Buildvo<span className={styles.period}>.</span></span></span>; }

export function HeaderClient({ services, industries, articles }: Props) {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const [open, setOpen] = useState<'Services' | 'Industries' | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [preview, setPreview] = useState(services[0]);
  const [query, setQuery] = useState('');
  const headerRef = useRef<HTMLElement>(null);
  const mobileRef = useRef<HTMLDialogElement>(null);
  const searchRef = useRef<HTMLDialogElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const isCurrent = (href: string) => href === '/' ? pathname === '/' : pathname.startsWith(href);
  const searchEntries: SearchEntry[] = [...services.map(item => ({ title: item.title, url: `/services/${item.slug}`, category: 'Service' })), ...industries.map(item => ({ title: item.name, url: `/industries/${item.slug}`, category: 'Industry' })), ...articles, { title: 'Contact Buildvo', url: '/contact', category: 'Company' }, { title: 'How we build', url: '/process', category: 'Process' }];
  const results = searchEntries.filter(item => `${item.title} ${item.category}`.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 8);
  function showSearch() { setOpen(null); mobileRef.current?.close(); searchRef.current?.showModal(); requestAnimationFrame(() => searchInput.current?.focus()); }

  useEffect(() => { setOpen(null); mobileRef.current?.close(); searchRef.current?.close(); }, [pathname]);
  useEffect(() => {
    const scroll = () => { setScrolled(window.scrollY > 32); const hero = document.querySelector('[data-home-hero]'); setPastHero(hero ? hero.getBoundingClientRect().bottom < 80 : window.scrollY > 200); };
    scroll(); window.addEventListener('scroll', scroll, { passive: true });
    return () => window.removeEventListener('scroll', scroll);
  }, [pathname]);
  useEffect(() => {
    const outside = (event: MouseEvent) => { if (!headerRef.current?.contains(event.target as Node)) setOpen(null); };
    const keyboard = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setOpen(null); mobileRef.current?.close(); searchRef.current?.showModal(); requestAnimationFrame(() => searchInput.current?.focus()); }
      if (event.key === 'Escape' && open) { document.getElementById(`nav-${open}`)?.focus(); setOpen(null); }
    };
    document.addEventListener('click', outside); document.addEventListener('keydown', keyboard);
    return () => { document.removeEventListener('click', outside); document.removeEventListener('keydown', keyboard); };
  }, [open]);

  return <>
    <header ref={headerRef} className={`header ${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.bar}>
        <Link prefetch={false} href="/" className={styles.logoPill} aria-label="Buildvo home"><Wordmark /></Link>
        <nav className={styles.menuPill} aria-label="Main navigation">
          {links.map(link => <div className={styles.navItem} key={link.href}>
            {isCurrent(link.href) && <motion.span className={styles.activePill} layoutId="active-nav" transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 32 }} />}
            <Link prefetch={false} href={link.href} aria-current={isCurrent(link.href) ? 'page' : undefined} className={styles.navLink}>{link.name}</Link>
            {(link.name === 'Services' || link.name === 'Industries') && <button id={`nav-${link.name}`} className={styles.dropdownToggle} aria-label={`Explore ${link.name.toLowerCase()}`} aria-expanded={open === link.name} aria-controls={`menu-${link.name}`} onClick={() => setOpen(open === link.name ? null : link.name as 'Services' | 'Industries')}><ChevronDown size={12} aria-hidden="true" /></button>}
          </div>)}
        </nav>
        <div className={styles.actions}>
          <button className={styles.searchButton} onClick={showSearch} aria-label="Search the site" title="Search · Ctrl/⌘ K"><Search size={19} strokeWidth={1.6} /></button>
          <Link prefetch={false} href="/contact" className={`button button-primary ${styles.projectButton}`}>Start a project<ArrowUpRight size={20} aria-hidden="true" /></Link>
          <button className={styles.mobileButton} aria-label="Open navigation" aria-haspopup="dialog" onClick={() => mobileRef.current?.showModal()}><Menu size={22} /></button>
        </div>
      </div>

      {open && <div id={`menu-${open}`} className={`${styles.dropdown} menu-panel`}>

        <div className={styles.dropdownContent}>
          {open === 'Services' ? <>
            <div className={styles.megaGrid}>{(['Build', 'Design', 'Automate'] as const).map(group => <div key={group} className={group === 'Build' ? styles.buildGroup : undefined}><h2>{group}</h2><div className={styles.megaLinks}>{services.filter(item => item.group === group).map(item => <Link prefetch={false} href={`/services/${item.slug}`} key={item.slug} onMouseEnter={() => setPreview(item)} onFocus={() => setPreview(item)}><span>{item.title}</span><small>{item.pitch}</small></Link>)}</div></div>)}
              <aside className={styles.servicePreview}><StudioImage scene={serviceScene(preview.slug)} sizes="260px" /><div><span className="eyebrow">{preview.group}</span><h3>{preview.title}</h3><p>{preview.pitch}</p><Link prefetch={false} href={`/services/${preview.slug}`} aria-label={`Explore ${preview.title}`}><ArrowUpRight size={22} /></Link></div></aside>
            </div>
            <Link prefetch={false} href="/contact" className={styles.megaFooter}>Not sure what you need? Tell us the problem in a few lines.<ArrowUpRight size={18} aria-hidden="true" /></Link>
          </> : <div className={styles.industryLinks}>{industries.map((item) => <Link prefetch={false} href={`/industries/${item.slug}`} key={item.slug}><StudioImage scene={industryScene(item.slug)} sizes="56px" /><span>{item.name}</span><ArrowUpRight size={17} aria-hidden="true" /></Link>)}</div>}
        </div>
      </div>}
    </header>

    <nav className={styles.dock} aria-label="Quick navigation">
      {[{ href: '/', name: 'Home', Icon: Home }, { href: '/services', name: 'Services', Icon: LayoutGrid }, { href: '/case-studies', name: 'Concepts', Icon: Layers }, { href: '/company', name: 'About', Icon: Users }].map(({ href, name, Icon }) => <Link prefetch={false} key={href} href={href} aria-label={name} aria-current={isCurrent(href) ? 'page' : undefined} data-tooltip={name}><Icon size={19} strokeWidth={1.6} /></Link>)}
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" data-tooltip="WhatsApp"><MessageCircle size={19} strokeWidth={1.6} /></a>
      <span className={styles.dockDivider} /><ThemeToggle />
      <Link prefetch={false} href="/process" aria-label="See how we build" data-tooltip="See how we build"><Play size={18} strokeWidth={1.6} /></Link>
    </nav>

    <dialog ref={mobileRef} className={`mobile-dialog ${styles.mobileSheet}`} aria-label="Navigation">

      <div className={styles.sheetContent}><div className={styles.sheetHead}><Link href="/" onClick={() => mobileRef.current?.close()} aria-label="Buildvo home"><Wordmark /></Link><button aria-label="Close navigation" onClick={() => mobileRef.current?.close()}><X size={24} /></button></div>
        <nav aria-label="Mobile navigation"><Link href="/" aria-current={pathname === '/' ? 'page' : undefined} onClick={() => mobileRef.current?.close()}>Home<ArrowUpRight size={22} /></Link><details><summary>Services<ChevronDown size={20} /></summary><div className={styles.mobileSubnav}><Link href="/services">All services</Link>{services.map(item => <Link key={item.slug} href={`/services/${item.slug}`}>{item.title}</Link>)}</div></details><details><summary>Industries<ChevronDown size={20} /></summary><div className={styles.mobileSubnav}><Link href="/industries">All industries</Link>{industries.map(item => <Link key={item.slug} href={`/industries/${item.slug}`}>{item.name}</Link>)}</div></details>{links.slice(3).map(item => <Link key={item.href} href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined}>{item.name}<ArrowUpRight size={22} /></Link>)}</nav>
        <div className={styles.sheetTools}><button onClick={showSearch}><Search size={19} />Search the site</button><ThemeToggle /></div>
        <Link href="/contact" className="button button-primary">Start a project<ArrowUpRight size={20} /></Link><a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={styles.sheetWhatsApp}><MessageCircle size={18} />Chat on WhatsApp</a><p>{site.location}</p>
      </div>
    </dialog>

    <dialog ref={searchRef} className={styles.searchDialog} aria-label="Site search" onClick={event => { if (event.target === event.currentTarget) searchRef.current?.close(); }}>
      <div className={styles.searchPanel}><div className={styles.searchTop}><Search size={22} /><label className="sr-only" htmlFor="command-search">Search services, industries and articles</label><input id="command-search" ref={searchInput} type="search" placeholder="Search Buildvo…" value={query} onChange={event => setQuery(event.target.value)} /><button aria-label="Close search" onClick={() => searchRef.current?.close()}><X size={22} /></button></div><p className="eyebrow">{query ? 'Matching pages' : 'Explore Buildvo'}</p><div className={styles.searchResults} aria-live="polite">{results.length ? results.map(item => <Link prefetch={false} href={item.url} key={item.url}><span><small>{item.category}</small>{item.title}</span><ArrowUpRight size={19} /></Link>) : <p>No matching pages. Try “CRM”, “property” or “automation”.</p>}</div><div className={styles.searchHint}>Tab to browse · Enter to open · Esc to close</div></div>
    </dialog>
    <div className={`${styles.mobileContact} ${pastHero ? styles.mobileContactVisible : ''}`} inert={!pastHero}><Link prefetch={false} href={bookingUrl}>Book a call<ArrowUpRight size={17} /></Link><a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><MessageCircle size={20} /></a></div>
  </>;
}
