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
  src: '../node_modules/@fontsource/schibsted-grotesk/files/schibsted-grotesk-latin-600-normal.woff2',
  variable: '--font-display', weight: '600', display: 'swap', fallback: ['sans-serif'],
});
const sans = localFont({
  src: [
    { path: '../node_modules/@fontsource/hanken-grotesk/files/hanken-grotesk-latin-400-normal.woff2', weight: '400' },
    { path: '../node_modules/@fontsource/hanken-grotesk/files/hanken-grotesk-latin-500-normal.woff2', weight: '500' },
  ],
  variable: '--font-body', display: 'swap', fallback: ['sans-serif'],
});
const mono = localFont({
  src: '../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2',
  variable: '--font-figures', weight: '500', display: 'swap', preload: false, fallback: ['monospace'],
});
export const metadata:Metadata={metadataBase:new URL(site.url),title:{default:'Custom CRM & Software Development Company | Buildvo',template:'%s | Buildvo'},description:'Buildvo builds custom CRMs, business software, web platforms, and AI automation around your workflows. Based in India. Working with teams worldwide.',robots:process.env.NEXT_PUBLIC_ALLOW_INDEXING==='true'?{index:true,follow:true}:{index:false,follow:true},verification:process.env.GOOGLE_SITE_VERIFICATION?{google:process.env.GOOGLE_SITE_VERIFICATION}:undefined,icons:{icon:'/icon.svg',apple:'/icon.svg'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}><body><a href="#main" className="skip-link">Skip to content</a><Header/><main id="main">{children}</main><Footer/><a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat with Buildvo on WhatsApp"><MessageCircle size={22} strokeWidth={1.5}/></a><ConsentManager/><MotionController/><OrganizationSchema/></body></html>;}
