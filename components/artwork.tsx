import { Sparkles } from 'lucide-react';
import { StudioImage, industryScene } from './studio-image';

const industrySlugs: Record<string, string> = {
  building: 'real-estate', restaurant: 'restaurants-hospitality', construction: 'construction',
  education: 'education', logistics: 'logistics', healthcare: 'healthcare-clinics', retail: 'ecommerce-retail',
};
export function IndustryArt({ kind, name, priority = false }: { kind: string; name: string; priority?: boolean }) {
  return <div className="industry-art industry-photo" aria-label={name}><StudioImage scene={industryScene(industrySlugs[kind])} priority={priority} sizes={priority ? '(max-width: 767px) 100vw, 50vw' : '(max-width: 767px) 50vw, 33vw'} /></div>;
}
export function WorkflowArt({ compact = false }: { compact?: boolean }) {
  return <div className={`workflow-art ${compact ? 'is-compact' : ''}`} role="img" aria-label="A connected workflow from CRM data through AI assistance to human review"><div className="workflow-node"><span className="node-symbol">↗</span><span>YOUR CRM<small>Records & activity</small></span></div><div className="connector"><span /></div><div className="workflow-node active"><span className="node-symbol"><Sparkles size={21} strokeWidth={1.5}/></span><span>INTELLIGENCE<small>Understand · assist</small></span></div><div className="connector"><span /></div><div className="workflow-node"><span className="node-symbol">✓</span><span>YOUR TEAM<small>Review & decide</small></span></div><div className="workflow-footnote">Your data. Your workflow. A human in control.</div></div>;
}
