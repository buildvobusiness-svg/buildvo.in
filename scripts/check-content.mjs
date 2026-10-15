import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
let failed=false;
for(const type of ['insights','case-studies']){for(const file of fs.readdirSync(`content/${type}`).filter(file=>file.endsWith('.mdx'))){const {data,content}=matter(fs.readFileSync(path.join('content',type,file),'utf8'));for(const field of ['title','description','date','author','tags','cover','readingTime'])if(!data[field]){console.error(`${file}: missing ${field}`);failed=true;}if(type==='case-studies'&&data.label!=='Concept build'){console.error(`${file}: needs explicit concept label until real evidence exists`);failed=true;}if(/lorem ipsum|\{\{REAL_/i.test(content)){console.error(`${file}: visible placeholder`);failed=true;}console.log(`${type}/${file}: ${content.trim().split(/\s+/).length} words`);}}
if(failed)process.exitCode=1;
