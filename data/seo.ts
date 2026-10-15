// Editorial title overrides keep search results specific and within the brief's target length.
export const seoTitles:Record<string,string>={
  '/careers':'Careers & Collaborations at Buildvo Software',
  '/terms-of-service':'Website Terms, Concepts & Project Inquiries',
  '/services/custom-crm-development':'Custom CRM Development for Growing Businesses',
  '/services/custom-software-development':'Custom Software Development for Business Teams',
  '/services/web-application-development':'Web Application & Customer Portal Development',
  '/services/erp-software-development':'Custom ERP & Operations Software Development',
  '/services/saas-development':'SaaS Development for Subscription Businesses',
  '/services/mvp-development':'MVP Development for a Focused Product Launch',
  '/services/mobile-app-development':'Mobile App Development for iOS and Android',
  '/services/application-modernization':'Application Modernization & Legacy Migration',
  '/services/dedicated-development-team':'Dedicated Development Teams for Your Product',
  '/services/ui-ux-design':'UI/UX Design for Business Software & Products',
  '/services/website-design-development':'Website Design & Development for Businesses',
  '/services/saas-dashboard-design':'SaaS & Dashboard Design for Clearer Workflows',
  '/services/ai-integration-automation':'AI Integration & Business Automation Services',
  '/services/ai-chatbot-development':'AI Chatbot & Knowledge Assistant Development',
  '/industries/real-estate':'Custom CRM Development for Real Estate Teams',
  '/industries/restaurants-hospitality':'Restaurant CRM & Hospitality Software Design',
  '/industries/logistics':'Custom Logistics & Shipment Tracking Software',
  '/industries/healthcare-clinics':'Custom Clinic & Appointment Management Software',
  '/industries/ecommerce-retail':'Custom Ecommerce & Retail Operations Software',
  '/case-studies/estate-sales-workspace':'Real Estate CRM Concept: From Lead to Booking',
  '/case-studies/restaurant-guest-workspace':'Restaurant CRM Concept: A Guest Workspace',
  '/case-studies/construction-operations-workspace':'Construction ERP Concept: Connected Site Work',
  '/insights/how-much-does-custom-crm-cost':'Custom CRM Cost: What Moves the Project Price',
  '/insights/crm-for-real-estate-companies':'CRM for Real Estate: Which Features to Include',
};
export function searchDescription(description:string,path:string){
  if(description.length>=140)return description;
  const endings=path.startsWith('/case-studies/')?[' Explore this concept build.',' View the concept.']:path.startsWith('/industries/')?[' Explore workflows, modules, and scope.',' See the proposed modules and delivery process.']:path.startsWith('/insights/')?[' Read the practical guide.',' Read the guide.']:[' Scope the right first release.',' Explore the approach.',' See how we scope the work.'];
  return [...endings,' Explore the approach.'].map(ending=>description+ending).find(text=>text.length>=140&&text.length<=160)||description;
}
