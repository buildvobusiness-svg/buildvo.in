import { z } from 'zod';
import { budgets } from './lead-options';
export { budgets,intentToService } from './lead-options';
export const leadSchema = z.object({
  name:z.string().trim().min(2,'Please enter your name.').max(100),
  email:z.email('Please enter a valid email address.').max(254),
  company:z.string().trim().max(160).default(''),
  phone:z.string().trim().max(30).refine(value=>!value||/^\+?[\d\s().-]{7,30}$/.test(value),'Please include a valid phone number and country code.').default(''),
  service:z.string().max(80).regex(/^[a-z]+(?:-[a-z]+)*$/,'Please choose a service.'),
  budget:z.enum(budgets),
  description:z.string().trim().min(20,'Tell us a little more—at least 20 characters.').max(5000),
  source:z.string().trim().max(200).default(''),
  consent:z.literal(true,{error:'Please agree so we can respond to your inquiry.'}),
  website:z.string().max(200).default(''),
  token:z.string().max(4096).default(''),
  submissionId:z.uuid(),
});
export type LeadInput=z.infer<typeof leadSchema>;
