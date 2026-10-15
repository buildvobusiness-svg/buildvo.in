import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
export type ContentEntry = { slug:string; title:string; description:string; date:string; author:string; tags:string[]; cover:string; readingTime:string; body:string; category:string; industry?:string; service?:string; label?:string; result?:string; timeline?:string; tech?:string[] };
export function getEntries(type:'insights'|'case-studies'):ContentEntry[]{const dir=path.join(process.cwd(),'content',type);return fs.readdirSync(dir).filter(file=>file.endsWith('.mdx')).map(file=>{const {data,content}=matter(fs.readFileSync(path.join(dir,file),'utf8'));return {...data,slug:file.replace(/\.mdx$/,''),body:content} as ContentEntry;}).sort((a,b)=>b.date.localeCompare(a.date)||a.title.localeCompare(b.title));}
export function getEntry(type:'insights'|'case-studies',slug:string){return getEntries(type).find(entry=>entry.slug===slug);}
export function headingId(text:string){return text.toLowerCase().replace(/[^a-z0-9\s-]/g,'').trim().replace(/\s+/g,'-');}
export function tableOfContents(body:string){return [...body.matchAll(/^## (.+)$/gm)].map(match=>({title:match[1],id:headingId(match[1])}));}
