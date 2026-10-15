import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';
import fs from 'node:fs/promises';
const chrome=await launch({chromePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',chromeFlags:['--headless','--disable-gpu','--no-first-run']});
await fs.mkdir('test-results',{recursive:true});
try{for(const [name,path] of [['home','/'],['crm','/services/custom-crm-development'],['article','/insights/custom-crm-vs-salesforce-hubspot']]){console.log(`Auditing ${name} on mobile…`);const result=await lighthouse(`http://127.0.0.1:3000${path}`,{port:chrome.port,output:'json',logLevel:'error',onlyCategories:['performance','accessibility','best-practices','seo']});await fs.writeFile(`test-results/lighthouse-${name}.json`,result.report);console.log(JSON.stringify({name,scores:Object.fromEntries(Object.entries(result.lhr.categories).map(([key,value])=>[key,Math.round(value.score*100)])),metrics:{LCP:result.lhr.audits['largest-contentful-paint'].displayValue,CLS:result.lhr.audits['cumulative-layout-shift'].displayValue,TBT:result.lhr.audits['total-blocking-time'].displayValue},issues:Object.values(result.lhr.audits).filter(audit=>audit.score!==null&&audit.score<1&&audit.scoreDisplayMode!=='informative').map(audit=>({id:audit.id,title:audit.title,score:audit.score,display: audit.displayValue}))},null,2));}}
finally{await chrome.kill();}
