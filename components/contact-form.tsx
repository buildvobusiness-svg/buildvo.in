import { ContactFormClient } from './contact-form-client';
import { services } from '@/data/services';
export function ContactForm({compact=false}:{compact?:boolean}){return <ContactFormClient compact={compact} services={services.map(({slug,title})=>({slug,title}))}/>;}
