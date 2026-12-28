export const YEARS = Object.freeze([2020,2021,2022,2023,2024,2025]);
export const REGION_IDS = Object.freeze(['nino4','nino34','nino3']);
export const PALETTE = Object.freeze({nino4:'#136d69',nino34:'#98632b',nino3:'#6f507e'});
export const monthKey = index => `${YEARS[Math.floor(index/12)]}-${String(index%12+1).padStart(2,'0')}`;
export function validate(data){
  if(data?.product!=='ERSST V6'||data.baseline!=='1981–2010'||data.unit!=='°C'||!Array.isArray(data.series)||data.series.length!==3) throw new Error('Unexpected archive metadata');
  for(const id of REGION_IDS){
    const s=data.series.find(s=>s.id===id);
    if(!s||!['label','region','bounds','source'].every(k=>typeof s[k]==='string')||s.source!==`https://psl.noaa.gov/data/correlation/${{nino4:'nina4',nino34:'nina34',nino3:'nina3'}[id]}.anom.data`||!Array.isArray(s.values)||s.values.length!==6||s.values.some(y=>!Array.isArray(y)||y.length!==12||y.some(v=>!Number.isFinite(v)||Math.abs(v)>10))) throw new Error('Unexpected archive observations');
  }
  return data.series.map(s=>({...s,flat:s.values.flat()}));
}
export function matching(series,query){
  const q=query.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  return series.filter(s=>`${s.label} ${s.region} ${s.bounds} ${s.id}`.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(q));
}
export function windowBounds(from,to){if(!YEARS.includes(from)||!YEARS.includes(to)||from>to)throw new Error('Invalid year range');return [(from-2020)*12,(to-2020)*12+11];}
export function visibleRows(series,from,to,sign='all',sort='date'){
  const [start,end]=windowBounds(from,to); const rows=[];
  for(let i=start;i<=end;i++)for(const s of series){const value=s.flat[i];if(sign==='all'||sign==='positive'&&value>0||sign==='negative'&&value<0||sign==='zero'&&value===0)rows.push({month:monthKey(i),id:s.id,label:s.label,value});}
  const tie=(a,b)=>a.month.localeCompare(b.month)||REGION_IDS.indexOf(a.id)-REGION_IDS.indexOf(b.id);
  return rows.sort((a,b)=>sort==='recent'?b.month.localeCompare(a.month)||tie(a,b):sort==='high'?b.value-a.value||tie(a,b):sort==='low'?a.value-b.value||tie(a,b):tie(a,b));
}
export function summary(series,start,end,at){const values=series.flat.slice(start,end+1);return {current:series.flat[at],min:Math.min(...values),max:Math.max(...values)};}
export const signed=v=>(v>0?'+':'')+v.toFixed(2);
export function makeCSV(rows){
  return ['month,region,anomaly_degC,reference_period,product,provider',...rows.map(r=>{if(!REGION_IDS.includes(r.id)||!/^202[0-5]-(0[1-9]|1[0-2])$/.test(r.month)||!Number.isFinite(r.value))throw new Error('Unexpected export row');return [r.month,r.id,r.value.toFixed(2),'1981-2010','ERSST V6','NOAA PSL'].join(',');})].join('\r\n')+'\r\n';
}
