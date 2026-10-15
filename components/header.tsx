import { HeaderClient } from './header-client';
import { services } from '@/data/services';
import { industries } from '@/data/industries';
export { Wordmark } from './header-client';
export function Header(){return <HeaderClient services={services.map(({slug,title,group,pitch})=>({slug,title,group,pitch}))} industries={industries.map(({slug,name})=>({slug,name}))}/>;}
