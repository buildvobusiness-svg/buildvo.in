import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Dashboard } from './dashboard';
import type { ContentEntry } from '@/lib/content';

export function CaseCard({entry,index=0}:{entry:ContentEntry;index?:number}){
  return <article className={`case-card case-tone-${index%3}`}><Link prefetch={false} href={`/case-studies/${entry.slug}`} className="case-cover"><div className="case-cover-label"><span>{entry.industry?.replaceAll('-',' ')}</span><span>CONCEPT BUILD</span></div><div className="case-screen" aria-hidden="true" inert><Dashboard compact initialTab={index===1?'Contacts':index===2?'Reports':'Pipeline'}/></div><span className="cover-open"><ArrowUpRight size={21} strokeWidth={1.5}/></span></Link><div className="case-info"><div className="tag-list">{entry.tags.map(tag=><span key={tag}>{tag}</span>)}</div><h3><Link prefetch={false} href={`/case-studies/${entry.slug}`}>{entry.title}</Link></h3><p>{entry.result}</p><span className="concept-note">Independent concept · fictional sample data</span></div></article>;
}
export function ArticleCard({entry,index=0}:{entry:ContentEntry;index?:number}){
  return <article className="article-card"><Link prefetch={false} href={`/insights/${entry.slug}`} className={`article-cover article-tone-${index%3}`}><span className="eyebrow">Buildvo / Field notes</span><span className="article-cover-title">{entry.slug.includes('cost')?'Scope before\nprice.':entry.slug.includes('ai-')?'A little more\nintelligence.':entry.slug.includes('real-estate')?'A better view\nof the pipeline.':entry.slug.includes('timezone')?'Different clocks.\nShared progress.':'Build it.\nOr buy it?'}</span><div className="editorial-shape" aria-hidden="true"/><span className="cover-number">0{index+1} <ArrowUpRight size={16}/></span></Link><div className="article-meta"><span>{entry.category}</span><span>{entry.readingTime}</span></div><h3><Link prefetch={false} href={`/insights/${entry.slug}`}>{entry.title}</Link></h3><p>{entry.description}</p></article>;
}
