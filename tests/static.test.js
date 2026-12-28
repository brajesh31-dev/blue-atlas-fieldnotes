import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync,existsSync} from 'node:fs';
const html=readFileSync(new URL('../site/index.html',import.meta.url),'utf8');
test('runtime files are local, no inline scripts or event attributes',()=>{
 assert.match(html,/Content-Security-Policy/);assert.doesNotMatch(html,/<script(?![^>]*\bsrc=)[^>]*>|\son\w+\s*=/i);
 for(const m of html.matchAll(/(?:src|href)="([^"#]+)"/g))if(!m[1].startsWith('https:'))assert.ok(existsSync(new URL('../site/'+m[1],import.meta.url)),m[1]);
});
test('IDs are unique, every static label/fragment target resolves',()=>{
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);assert.equal(ids.length,new Set(ids).size);
 for(const m of html.matchAll(/(?:for="|href="#)([^"]+)"/g))assert.ok(ids.includes(m[1]),m[1]);
});
test('original runtime does not use HTML injection or remote fetching',()=>{
 const js=readFileSync(new URL('../site/app.js',import.meta.url),'utf8');assert.doesNotMatch(js,/innerHTML|outerHTML|eval\(|localStorage|sessionStorage|sendBeacon|fetch\(['"]https:/);
 assert.match(js,/fetch\('data\/observations.json'\)/);
});
