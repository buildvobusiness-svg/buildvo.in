export const site = {
  name: 'Buildvo',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://buildvo.com',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'buildvo.business@gmail.com',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '916265350911',
  phone: '+91 62653 50911',
  location: 'Indore, India',
  booking: process.env.NEXT_PUBLIC_BOOKING_URL || '',
  regions: ['United States', 'United Kingdom', 'United Arab Emirates', 'Australia', 'Singapore', 'Canada', 'Germany'],
  social: [] as { label: string; url: string }[],
  responseHours: process.env.NEXT_PUBLIC_RESPONSE_HOURS || '',
  crmStartingPrice: process.env.NEXT_PUBLIC_CRM_STARTING_PRICE_USD || '',
};

export const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hi Buildvo, I would like to discuss a software project.')}`;
export const bookingUrl = site.booking || '/contact?intent=scoping-call';
export const commitments = [
  ['A written scope, before a quote.', 'Agree on the screens, rules, integrations, exclusions, and acceptance criteria before starting a project.'],
  ['Talk to the people building it.', 'Discuss workflows and tradeoffs directly with the people responsible for the product.'],
  ['Ownership, put in writing.', 'Define code ownership, third-party licenses, infrastructure, and account access in your agreement.'],
  ['Working software to review.', 'Plan regular demos around real tasks so feedback arrives while it can still change the product.'],
  ['Confidentiality from the start.', 'Ask for an NDA before sharing sensitive workflows, customer data, or internal documents.'],
  ['A handover you can use.', 'Include a deployment guide, credentials handover, and a support plan in the agreed scope.'],
];
export const processSteps = [
  { title: 'Understand the actual problem.', short: 'Discovery', text: 'Walk through the work as it happens today. We map the people, records, decisions, and workarounds before choosing what to build.', output: 'Workflow map · priorities · initial risks', input: 'Bring an example spreadsheet, a sample task, and the people who do the work.', timing: 'First conversations' },
  { title: 'Put the plan on paper.', short: 'Scope & plan', text: 'Turn the workflow into screens, data models, acceptance criteria, and a staged delivery plan. Agree what is included and what can wait.', output: 'Written scope · prototype · fixed-scope proposal', input: 'Choose a decision-maker and review the scope, assumptions, and exclusions.', timing: 'Before development' },
  { title: 'Build. Show. Refine.', short: 'Build in stages', text: 'Build complete slices of the product, from the database to the interface. Review working features against the agreed tasks and record changes explicitly.', output: 'Working demos · test notes · decision log', input: 'Try each demo with representative tasks and give consolidated feedback.', timing: 'Milestone by milestone' },
  { title: 'Make the move carefully.', short: 'Launch', text: 'Rehearse data migration, check permissions, and verify recovery procedures. Train the people using the system and release with a clear rollback plan.', output: 'Migration report · training · handover checklist', input: 'Confirm acceptance, appoint system owners, and approve the release window.', timing: 'After acceptance testing' },
  { title: 'Keep the system useful.', short: 'Run & improve', text: 'Use production feedback to prioritize fixes and improvements. Agree support coverage, maintenance responsibilities, and a sensible release cadence.', output: 'Support agreement · monitoring · improvement backlog', input: 'Nominate a support contact and keep a prioritized list of improvements.', timing: 'An agreed support period' },
];
