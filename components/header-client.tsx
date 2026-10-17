'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import type { Service } from '@/data/services';
import { ThemeToggle } from './theme-toggle';
const serviceGroups = ['Build', 'Design', 'Automate'] as const;
import type { Industry } from '@/data/industries';
import { bookingUrl, site } from '@/data/site';

export function Wordmark() { return <span className="wordmark">Buildvo<span aria-hidden="true"/></span>; }
const companyLinks = [{name:'About Buildvo',href:'/company'},{name:'Our process',href:'/process'},{name:'Careers',href:'/careers'},{name:'Contact',href:'/contact'}];
export function HeaderClient({services,industries}:{services:Pick<Service,'slug'|'title'|'group'|'pitch'>[];industries:Pick<Industry,'slug'|'name'>[]}) {
  const [open,setOpen]=useState<string|null>(null);
  const [scrolled,setScrolled]=useState(false);
  const headerRef=useRef<HTMLElement>(null);
  const dialogRef=useRef<HTMLDialogElement>(null);
  const pathname=usePathname();
  useEffect(()=>{setOpen(null);dialogRef.current?.close();},[pathname]);
  useEffect(()=>{const scroll=()=>setScrolled(window.scrollY>20);scroll();window.addEventListener('scroll',scroll,{passive:true});return()=>window.removeEventListener('scroll',scroll);},[]);
  useEffect(()=>{const close=(event:MouseEvent)=>{if(!headerRef.current?.contains(event.target as Node))setOpen(null);};const key=(event:KeyboardEvent)=>{if(event.key==='Escape'&&open){document.getElementById(`nav-${open}`)?.focus();setOpen(null);}};document.addEventListener('click',close);document.addEventListener('keydown',key);return()=>{document.removeEventListener('click',close);document.removeEventListener('keydown',key);};},[open]);
  const dropdown=(name:string)=> <button id={`nav-${name}`} className={`nav-link ${open===name?'is-open':''}`} aria-expanded={open===name} aria-controls={`menu-${name}`} onClick={()=>setOpen(open===name?null:name)}>{name}<ChevronDown size={12} strokeWidth={1.5}/></button>;
  return <header ref={headerRef} className={`header ${scrolled?'is-scrolled':''}`}><div className="header-inner container"><Link prefetch={false} href="/" aria-label="Buildvo home"><Wordmark/></Link><nav className="desktop-nav" aria-label="Main navigation">{dropdown('Services')}{dropdown('Industries')}<Link prefetch={false} className="nav-link" href="/case-studies">Concepts</Link>{dropdown('Company')}<Link prefetch={false} className="nav-link" href="/insights">Insights</Link></nav><div className="header-actions"><ThemeToggle/><Link prefetch={false} href={bookingUrl} className="button button-primary header-book">Book a call<ArrowUpRight size={15} strokeWidth={1.5}/></Link><button aria-label="Open navigation" className="mobile-menu-button" aria-haspopup="dialog" onClick={()=>dialogRef.current?.showModal()}><Menu size={22} strokeWidth={1.5}/></button></div></div>
    {open==='Services'&&<div id="menu-Services" className="nav-dropdown mega-menu"><div className="container mega-columns">{serviceGroups.map(group=><div key={group} className={group==='Build'?'mega-build':undefined}><h2>{group}</h2><div className="mega-links">{services.filter(service=>service.group===group).map(service=><Link prefetch={false} href={`/services/${service.slug}`} key={service.slug}><span>{service.title}</span><small>{service.pitch}</small></Link>)}</div></div>)}</div><div className="mega-footer container"><span>A spreadsheet, a handoff, a repeated task. Start with what gets stuck.</span><Link prefetch={false} href="/services">All 15 services <ArrowUpRight size={15}/></Link></div></div>}
    {open==='Industries'&&<div id="menu-Industries" className="nav-dropdown small-dropdown"><div className="container dropdown-grid">{industries.map(industry=><Link prefetch={false} href={`/industries/${industry.slug}`} key={industry.slug}>{industry.name}<ArrowUpRight size={15}/></Link>)}<Link prefetch={false} href="/industries">Explore all industries<ArrowUpRight size={15}/></Link></div></div>}
    {open==='Company'&&<div id="menu-Company" className="nav-dropdown small-dropdown"><div className="container dropdown-grid">{companyLinks.map(link=><Link prefetch={false} key={link.href} href={link.href}>{link.name}<ArrowUpRight size={15}/></Link>)}</div></div>}
    <dialog className="mobile-dialog" ref={dialogRef} aria-label="Navigation"><div className="mobile-dialog-head"><Link prefetch={false} href="/" onClick={()=>dialogRef.current?.close()}><Wordmark/></Link><button aria-label="Close navigation" onClick={()=>dialogRef.current?.close()}><X size={24}/></button></div><nav aria-label="Mobile navigation"><details><summary>Services<ChevronDown size={20}/></summary><div className="mobile-subnav"><Link prefetch={false} href="/services">All services</Link>{services.map(service=><Link prefetch={false} key={service.slug} href={`/services/${service.slug}`}>{service.title}</Link>)}</div></details><details><summary>Industries<ChevronDown size={20}/></summary><div className="mobile-subnav">{industries.map(industry=><Link prefetch={false} key={industry.slug} href={`/industries/${industry.slug}`}>{industry.name}</Link>)}</div></details><Link prefetch={false} href="/case-studies">Concept projects<ArrowUpRight size={23}/></Link><Link prefetch={false} href="/company">Company<ArrowUpRight size={23}/></Link><Link prefetch={false} href="/process">Our process<ArrowUpRight size={23}/></Link><Link prefetch={false} href="/insights">Insights<ArrowUpRight size={23}/></Link><Link prefetch={false} href="/contact">Start a project<ArrowUpRight size={23}/></Link></nav><p className="mobile-nav-location">{site.location}</p></dialog>
  </header>;
}
