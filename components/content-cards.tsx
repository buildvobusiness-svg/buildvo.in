import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { StudioImage, articleScene, conceptScene } from './studio-image';
import type { ContentEntry } from '@/lib/content';

export function CaseCard({entry,index=0}:{entry:ContentEntry;index?:number}){
  return <article className={`case-card case-tone-${index%3}`}><Link prefetch={false} href={`/case-studies/${entry.slug}`} className="case-cover photo-case-cover"><div className="case-cover-label"><span>{entry.industry?.replaceAll('-',' ')}</span><span>CONCEPT BUILD</span></div><StudioImage scene={conceptScene(entry.slug)} sizes="(max-width: 767px) 85vw, 540px" /><span className="cover-open"><ArrowUpRight size={21} strokeWidth={1.5}/></span></Link><div className="case-info"><div className="tag-list">{entry.tags.map(tag=><span key={tag}>{tag}</span>)}</div><h3><Link prefetch={false} href={`/case-studies/${entry.slug}`}>{entry.title}</Link></h3><p>{entry.result}</p><span className="concept-note">Independent concept · fictional sample data</span></div></article>;
}
export function ArticleCard({entry,index=0}:{entry:ContentEntry;index?:number}){
  return <article className="article-card"><Link prefetch={false} href={`/insights/${entry.slug}`} className="article-cover photo-article-cover" aria-label={`Read ${entry.title}`}><StudioImage scene={articleScene(entry.slug)} sizes="(max-width: 767px) 100vw, 33vw"/><span className="eyebrow">{entry.category}</span><span className="cover-number">0{index+1} <ArrowUpRight size={16}/></span></Link><div className="article-meta"><span>Buildvo / Field notes</span><span>{entry.readingTime}</span></div><h3><Link prefetch={false} href={`/insights/${entry.slug}`}>{entry.title}</Link></h3></article>;
}
