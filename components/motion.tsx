'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export function MotionController() {
  const pathname = usePathname();
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return;
    const observer = new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');observer.unobserve(entry.target);}}),{threshold:.07});
    document.querySelectorAll('[data-reveal]').forEach(el=>{el.classList.add('will-reveal');observer.observe(el);});
    return ()=>observer.disconnect();
  },[pathname]);
  useEffect(()=>{
    if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;
    let destroy: (()=>void)|undefined;
    let disposed=false;
    import('lenis').then(({default:Lenis})=>{ if(disposed)return; const lenis = new Lenis({autoRaf:true,duration:.85,anchors:true}); destroy=()=>lenis.destroy(); });
    return ()=>{disposed=true;destroy?.();};
  },[]);
  useEffect(()=>{ document.documentElement.style.setProperty('--scroll-progress','0%'); const update=()=>{const height=document.documentElement.scrollHeight-window.innerHeight;document.documentElement.style.setProperty('--scroll-progress',`${height>0?window.scrollY/height*100:0}%`);}; window.addEventListener('scroll',update,{passive:true}); update(); return ()=>window.removeEventListener('scroll',update); },[pathname]);
  return null;
}
export function HeroGlow() {
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches)return; const parent=ref.current?.parentElement; const move=(e:MouseEvent)=>{const bounds=parent?.getBoundingClientRect();if(bounds&&ref.current){ref.current.style.left=`${e.clientX-bounds.left}px`;ref.current.style.top=`${e.clientY-bounds.top}px`;}};parent?.addEventListener('mousemove',move);return()=>parent?.removeEventListener('mousemove',move);},[]);
  return <div className="hero-glow" ref={ref} aria-hidden="true"/>;
}
