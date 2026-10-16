import { Button } from './ui';
import { CrmDemo } from './crm-demo';
import styles from './home-hero.module.css';

export function HomeHero() {
  return (
    <section className={`${styles.hero} hero`} aria-labelledby="home-heading">
      <div className="container">
        <div className={styles.intro}>
          <div className={styles.title}>
            <p className={styles.kicker}>Software for sales and operations</p>
            <h1 id="home-heading">Custom CRM.<br />Less copy-paste.</h1>
          </div>
          <div className={styles.copy}>
            <p>Buildvo builds software that connects leads, stock records and approvals across the spreadsheets and WhatsApp threads your team uses today.</p>
            <div className={styles.actions}><Button href="/contact?intent=project">Talk through your project</Button><Button href="#what-we-build" secondary>Our services</Button></div>
            <p className={styles.fact}>Based in Indore, India. Working remotely worldwide.</p>
          </div>
        </div>
        <CrmDemo />
      </div>
    </section>
  );
}
