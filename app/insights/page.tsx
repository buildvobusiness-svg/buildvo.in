import { getEntries } from '@/lib/content';
import { ArticleCard } from '@/components/content-cards';
import { FilterGrid } from '@/components/filter-grid';
import { Breadcrumbs,metadata as makeMetadata } from '@/components/seo';
import { Label,ClosingCTA } from '@/components/ui';
export const metadata=makeMetadata('Practical Notes on CRM, Software Costs & AI','Clear answers about custom CRM development, software pricing, AI integration, and working with a team in India. Practical guides from Buildvo.','/insights');
export default function Insights(){const entries=getEntries('insights');return <><Breadcrumbs items={[{name:'Insights'}]}/><section className="page-hero container"><Label>The Buildvo notebook</Label><h1>Think clearly.<br/>Build <em>deliberately.</em></h1><p>Practical notes on software decisions, project scope, and the work behind a useful system. Written for the people choosing what to build next.</p></section><section className="section container" style={{paddingTop:0}}><FilterGrid entries={entries.map(({slug,category,tags})=>({slug,category,tags}))} kind="insights">{entries.map((entry,index)=><ArticleCard entry={entry} index={index} key={entry.slug}/>)}</FilterGrid></section><ClosingCTA/></>;}
