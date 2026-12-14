import { StudioImage } from '@/components/studio-image';
import { ContactForm } from '@/components/contact-form';
import { Booking } from '@/components/booking';
import { Breadcrumbs,ProfessionalSchema,metadata as makeMetadata } from '@/components/seo';
import { Label,FAQ } from '@/components/ui';
import { homeFaqs } from '@/data/faqs';
export const metadata=makeMetadata('Contact Buildvo: Scope Your Next Software Project','Tell Buildvo about your CRM, software, or automation project. Share your workflow, budget in USD, and goals, or arrange a practical scoping conversation.','/contact');
export default function Contact(){return <><Breadcrumbs items={[{name:'Contact'}]}/><section className="page-hero container visual-page-hero"><div><Label>Start with a conversation</Label><h1>What should work<br/>better?</h1><p>Tell us what you’re doing today and where it gets difficult. You don’t need a polished brief. A clear problem is enough to start.</p></div><StudioImage scene="page-contact" priority /></section><section className="section container" style={{paddingTop:10}}><ContactForm/><Booking/></section><FAQ items={[homeFaqs[2],homeFaqs[7],homeFaqs[8]]} title={<>Before you say hello.</>}/><ProfessionalSchema/></>;}
