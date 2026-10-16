'use client';

import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowUpRight, ChartNoAxesColumn, ChevronDown, ListFilter, Search, Users, Workflow } from 'lucide-react';
import { demoCurrency, demoOpportunities, demoStages, type DemoOpportunity } from '@/data/crm-demo';
import styles from './home-hero.module.css';

const tabs = [
  { name: 'Pipeline', icon: Workflow },
  { name: 'Contacts', icon: Users },
  { name: 'Reports', icon: ChartNoAxesColumn },
] as const;
type Tab = typeof tabs[number]['name'];

export function CrmDemo() {
  const id = useId();
  const [tab, setTab] = useState<Tab>('Pipeline');
  const [query, setQuery] = useState('');
  const [owner, setOwner] = useState('All owners');
  const [selectedId, setSelectedId] = useState(demoOpportunities[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const records = demoOpportunities.filter(record =>
    (owner === 'All owners' || record.owner === owner) &&
    `${record.company} ${record.contact} ${record.project}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const selected = records.find(record => record.id === selectedId) || records[0];
  const total = records.reduce((sum, record) => sum + record.value, 0);
  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + tabs.length - 1) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault();
    setTab(tabs[next].name);
    tabRefs.current[next]?.focus();
  }

  return (
    <figure className={styles.demoFigure}>
      <div className={styles.demo} aria-label="Interactive CRM concept">
        <div className={styles.demoTopbar}>
          <span className={styles.demoBrand}>Buildvo CRM<span aria-hidden="true"> / </span><span>Demo workspace</span></span>
          <span className={styles.demoDate}>October 2026 · USD</span>
        </div>
        <div className={styles.demoBody}>
          <div className={styles.demoSidebar}>
            <div className={styles.demoTabs} role="tablist" aria-label="Explore the CRM demo">
              {tabs.map(({ name, icon: Icon }, index) => (
                <button key={name} ref={element => { tabRefs.current[index] = element; }} id={`${id}-tab-${name}`} role="tab" aria-selected={tab === name} aria-controls={`${id}-panel-${name}`} tabIndex={tab === name ? 0 : -1} onClick={() => setTab(name)} onKeyDown={event => onTabKey(event, index)}>
                  <Icon size={16} strokeWidth={1.5} aria-hidden="true" />{name}
                </button>
              ))}
            </div>
            <p className={styles.sidebarNote}>From first enquiry<br />to the next follow-up.</p>
          </div>
          <div className={styles.demoMain}>
            <div className={styles.demoHeading}>
              <div><p className={styles.demoBreadcrumb}>Sales workspace</p><h2>{tab === 'Pipeline' ? 'Every lead. A next step.' : tab === 'Contacts' ? 'People behind the pipeline.' : 'The numbers, traced back.'}</h2></div>
              <div className={styles.pipelineTotal}><strong>{demoCurrency(total)}</strong><span>{records.length} open {records.length === 1 ? 'opportunity' : 'opportunities'}</span></div>
            </div>
            <div className={styles.demoToolbar}>
              <label className={styles.demoSearch}><Search size={16} aria-hidden="true" /><span className="sr-only">Search demo records</span><input placeholder="Find a company…" value={query} onChange={event => setQuery(event.target.value)} /></label>
              <label className={styles.demoFilter}><ListFilter size={16} aria-hidden="true" /><span className="sr-only">Filter demo by owner</span><select value={owner} onChange={event => setOwner(event.target.value)}><option>All owners</option><option>Maya</option><option>Arjun</option></select><ChevronDown size={14} aria-hidden="true" /></label>
            </div>
            <div id={`${id}-panel-${tab}`} role="tabpanel" aria-labelledby={`${id}-tab-${tab}`} tabIndex={0} className={styles.demoPanel}>
              {records.length === 0 ? (
                <div className={styles.empty}><p>No demo records match those filters.</p><button onClick={() => { setQuery(''); setOwner('All owners'); }}>Clear filters<ArrowUpRight size={16} aria-hidden="true" /></button></div>
              ) : tab === 'Pipeline' ? (
                <div className={styles.pipelineLayout}>
                  <div className={styles.tableWrap}>
                    <table className={styles.pipelineTable}>
                      <caption className="sr-only">Fictional sales opportunities. Select a company to read its next action.</caption>
                      <thead><tr><th scope="col">Company / project</th><th scope="col" className={styles.stageColumn}>Stage</th><th scope="col">Value</th><th scope="col" className={styles.dueColumn}>Follow-up</th></tr></thead>
                      <tbody>{records.map(record => (
                        <tr key={record.id} data-selected={selected?.id === record.id}>
                          <th scope="row"><button aria-pressed={selected?.id === record.id} aria-controls={`${id}-detail`} onClick={() => setSelectedId(record.id)}><span>{record.company}</span><small>{record.project}</small><span className={styles.mobileStage}>{record.stage} · {record.dueLabel}</span></button></th>
                          <td className={styles.stageColumn}><span className={styles.stage} data-stage={record.stage}>{record.stage}</span></td>
                          <td className={styles.amount}>{demoCurrency(record.value)}</td>
                          <td className={styles.dueColumn}><time dateTime={record.due}>{record.dueLabel}</time><small>{record.owner}</small></td>
                        </tr>
                      ))}</tbody>
                    </table>
                  </div>
                  {selected && <OpportunityDetail record={selected} id={`${id}-detail`} />}
                </div>
              ) : tab === 'Contacts' ? (
                <div className={styles.tableWrap}>
                  <table className={styles.contactsTable}>
                    <caption className="sr-only">Contacts from the fictional sales opportunities</caption>
                    <thead><tr><th scope="col">Contact / role</th><th scope="col">Company</th><th scope="col" className={styles.dueColumn}>Source</th><th scope="col" className={styles.dueColumn}>Owner</th></tr></thead>
                    <tbody>{records.map(record => <tr key={record.id}><th scope="row"><span>{record.contact}</span><small>{record.role}</small></th><td>{record.company}</td><td className={styles.dueColumn}>{record.channel}</td><td className={styles.dueColumn}><span className={styles.ownerInitial} aria-hidden="true">{record.owner.slice(0, 1)}</span>{record.owner}</td></tr>)}</tbody>
                  </table>
                </div>
              ) : (
                <div className={styles.report}>
                  <h3>Open value by stage</h3><p>These totals use the same records shown in the pipeline.</p>
                  <div className={styles.reportRows}>{demoStages.map(stage => {
                    const inStage = records.filter(record => record.stage === stage);
                    const value = inStage.reduce((sum, record) => sum + record.value, 0);
                    return <div className={styles.reportRow} key={stage}><div><span>{stage}</span><strong>{demoCurrency(value)}</strong><small>{inStage.length} {inStage.length === 1 ? 'opportunity' : 'opportunities'}</small></div><div className={styles.barTrack} aria-hidden="true"><span style={{ width: `${total ? value / total * 100 : 0}%` }} /></div></div>;
                  })}</div>
                </div>
              )}
            </div>
            <div className={styles.demoStatus}><span aria-live="polite">{records.length} of {demoOpportunities.length} sample records</span><span>Fictional data · No account needed</span></div>
          </div>
        </div>
      </div>
      <figcaption className={styles.demoCaption}><span><span className={styles.marker} aria-hidden="true" />A CRM concept by Buildvo.</span><span>Try the tabs, search or select a company.</span></figcaption>
    </figure>
  );
}

function OpportunityDetail({ record, id }: { record: DemoOpportunity; id: string }) {
  return <aside id={id} className={styles.detail} aria-label="Selected opportunity" aria-live="polite">
    <div className={styles.detailTop}><span>Next action</span><span>{record.id}</span></div>
    <h3>{record.nextAction}</h3>
    <div className={styles.actionOwner}><span className={styles.ownerInitial} aria-hidden="true">{record.owner.slice(0, 1)}</span><span>{record.owner}<small>Due {record.dueLabel} 2026</small></span></div>
    <p className={styles.detailNote}>{record.note}</p>
    <div className={styles.detailContact}><span>Client contact</span><strong>{record.contact}</strong><small>{record.role}</small></div>
  </aside>;
}
