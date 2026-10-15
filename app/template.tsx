'use client';
import { useEffect,useRef } from 'react';
let firstPage=true;
export default function Template({children}:{children:React.ReactNode}){
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{if(firstPage){firstPage=false;return;}if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;let cancelled=false;let stop:(()=>void)|undefined;import('framer-motion').then(({animate})=>{if(!cancelled&&ref.current){const animation=animate(ref.current,{opacity:[.88,1]},{duration:.25});stop=()=>animation.stop();}});return()=>{cancelled=true;stop?.();};},[]);
  return <div ref={ref}>{children}</div>;
}
