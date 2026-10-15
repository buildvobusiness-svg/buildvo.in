'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
type Consent='accepted'|'rejected';
const key='buildvo-consent-v1';
declare global { interface Window { dataLayer?:unknown[]; gtag?:(...args:unknown[])=>void; clarity?:(...args:unknown[])=>void; } }
function loadScript(src:string,id:string){if(document.getElementById(id))return;const script=document.createElement('script');script.id=id;script.src=src;script.async=true;document.head.appendChild(script);}
export function trackEvent(name:string, params:Record<string,unknown>={}){try{if(localStorage.getItem(key)==='accepted')window.gtag?.('event',name,params);}catch{/* Storage may be disabled. */}}
export function CookiePreferencesButton(){return <button onClick={()=>window.dispatchEvent(new Event('buildvo:cookie-preferences'))}>Cookie preferences</button>;}
export function ConsentManager(){
  const [visible,setVisible]=useState(false);
  const [consent,setConsent]=useState<Consent|null>(null);
  useEffect(()=>{try{const stored=localStorage.getItem(key);if(stored==='accepted'||stored==='rejected')setConsent(stored);else setVisible(true);}catch{setVisible(true);}const open=()=>setVisible(true);window.addEventListener('buildvo:cookie-preferences',open);return()=>window.removeEventListener('buildvo:cookie-preferences',open);},[]);
  useEffect(()=>{if(consent!=='accepted')return;const ga=process.env.NEXT_PUBLIC_GA_ID;const clarity=process.env.NEXT_PUBLIC_CLARITY_ID;if(ga&&/^G-[A-Z0-9]+$/.test(ga)){window.dataLayer=window.dataLayer||[];window.gtag=function(...args:unknown[]){window.dataLayer?.push(args);};window.gtag('js',new Date());window.gtag('config',ga,{anonymize_ip:true});loadScript(`https://www.googletagmanager.com/gtag/js?id=${ga}`,'buildvo-ga');}if(clarity&&/^[a-z0-9]+$/i.test(clarity)){const queue:unknown[][]=[];const stub=(...args:unknown[])=>{queue.push(args);};Object.assign(stub,{q:queue});window.clarity=stub;loadScript(`https://www.clarity.ms/tag/${clarity}`,'buildvo-clarity');}},[consent]);
  const choose=(value:Consent)=>{try{localStorage.setItem(key,value);}catch{/* Preference still applies to this page. */}setVisible(false);if(value==='rejected'&&consent==='accepted'){document.cookie.split(';').forEach(cookie=>{const name=cookie.split('=')[0].trim();if(/^(_ga|_gid|_clck|_clsk)/.test(name)){for(const domain of ['',location.hostname,`.${location.hostname}`])document.cookie=`${name}=; Max-Age=0; path=/; ${domain?`domain=${domain};`:''} SameSite=Lax`;}});location.reload();return;}setConsent(value);};
  if(!visible)return null;
  return <div className="consent-banner" role="region" aria-label="Cookie preferences"><div><strong>A little privacy, by default.</strong><p>Optional analytics stay off until you agree. <Link prefetch={false} href="/privacy-policy">Privacy policy</Link></p></div><div className="consent-actions"><button onClick={()=>choose('rejected')}>Essential only</button><button onClick={()=>choose('accepted')}>Allow analytics</button></div></div>;
}
