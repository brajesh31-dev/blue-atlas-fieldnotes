// Compare local copies of three official plaintext files; never fetches external URLs.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const paths=process.argv.slice(2);
if(paths.length!==3){console.error('Usage: node tools/verify-upstream.mjs nina4.anom.data nina34.anom.data nina3.anom.data');process.exit(2);}
const data=JSON.parse(readFileSync(new URL('../site/data/observations.json',import.meta.url),'utf8'));
const names=['NINA4','NINA34','NINA3'];
for(const [index,path] of paths.entries()){
 const raw=readFileSync(path,'utf8');
 assert.match(raw,/ERSST V6/i);assert.match(raw,/Anomaly from 1981-2010/i);assert.match(raw,/units=degC/i);
 assert.ok(raw.split(/\r?\n/).some(l=>l.trim()===names[index]),'Wrong region file');
 const entries=raw.split(/\r?\n/).map(l=>l.trim().split(/\s+/)).filter(p=>/^202[0-5]$/.test(p[0]));
 assert.deepEqual(entries.map(p=>Number(p[0])),[2020,2021,2022,2023,2024,2025]);
 const matrix=entries.map(p=>{assert.equal(p.length,13);return p.slice(1).map(n=>{const v=Number(n);assert.ok(Number.isFinite(v)&&Math.abs(v)<10);return v===0?0:v;});});
 assert.deepEqual(data.series[index].values.map(a=>a.map(v=>v===0?0:v)),matrix);
 console.log('Exact numeric match:',data.series[index].id,matrix.flat().length,'observations');
}
