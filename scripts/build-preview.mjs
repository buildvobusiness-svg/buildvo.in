import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
const root=process.cwd();
const holding=path.join(root,'.openai','preview-routes');
const routes=['api','og'];
if(fs.existsSync(holding)&&fs.readdirSync(holding).length)throw new Error('A prior preview build left routes in .openai/preview-routes. Restore them to app/ before retrying.');
fs.mkdirSync(holding,{recursive:true});
const moved=[];
const tsconfigSource=fs.readFileSync('tsconfig.json','utf8');
try{
  const tsconfig=JSON.parse(tsconfigSource);
  tsconfig.include=tsconfig.include.filter(item=>!item.startsWith('.next/'));
  tsconfig.include.push('.next-preview/types/**/*.ts');
  tsconfig.exclude=[...tsconfig.exclude,'.next'];
  fs.writeFileSync('tsconfig.json',JSON.stringify(tsconfig,null,2)+'\n');
  for(const route of routes){const source=path.join(root,'app',route);const destination=path.join(holding,route);if(!source.startsWith(root+path.sep)||!destination.startsWith(root+path.sep))throw new Error('Invalid route path');fs.renameSync(source,destination);moved.push(route);}
  const manifest=JSON.parse(fs.readFileSync('.openai/hosting.json','utf8'));
  const previewOrigin=process.env.BUILDVO_PREVIEW_ORIGIN||'https://buildvo-studio.azure-pike-0825.chatgpt.site';
  const buildArgs=process.env.SITES_BUILD_HELPER?[process.env.SITES_BUILD_HELPER]:['node_modules/next/dist/bin/next','build'];
  const result=spawnSync(process.execPath,buildArgs,{stdio:'inherit',env:{...process.env,BUILDVO_STATIC_PREVIEW:'true',NEXT_PUBLIC_SITE_URL:previewOrigin,NEXT_PUBLIC_ALLOW_INDEXING:'false',NEXT_PUBLIC_LEAD_FORM_ENABLED:'false'}});
  if(result.status!==0)throw new Error('Static review build failed.');
  fs.writeFileSync('.openai/hosting.json',JSON.stringify({...manifest,static:{directory:'out'}},null,2)+'\n');
  console.log('Private static review build: out/. Production Node routes are restored below.');
}finally{for(const route of moved){const source=path.join(holding,route);const destination=path.join(root,'app',route);if(fs.existsSync(source)&&!fs.existsSync(destination))fs.renameSync(source,destination);}fs.writeFileSync('tsconfig.json',tsconfigSource);}
