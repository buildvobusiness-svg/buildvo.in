import { MDXRemote } from 'next-mdx-remote/rsc';
import { headingId } from '@/lib/content';
export function ArticleBody({source}:{source:string}){return <div className="prose"><MDXRemote source={source} components={{h2:({children})=><h2 id={headingId(String(children))}>{children}</h2>,a:({href,children,...props})=><a href={href} {...props} {...(href?.startsWith('https:')?{rel:'noopener noreferrer'}:{})}>{children}</a>}}/></div>;}
