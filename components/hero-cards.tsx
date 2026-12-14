'use client';

import { useId, useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CircleDot, LockKeyhole, Workflow } from 'lucide-react';
import { demoCurrency, demoOpportunities } from '@/data/crm-demo';
import { BuildvoMark } from './buildvo-mark';
import styles from './golden-hero.module.css';

const tabs = ['Pipeline', 'Contacts', 'Reports'] as const;
const concepts = [
  { title: 'The property sales workspace.', text: 'From the first enquiry to the next viewing.', href: '/case-studies/estate-sales-workspace', image: '/images/home-hero-golden-hour-glass-house-tile.webp', label: 'REAL ESTATE / CRM' },
  { title: 'A shared picture of the site.', text: 'Requests, approvals and the work ahead.', href: '/case-studies/construction-operations-workspace', image: '/images/process-golden-hour-stairs-tile.webp', label: 'CONSTRUCTION / ERP' },
  { title: 'Every guest, remembered.', text: 'Reservations and guest preferences in one place.', href: '/case-studies/restaurant-guest-workspace', image: '/images/golden-hour-facade.webp', label: 'HOSPITALITY / CRM' },
];

export function HeroCRM() {
  const [tab, setTab] = useState<typeof tabs[number]>('Pipeline');
  const id = useId();
  const total = demoOpportunities.reduce((sum, row) => sum + row.value, 0);
  function onKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === 'ArrowRight' ? (index + 1) % 3 : event.key === 'ArrowLeft' ? (index + 2) % 3 : event.key === 'Home' ? 0 : event.key === 'End' ? 2 : null;
    if (next === null) return;
    event.preventDefault(); setTab(tabs[next]); document.getElementById(`${id}-${tabs[next]}`)?.focus();
  }
  return <div className={styles.mockWrap}>
    <span className={`${styles.callout} ${styles.calloutA}`}>A. PIPELINE<span /></span>
    <div className={`glass glass-strong ${styles.crmCard}`} aria-label="CRM concept preview">
      <div className={styles.crmHeader}><span><BuildvoMark />Buildvo CRM</span><span className={styles.demoTag}>Concept build</span></div>
      <div className={styles.crmTitle}><div><span className={styles.micro}>YOUR SALES WORKSPACE</span><h2>Room to <span className="headline-accent">grow.</span></h2></div><span className={styles.crmCount}>{demoOpportunities.length}<small>opportunities</small></span></div>
      <div role="tablist" aria-label="CRM preview" className={styles.crmTabs}>{tabs.map((name, index) => <button key={name} id={`${id}-${name}`} role="tab" tabIndex={tab === name ? 0 : -1} aria-selected={tab === name} aria-controls={`${id}-panel`} onClick={() => setTab(name)} onKeyDown={event => onKey(event, index)}>{name}</button>)}</div>
      <div role="tabpanel" tabIndex={0} id={`${id}-panel`} aria-labelledby={`${id}-${tab}`} className={styles.crmPanel}>
        {tab === 'Pipeline' ? demoOpportunities.slice(0, 2).map(record => <div className={styles.crmRow} key={record.id}><span className={styles.recordIcon}><CircleDot size={16} /></span><span><strong>{record.company}</strong><small>{record.stage}</small></span><span className={styles.recordValue}>{demoCurrency(record.value)}</span></div>) : tab === 'Contacts' ? demoOpportunities.slice(0, 2).map(record => <div className={styles.crmRow} key={record.id}><span className={styles.recordIcon}>{record.contact.slice(0,1)}</span><span><strong>{record.contact}</strong><small>{record.company}</small></span><LockKeyhole size={14} /></div>) : <div className={styles.crmReport}><span>Open pipeline</span><strong>{demoCurrency(total)}</strong><p>Across {demoOpportunities.length} sample opportunities.</p><div aria-hidden="true"><i /><i /><i /><i /><i /></div></div>}
      </div>
      <div className={styles.crmNext}><Workflow size={16} /><span><strong>Next follow-up</strong><small>19 Oct · Maya · Booking handoff</small></span><Check size={16} /></div>
      <div className={styles.crmNote}><LockKeyhole size={12} /><span>Role-based access</span><span>Fictional demo data</span></div>
    </div>
    <span className={`${styles.callout} ${styles.calloutB}`}><span />B. FOLLOW-UP</span><span className={`${styles.callout} ${styles.calloutC}`}><span />C. ROLE ACCESS</span>
  </div>;
}

export function FeaturedConcept() {
  const [index, setIndex] = useState(0);
  const concept = concepts[index];
  return <article className={`glass glass-strong ${styles.featuredCard}`} aria-label="Featured concepts">
    <div className={styles.featureImage}><Image src={concept.image} alt="Golden-hour architectural setting for a software concept." fill sizes="(max-width: 600px) 100px, 150px" /><span>Concept build</span></div>
    <div className={styles.featureBody}><div className={styles.cardOverline}><span>FEATURED CONCEPT</span><span aria-live="polite">0{index + 1} / 03</span></div><div aria-live="polite"><h2>{concept.title}</h2><p>{concept.text}</p></div><div className={styles.featureBottom}><Link href={concept.href}>View concept<ArrowUpRight size={15} /></Link><div><button aria-label="Previous concept" onClick={() => setIndex((index + 2) % 3)}><ArrowLeft size={17} /></button><button aria-label="Next concept" onClick={() => setIndex((index + 1) % 3)}><ArrowRight size={17} /></button></div></div></div>
  </article>;
}
