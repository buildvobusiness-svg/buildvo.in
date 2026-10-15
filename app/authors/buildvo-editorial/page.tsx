import { Breadcrumbs,metadata as makeMetadata } from '@/components/seo';
import { Label } from '@/components/ui';
import { ArticleCard } from '@/components/content-cards';
import { getEntries } from '@/lib/content';
export const metadata=makeMetadata('Buildvo Editorial: Software & CRM Field Notes','Meet the editorial voice behind Buildvo’s practical guides to CRM, custom software, project planning, and AI integration. Read the latest articles.','/authors/buildvo-editorial');
export default function Author(){return <><Breadcrumbs items={[{name:'Insights',href:'/insights'},{name:'Buildvo editorial'}]}/><section className="page-hero container"><Label>Our notebook, in plain language</Label><h1>Buildvo <em>editorial.</em></h1><p>Practical writing about the decisions behind useful software. These articles explain our proposed approach to scoping, design, development, and automation. They do not claim unverified client results.</p></section><section className="section container" style={{paddingTop:0}}><div className="article-grid">{getEntries('insights').map((entry,index)=><ArticleCard key={entry.slug} entry={entry} index={index}/>)}</div></section></>;}
