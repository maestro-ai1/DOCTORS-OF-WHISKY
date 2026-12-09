import fs from 'fs';
const posts=JSON.parse(fs.readFileSync('scripts/seo-tools/blog-gap-posts.json')).map(x=>x[0]);
const base=process.argv[2]||'http://localhost:3100';const seen=new Map(),bad=[],ext=new Set();let words=[];
for(const s of posts){const h=await (await fetch(`${base}/blog/${s}/`)).text();const a=(h.match(/<article[\s\S]*?<\/article>/)||[''])[0];
const t=a.replace(/<script[\s\S]*?<\/script>/g,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');words.push([s,t.split(' ').length]);
if(/\]\(\/|\$\{|undefined|NaN/.test(t))bad.push([s,'raw text',(t.match(/.{40}(\]\(\/|\$\{|undefined|NaN).{40}/)||[])[0]]);
for(const m of a.matchAll(/href="([^"#]+)/g)){const u=m[1];if(/^https?:/.test(u)){ext.add(u);continue}if(!u.startsWith('/'))continue;if(!seen.has(u))seen.set(u,(await fetch(base+u,{redirect:'manual'})).status);if(seen.get(u)!==200)bad.push([s,u,seen.get(u)])}}
console.log('posts',posts.length,'internal links',seen.size,'bad',bad.slice(0,15));
console.log('words min/max',Math.min(...words.map(w=>w[1])),Math.max(...words.map(w=>w[1])),'| under 1400:',words.filter(w=>w[1]<1400).map(w=>w.join(' ')));
for(const u of ext){try{const r=await fetch(u,{headers:{'user-agent':'Mozilla/5.0'},signal:AbortSignal.timeout(15000)});if(r.status>=400)console.log('EXT',r.status,u)}catch(e){console.log('EXT ERR',u,e.message)}}
