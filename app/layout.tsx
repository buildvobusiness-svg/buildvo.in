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

const display=localFont({src:[{path:'../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2',weight:'400',style:'normal'},{path:'../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2',weight:'400',style:'italic'}],variable:'--font-display',display:'swap'});
const sans=localFont({src:'../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2',variable:'--font-sans',display:'swap',weight:'100 900'});
const mono=localFont({src:'../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',variable:'--font-mono',display:'swap',preload:false,weight:'100 800'});
export const metadata:Metadata={metadataBase:new URL(site.url),title:{default:'Custom CRM & Software Development Company | Buildvo',template:'%s | Buildvo'},description:'Buildvo builds custom CRMs, business software, web platforms, and AI automation around your workflows. Based in India. Working with teams worldwide.',robots:process.env.NEXT_PUBLIC_ALLOW_INDEXING==='true'?{index:true,follow:true}:{index:false,follow:true},verification:process.env.GOOGLE_SITE_VERIFICATION?{google:process.env.GOOGLE_SITE_VERIFICATION}:undefined,icons:{icon:'/icon.svg',apple:'/icon.svg'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}><body><a href="#main" className="skip-link">Skip to content</a><Header/><main id="main">{children}</main><Footer/><a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat with Buildvo on WhatsApp"><MessageCircle size={22} strokeWidth={1.5}/></a><ConsentManager/><MotionController/><OrganizationSchema/></body></html>;}
