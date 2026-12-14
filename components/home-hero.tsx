import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Code2, MousePointer2, Workflow } from 'lucide-react';
import { StudioImage } from './studio-image';
import styles from './software-hero.module.css';

export function HomeHero() {
  return <section className={`hero ${styles.hero}`} data-home-hero aria-labelledby="home-heading">
    <StudioImage scene="workspace" className={styles.scene} priority />
    <div className={styles.shade} />
    <div className={styles.content}>
      <p className={styles.eyebrow}><span /> A SMALL STUDIO. BIG ON USEFUL.</p>
      <h1 id="home-heading">Your business.<br />A little more<br /><em>connected.</em></h1>
      <p className={styles.description}>Custom CRMs, web platforms, and AI automation.<br className={styles.desktopBreak} /> Built around the way you work.</p>
      <div className={styles.actions}>
        <Link href="/contact" className="button button-primary">Let’s build something<ArrowUpRight size={18} /></Link>
        <Link href="/case-studies" className={styles.workLink}>Explore the concepts<ArrowUpRight size={17} /></Link>
      </div>
      <p className={styles.location}>INDEPENDENT SOFTWARE STUDIO · INDORE, INDIA</p>
    </div>
    <div className={styles.photoNote}><MousePointer2 size={17} /><span>Less busywork.<br /><strong>More room to do your thing.</strong></span></div>
    <div className={styles.bottom}>
      <div className={styles.disciplines}><span><Code2 size={16} /> Build</span><span><MousePointer2 size={16} /> Design</span><span><Workflow size={16} /> Automate</span></div>
      <a href="#what-we-build">Meet your next chapter<ArrowDown size={16} /></a>
    </div>
  </section>;
}
