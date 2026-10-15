import { SiteSearch } from '@/components/site-search';
import { Button,Label } from '@/components/ui';
export default function NotFound(){return <section className="page-hero container" style={{paddingBlock:100,minHeight:'65vh'}}><Label>404 / A missing piece</Label><h1>This page took<br/>a wrong <em>turn.</em></h1><p>The address may have changed, or the page may not exist. Search the site or take one of these paths.</p><SiteSearch/><div className="error-actions"><Button href="/services">Explore services</Button><Button href="/contact" secondary>Talk to Buildvo</Button></div></section>;}
