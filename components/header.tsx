import { HeaderClient } from './header-client';
import { services } from '@/data/services';
import { industries } from '@/data/industries';
import { serviceSummaries } from '@/data/navigation';
import { getEntries } from '@/lib/content';
export { Wordmark } from './header-client';
export function Header(){return <HeaderClient services={services.map(({slug,shortTitle,group})=>({slug,title:shortTitle,group,pitch:serviceSummaries[slug]}))} industries={industries.map(({slug,name})=>({slug,name}))} articles={getEntries('insights').map(entry=>({title:entry.title,url:`/insights/${entry.slug}`,category:'Article'}))}/>;}
