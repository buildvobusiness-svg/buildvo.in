import { getDb } from '../lib/db';
import { deliverLead } from '../lib/lead-delivery';
async function main(){const db=getDb();try{const leads=await db.lead.findMany({where:{OR:[{emailStatus:{in:['PENDING','FAILED']}},{webhookStatus:{in:['PENDING','FAILED']}}]},orderBy:{createdAt:'asc'},take:100});for(const lead of leads)await deliverLead(lead);console.log(`Processed ${leads.length} queued notifications.`);}finally{await db.$disconnect();}}
main().catch(()=>{console.error('Notification retry could not complete. Check configuration and database connectivity.');process.exitCode=1;});
