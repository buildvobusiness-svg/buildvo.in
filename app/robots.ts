import type { MetadataRoute } from 'next';
import { site } from '@/data/site';
export const dynamic='force-static';
export default function robots():MetadataRoute.Robots{return {rules:process.env.NEXT_PUBLIC_ALLOW_INDEXING==='true'?{userAgent:'*',allow:'/',disallow:['/api/','/contact/thank-you']}:{userAgent:'*',disallow:'/'},sitemap:`${site.url}/sitemap.xml`,host:site.url};}
