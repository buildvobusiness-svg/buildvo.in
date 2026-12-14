import { StudioImage } from '@/components/studio-image';
import { getEntries } from '@/lib/content';
import { CaseCard } from '@/components/content-cards';
import { FilterGrid } from '@/components/filter-grid';
import { Breadcrumbs,metadata as makeMetadata } from '@/components/seo';
import { Label,ClosingCTA } from '@/components/ui';
export const metadata=makeMetadata('CRM & Business Software Concept Portfolio','Explore Buildvo’s real-estate CRM, restaurant workspace, and construction software concepts. Clearly labeled sample work with fictional demonstration data.','/case-studies');
export default function Work(){const entries=getEntries('case-studies');return <><Breadcrumbs items={[{name:'Selected work'}]}/><section className="page-hero container visual-page-hero"><div><Label>Selected concept builds</Label><h1>Ideas made<br/>tangible.</h1><p>Software is easier to discuss when you can see the workflow. These independent concepts show how we approach real operational problems.</p><div className="concept-banner">Every project below is a concept build. These are not client engagements. Names, records, and interface figures are fictional; no business results are claimed.</div></div><StudioImage scene="page-concepts" priority /></section><section className="container section" style={{paddingTop:0}}><FilterGrid entries={entries.map(({slug,category,industry,service,tags})=>({slug,category,industry,service,tags}))} kind="work">{entries.map((entry,index)=><CaseCard key={entry.slug} entry={entry} index={index}/>)}</FilterGrid></section><ClosingCTA/></>;}
