import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { MessageCircle } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ConsentManager } from '@/components/privacy';
import { MotionController } from '@/components/motion';
import { OrganizationSchema } from '@/components/seo';
import { site,whatsappUrl } from '@/data/site';
import './globals.css';

const display = localFont({
  src: [
    { path: '../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-standard-normal.woff2', weight: '200 800', style: 'normal' },
    { path: '../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-standard-italic.woff2', weight: '200 800', style: 'italic' },
  ],
  variable: '--font-display', display: 'swap', fallback: ['Georgia', 'serif'],
});
const sans = localFont({
  src: [
    { path: '../node_modules/@fontsource/hanken-grotesk/files/hanken-grotesk-latin-400-normal.woff2', weight: '400' },
    { path: '../node_modules/@fontsource/hanken-grotesk/files/hanken-grotesk-latin-500-normal.woff2', weight: '500' },
    { path: '../node_modules/@fontsource/hanken-grotesk/files/hanken-grotesk-latin-600-normal.woff2', weight: '600' },
  ],
  variable: '--font-body', display: 'swap', fallback: ['sans-serif'],
});
const mono = localFont({
  src: '../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
  variable: '--font-figures', weight: '100 800', display: 'swap', preload: false, fallback: ['monospace'],
});
export const metadata:Metadata={metadataBase:new URL(site.url),title:{default:'Custom CRM & Software Development Company | Buildvo',template:'%s | Buildvo'},description:'Buildvo builds custom CRMs, business software, web platforms, and AI automation around your workflows. Based in India. Working with teams worldwide.',robots:process.env.NEXT_PUBLIC_ALLOW_INDEXING==='true'?{index:true,follow:true}:{index:false,follow:true},verification:process.env.GOOGLE_SITE_VERIFICATION?{google:process.env.GOOGLE_SITE_VERIFICATION}:undefined,icons:{icon:'/icon.svg',apple:'/icon.svg'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${mono.variable}`}><head><script dangerouslySetInnerHTML={{ __html: `try{document.documentElement.dataset.theme=localStorage.getItem("buildvo-theme")==="dark"?"dark":"light"}catch{document.documentElement.dataset.theme="light"}` }}/></head><body><a href="#main" className="skip-link">Skip to content</a><Header/><main id="main">{children}</main><Footer/><a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat with Buildvo on WhatsApp"><MessageCircle size={22} strokeWidth={1.5}/></a><ConsentManager/><MotionController/><OrganizationSchema/></body></html>;}
