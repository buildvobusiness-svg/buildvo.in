'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
export function FilterGrid({entries,children,kind}:{entries:{slug:string;category:string;industry?:string;service?:string;tags:string[]}[];children:React.ReactNode[];kind:'work'|'insights'}){
  const [category,setCategory]=useState('All');
  const [industry,setIndustry]=useState('All');
  const categories=['All',...new Set(entries.map(entry=>kind==='work'?entry.tags[0]:entry.category))];
  return <><div className="filter-bar"><div role="group" aria-label={kind==='work'?'Filter by service':'Filter by category'}>{categories.map(item=><button className={category===item?'active':''} aria-pressed={category===item} onClick={()=>setCategory(item)} key={item}>{item}</button>)}</div>{kind==='work'&&<label><span className="sr-only">Filter by industry</span><select value={industry} onChange={event=>setIndustry(event.target.value)}><option value="All">All industries</option>{[...new Set(entries.map(entry=>entry.industry))].map(item=><option value={item} key={item}>{item?.replaceAll('-',' ')}</option>)}</select></label>}</div><div className={kind==='work'?'case-grid':'article-grid'}>{entries.map((entry,index)=><div key={entry.slug} hidden={!(category==='All'||(kind==='work'?entry.tags[0]:entry.category)===category)||!(industry==='All'||entry.industry===industry)}>{children[index]}</div>)}</div>{!entries.some(entry=>(category==='All'||(kind==='work'?entry.tags[0]:entry.category)===category)&&(industry==='All'||entry.industry===industry))&&<p className="empty-filter" role="status">No concepts match both filters. <button onClick={()=>{setCategory('All');setIndustry('All');}}>Reset filters</button></p>}</>;
}
