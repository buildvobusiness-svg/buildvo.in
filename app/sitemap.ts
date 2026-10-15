import type { MetadataRoute } from 'next';
import { services } from '@/data/services';
import { industries } from '@/data/industries';
import { getEntries } from '@/lib/content';
import { site } from '@/data/site';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap{return [
  ...['/','/services','/industries','/case-studies','/company','/process','/insights','/contact','/careers','/privacy-policy','/terms-of-service','/authors/buildvo-editorial'].map(path=>({url:new URL(path,site.url).toString(),lastModified:'2026-10-15',changeFrequency:'monthly' as const,priority:path==='/'?1:.7})),
  ...services.map(service=>({url:`${site.url}/services/${service.slug}`,lastModified:'2026-10-15',changeFrequency:'monthly' as const,priority:.8})),
  ...industries.map(industry=>({url:`${site.url}/industries/${industry.slug}`,lastModified:'2026-10-15',changeFrequency:'monthly' as const,priority:.7})),
  ...(['case-studies','insights'] as const).flatMap(type=>getEntries(type).map(entry=>({url:`${site.url}/${type}/${entry.slug}`,lastModified:entry.date,changeFrequency:'monthly' as const,priority:.6})))
];}
