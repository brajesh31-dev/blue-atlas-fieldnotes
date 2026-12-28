import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validate,matching,visibleRows,windowBounds,summary,monthKey,makeCSV} from '../site/model.js';
const data=JSON.parse(readFileSync(new URL('../site/data/observations.json',import.meta.url)));
const series=validate(data);
test('archive shape and exact source anchor values',()=>{
 assert.equal(series.length,3);assert.equal(series.flatMap(s=>s.flat).length,216);
 assert.equal(series[0].flat[0],1.08);assert.equal(series[1].flat[46],2.09);assert.equal(series[2].flat[46],2.33);assert.equal(series[2].flat[71],-.74);
});
test('search is accent-insensitive and contextual',()=>{
 assert.equal(matching(series,'NINO 3').length,2);assert.equal(matching(series,'western')[0].id,'nino4');assert.equal(matching(series,'unmatched').length,0);
});
test('range rejects reversed window and includes year ends',()=>{
 assert.deepEqual(windowBounds(2023,2023),[36,47]);assert.throws(()=>windowBounds(2025,2020));assert.equal(monthKey(71),'2025-12');
});
test('ledger exact count, polarity and deterministic order',()=>{
 const all=visibleRows(series,2020,2025);assert.equal(all.length,216);
 assert.equal(visibleRows(series,2023,2023).length,36);
 assert.equal(visibleRows(series,2023,2023,'positive','high')[0].value,2.33);
 assert.equal(visibleRows(series,2023,2023,'negative','low')[0].value,-.65);
 assert.equal(visibleRows(series,2025,2025,'all','recent')[0].month,'2025-12');
 assert.equal(visibleRows(series,2023,2023,'zero').length,1);
});
test('summary reads actual array and window min max',()=>assert.deepEqual(summary(series[1],36,47,46),{current:2.09,min:-.65,max:2.09}));
test('CSV uses validated fixed IDs, dates, values, units and source; no disk download',async()=>{
 const rows=visibleRows(series,2023,2023,'positive','high');const blob=new Blob([makeCSV(rows)],{type:'text/csv'});
 const csv=await blob.text();assert.match(csv,/^month,region,anomaly_degC,reference_period,product,provider\r\n2023-11,nino3,2.33,1981-2010,ERSST V6,NOAA PSL/);
 assert.equal(csv.trim().split('\r\n').length,rows.length+1);
 assert.throws(()=>makeCSV([{month:'=SUM(1)',id:'nino4',value:0}]));
});
test('malformed archive / missing sentinel rejected',()=>{
 const broken=structuredClone(data);broken.series[0].values[0][0]=-99.99;assert.throws(()=>validate(broken));
 assert.throws(()=>validate({}));const dup=structuredClone(data);dup.series[1].id='nino4';assert.throws(()=>validate(dup));
});
