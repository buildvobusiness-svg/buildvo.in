import { Resend } from 'resend';
import type { Lead } from '@prisma/client';
import { getDb } from './db';
export async function deliverLead(lead:Lead){
  const db=getDb();
  if(lead.emailStatus!=='SENT'){
    try{if(!process.env.RESEND_API_KEY||!process.env.RESEND_FROM||!process.env.LEAD_NOTIFICATION_EMAIL)throw new Error('Email is not configured');const resend=new Resend(process.env.RESEND_API_KEY);const {error}=await resend.emails.send({from:process.env.RESEND_FROM,to:process.env.LEAD_NOTIFICATION_EMAIL,replyTo:lead.email,subject:`Buildvo inquiry: ${lead.service}`,text:`New project inquiry\n\nName: ${lead.name}\nEmail: ${lead.email}\nCompany: ${lead.company}\nPhone: ${lead.phone}\nService: ${lead.service}\nBudget: ${lead.budget} USD\nSource: ${lead.source}\n\n${lead.description}\n\nReference: ${lead.id}`},{idempotencyKey:`buildvo-lead-${lead.id}`});if(error)throw new Error(error.name);await db.lead.update({where:{id:lead.id},data:{emailStatus:'SENT'}});}catch{await db.lead.update({where:{id:lead.id},data:{emailStatus:'FAILED'}});console.error('Lead notification delivery failed; retry required.',{leadId:lead.id});}
  }
  const webhook=process.env.LEAD_WEBHOOK_URL;
  if(!webhook){if(lead.webhookStatus!=='DISABLED')await db.lead.update({where:{id:lead.id},data:{webhookStatus:'DISABLED'}});return;}
  if(lead.webhookStatus==='SENT')return;
  try{const url=new URL(webhook);if(url.protocol!=='https:')throw new Error('Webhook must use HTTPS');const isSlack=url.hostname==='hooks.slack.com';const payload=isSlack?{text:`New Buildvo inquiry\nService: ${lead.service}\nBudget: ${lead.budget} USD\nReference: ${lead.id}\nOpen the lead database or notification email for contact details.`}:{event:'lead.created',lead:{id:lead.id,service:lead.service,budget:lead.budget,createdAt:lead.createdAt}};const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json','Idempotency-Key':lead.id,...(process.env.LEAD_WEBHOOK_BEARER_TOKEN?{Authorization:`Bearer ${process.env.LEAD_WEBHOOK_BEARER_TOKEN}`}:{})},body:JSON.stringify(payload),signal:AbortSignal.timeout(8000),redirect:'error'});if(!response.ok)throw new Error('Webhook failed');await db.lead.update({where:{id:lead.id},data:{webhookStatus:'SENT'}});}catch{await db.lead.update({where:{id:lead.id},data:{webhookStatus:'FAILED'}});console.error('Lead webhook delivery failed; retry required.',{leadId:lead.id});}
}
