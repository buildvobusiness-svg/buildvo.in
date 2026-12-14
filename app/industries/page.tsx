import { StudioImage } from '@/components/studio-image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { industries } from '@/data/industries';
import { IndustryArt } from '@/components/artwork';
import { Breadcrumbs,metadata as makeMetadata } from '@/components/seo';
import { Label,ClosingCTA } from '@/components/ui';
export const metadata=makeMetadata('Custom Business Software for Your Industry','Explore CRM, portals, and operational software for real estate, hospitality, construction, education, logistics, clinics, and retail businesses.','/industries');
export default function Industries(){return <><Breadcrumbs items={[{name:'Industries'}]}/><section className="page-hero container visual-page-hero"><div><Label>Specific work needs specific tools</Label><h1>Your industry.<br/>Your everyday reality.</h1><p>A site visit is not a shipment. A guest is not a sales stage. We start with the records, handoffs, and decisions that make your operation different.</p></div><StudioImage scene="page-industries" priority /></section><section className="container section" style={{paddingTop:20}}><div className="industry-grid">{industries.map(industry=><Link prefetch={false} className="industry-tile" href={`/industries/${industry.slug}`} key={industry.slug}><IndustryArt name={industry.name} kind={industry.symbol}/><div><h3>{industry.name}</h3><ArrowUpRight size={18}/></div><p style={{fontSize:13,color:'var(--text-dim)',paddingBottom:22}}>{industry.description}</p></Link>)}</div><p className="notice">The portfolio currently contains independent concept builds for real estate, restaurants, and construction. The other pages describe proposed capabilities, not completed client engagements.</p></section><ClosingCTA/></>;}
