// Fictional demo records, never client evidence. Every displayed total is derived here.
export const demoStages = ['Qualified', 'Proposal sent', 'In review'] as const;
export type DemoOpportunity = {
  id: string;
  company: string;
  project: string;
  contact: string;
  role: string;
  owner: 'Maya' | 'Arjun';
  value: number;
  stage: typeof demoStages[number];
  nextAction: string;
  due: string;
  dueLabel: string;
  note: string;
  channel: string;
};

export const demoOpportunities: DemoOpportunity[] = [
  { id: 'OP-1042', company: 'Saffron House Hotels', project: 'Guest enquiry workflow', contact: 'Rhea Kapoor', role: 'Operations manager', owner: 'Maya', value: 27800, stage: 'Proposal sent', nextAction: 'Walk through the booking handoff', due: '2026-10-19', dueLabel: '19 Oct', note: 'Three properties share one enquiry inbox. The front desk needs to see who owns each follow-up before a booking is confirmed.', channel: 'Email' },
  { id: 'OP-1043', company: 'Brackenfield Estates', project: 'Property sales CRM', contact: 'Elliot Brooks', role: 'Sales director', owner: 'Arjun', value: 16400, stage: 'In review', nextAction: 'Confirm the lead assignment rules', due: '2026-10-20', dueLabel: '20 Oct', note: 'Route new enquiries by property and agent availability. Keep viewing appointments on the same lead record.', channel: 'WhatsApp' },
  { id: 'OP-1044', company: 'Kestrel Works', project: 'Purchase approvals', contact: 'Nadia Rahman', role: 'Procurement lead', owner: 'Maya', value: 12600, stage: 'Qualified', nextAction: 'Map the purchase approval steps', due: '2026-10-20', dueLabel: '20 Oct', note: 'Purchase requests arrive by email. The team wants each request, budget check and approval decision kept together.', channel: 'Referral' },
  { id: 'OP-1045', company: 'Harborline Supply', project: 'Vendor ordering portal', contact: 'Daniel Park', role: 'General manager', owner: 'Arjun', value: 9600, stage: 'Proposal sent', nextAction: 'Review the vendor account screens', due: '2026-10-21', dueLabel: '21 Oct', note: 'Vendors need to check order status and upload delivery notes without asking the operations team for an update.', channel: 'Website' },
  { id: 'OP-1046', company: 'Morrow Studio', project: 'Project and billing workspace', contact: 'Leah Morgan', role: 'Studio director', owner: 'Maya', value: 22400, stage: 'In review', nextAction: 'Agree the project-to-invoice fields', due: '2026-10-22', dueLabel: '22 Oct', note: 'Connect approved project milestones to invoice drafts. Keep changes visible to the project lead and finance team.', channel: 'Email' },
  { id: 'OP-1047', company: 'Orchard Clinic', project: 'Equipment service tracker', contact: 'Amir Hussain', role: 'Facilities manager', owner: 'Arjun', value: 7200, stage: 'Qualified', nextAction: 'Review the equipment register', due: '2026-10-23', dueLabel: '23 Oct', note: 'Track equipment, maintenance dates and supplier contacts. No patient records are involved in this workflow.', channel: 'Referral' },
];

export function demoCurrency(value: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
}
