import Link from 'next/link';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { HomeHero } from '@/components/home-hero';
import { CrmDemo } from '@/components/crm-demo';
import { Label, SectionHeading, TextLink, FAQ, ClosingCTA } from '@/components/ui';
import { StudioImage, type StudioScene } from '@/components/studio-image';
import { IndustryArt } from '@/components/artwork';
import { CaseCard, ArticleCard } from '@/components/content-cards';
import { metadata as makeMetadata, ProfessionalSchema } from '@/components/seo';
import { industries } from '@/data/industries';
import { homeFaqs } from '@/data/faqs';
import { getEntries } from '@/lib/content';

export const metadata = makeMetadata('Custom CRM & Software Development Company', 'Buildvo builds custom CRMs, business software, web platforms, and AI automation around your workflows. Based in India. Working with teams worldwide.', '/');
const disciplines: { scene: StudioScene; name: string; title: string; text: string; href: string; tags: string[] }[] = [
  { scene: 'home-build', name: 'Build', title: 'Everything, working together.', text: 'A home for your customers, your operations, and your next big idea.', href: '/services#build', tags: ['Custom CRM', 'Web apps', 'Business software'] },
  { scene: 'design', name: 'Design', title: 'Good to look at. Great to use.', text: 'Turn a complicated workflow into a few clear, thoughtful screens.', href: '/services#design', tags: ['UI / UX', 'Prototypes', 'Product design'] },
  { scene: 'automation', name: 'Automate', title: 'Give busywork the day off.', text: 'Connect your tools. Let useful automation handle the repeat tasks.', href: '/services#automate', tags: ['AI assistance', 'Integrations', 'Workflows'] },
];
const steps = [['Discover', 'Start with what gets in your way.'], ['Design', 'See the plan before the build.'], ['Build', 'Try it. Share feedback. Refine.'], ['Launch', 'Test, train, and make the move.'], ['Improve', 'Keep making the work easier.']];
export default function Home() {
  const work = getEntries('case-studies');
  const articles = ['custom-crm-vs-salesforce-hubspot', 'add-ai-to-your-crm', 'custom-software-development-cost'].map(slug => getEntries('insights').find(entry => entry.slug === slug)!);
  return <><HomeHero />
    <section id="what-we-build" className="section container visual-services" data-reveal>
      <SectionHeading number="01" label="A little less friction" title={<>Big ideas.<br /><em>Useful little details.</em></>} text="Three connected disciplines. One better way to work." link={{ href: '/services', text: 'Find your starting point' }} />
      <div className="discipline-grid">{disciplines.map((item, index) => <Link prefetch={false} className="discipline-card" href={item.href} key={item.name}><div className="discipline-image"><StudioImage scene={item.scene} /><span className="discipline-number">0{index + 1} / {item.name}</span><span className="image-arrow"><ArrowUpRight size={22} /></span></div><div className="discipline-copy"><h3>{item.title}</h3><p>{item.text}</p><div className="tag-list">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></Link>)}</div>
    </section>
    <section className="section crm-feature visual-crm" data-reveal><div className="container"><div className="visual-crm-heading"><div><Label number="02">Meet your calmer workday</Label><h2>All the moving parts.<br /><em>One clear picture.</em></h2></div><div><p>A CRM shaped around your pipeline, people, and next steps. Take this little concept for a spin.</p><TextLink href="/services/custom-crm-development">Explore custom CRM</TextLink></div></div><StudioImage scene="home-crm" className="crm-story-image" sizes="(max-width: 767px) 100vw, 1100px" /><div className="demo-overline"><span className="eyebrow">YOUR PIPELINE, REIMAGINED</span><span>TRY THE TABS ↘</span></div><CrmDemo /><div className="demo-caption"><p>Interactive concept · fictional sample data</p><span><Check size={14} /> Your stages. Your fields. Your rules.</span></div></div></section>
    <section className="section work-section" data-reveal><div className="container"><SectionHeading number="03" label="Ideas you can explore" title={<>A glimpse of<br /><em>what’s possible.</em></>} text="Independent concept builds. Real thinking, fictional data." link={{ href: '/case-studies', text: 'Explore the concepts' }} /></div><div className="case-strip container" tabIndex={0} aria-label="Concept projects, scroll horizontally">{work.map((entry, index) => <CaseCard key={entry.slug} entry={entry} index={index} />)}</div></section>
    <section className="section container visual-process" data-reveal><div className="process-photo"><StudioImage scene="home-process" caption="From a rough sketch to a useful screen. · Illustration" /><span className="photo-sticker">Make it clear.<br /><em>Then make it real.</em></span></div><div><Label number="04">Good things take a process</Label><h2>No mystery.<br /><em>Just momentum.</em></h2><p className="section-intro">A shared plan, regular demos, and a handover you can actually use.</p><ol className="compact-steps">{steps.map(([title, text], index) => <li key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight size={16} aria-hidden="true" /></li>)}</ol><TextLink href="/process">See how we build</TextLink></div></section>
    <section className="section container visual-automation" data-reveal><div><Label number="05">A little help from AI</Label><h2>Less copy-paste.<br /><em>More possibility.</em></h2><p className="section-intro">Summarize a conversation. Prepare a follow-up. Connect the dots between your tools.</p><ul className="automation-points"><li><Sparkles size={17} /> Useful assistance, built into your workflow</li><li><Check size={17} /> Your team reviews the important decisions</li></ul><TextLink href="/services/ai-integration-automation">Meet your next time-saver</TextLink></div><StudioImage scene="home-ai" caption="Connected tools. A human in control. · Illustration" /></section>
    <section className="section container visual-industries" data-reveal><SectionHeading number="06" label="For your kind of work" title={<>Different days.<br /><em>Different needs.</em></>} link={{ href: '/industries', text: 'Explore all industries' }} /><div className="industry-grid">{industries.slice(0, 4).map(industry => <Link prefetch={false} className="industry-tile" key={industry.slug} href={`/industries/${industry.slug}`}><IndustryArt kind={industry.symbol} name={industry.name} /><div><h3>{industry.name}</h3><ArrowUpRight size={18} /></div></Link>)}</div></section>
    <section className="section container insights-section" data-reveal><SectionHeading number="07" label="A little food for thought" title={<>Good questions.<br /><em>Clearer answers.</em></>} link={{ href: '/insights', text: 'Open the notebook' }} /><div className="article-grid">{articles.slice(0, 3).map((entry, index) => <ArticleCard key={entry.slug} entry={entry} index={index} />)}</div></section>
    <FAQ number="08" items={homeFaqs.slice(0, 5)} scene="home-faq" /><ClosingCTA scene="home-contact" /><ProfessionalSchema />
  </>;
}
