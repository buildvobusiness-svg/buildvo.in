import { createHmac } from 'node:crypto';
import { after } from 'next/server';
import { Prisma } from '@prisma/client';
import { handleLead } from '@/lib/lead-handler';
import { getDb } from '@/lib/db';
import { deliverLead } from '@/lib/lead-delivery';
import { site } from '@/data/site';
export const runtime='nodejs';
export async function POST(request:Request){
  const configured=process.env.NEXT_PUBLIC_LEAD_FORM_ENABLED==='true'&&['DATABASE_URL','RESEND_API_KEY','RESEND_FROM','LEAD_NOTIFICATION_EMAIL','TURNSTILE_SECRET_KEY','NEXT_PUBLIC_TURNSTILE_SITE_KEY'].every(key=>!!process.env[key]);
  return handleLead(request,{configured,allowedOrigins:[site.url.replace(/\/$/,'')],allowedHostnames:(process.env.TURNSTILE_HOSTNAMES||new URL(site.url).hostname).split(',').map(host=>host.trim()).filter(Boolean),verify:async token=>{const response=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({secret:process.env.TURNSTILE_SECRET_KEY,response:token}),signal:AbortSignal.timeout(8000)});if(!response.ok)throw new Error('Turnstile unavailable');return response.json();},rateLimit:async req=>{const db=getDb();const bucket=Math.floor(Date.now()/3600000);const address=req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()||'unknown';const key=createHmac('sha256',process.env.TURNSTILE_SECRET_KEY!).update(`${address}:${bucket}`).digest('hex');const window=await db.rateWindow.upsert({where:{key},create:{key,count:1,expiresAt:new Date((bucket+2)*3600000)},update:{count:{increment:1}}});after(async()=>{await db.rateWindow.deleteMany({where:{expiresAt:{lt:new Date()}}});});return window.count<=8;},save:async data=>{const db=getDb();let lead;try{lead=await db.lead.create({data:{id:data.submissionId,name:data.name,email:data.email,company:data.company,phone:data.phone,service:data.service,budget:data.budget,description:data.description,source:data.source,consentAt:new Date()}});}catch(error){if(error instanceof Prisma.PrismaClientKnownRequestError&&error.code==='P2002'){const existing=await db.lead.findUnique({where:{id:data.submissionId}});if(!existing||existing.email!==data.email||existing.description!==data.description)throw new Error('Submission conflict');lead=existing;}else throw error;}after(async()=>{await deliverLead(lead);});}});
}
