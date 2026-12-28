import {YEARS,PALETTE,validate,matching,windowBounds,visibleRows,summary,signed,monthKey,makeCSV} from './model.js';
const $=id=>document.getElementById(id);
const ns='http://www.w3.org/2000/svg';
let series=[],selected=new Set(),ready=false;
const defaults=()=>{ $('query').value='';$('from').value='2020';$('to').value='2025';Object.assign($('cursor'),{min:'0',max:'71',value:'47'});$('sign').value='all';$('sort').value='date';selected=new Set(series.map(s=>s.id));document.querySelectorAll('#regions input').forEach(c=>c.checked=true);};
function el(tag,text,cls){const node=document.createElement(tag);if(text!==undefined)node.textContent=text;if(cls)node.className=cls;return node;}
function svg(tag,attrs,text){const node=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))node.setAttribute(k,String(v));if(text!==undefined)node.textContent=text;return node;}
function append(parent,...nodes){parent.append(...nodes);}
function drawChart(shown,start,end,cursor){
  const root=$('chart');root.replaceChildren();const w=800,h=300,l=52,r=19,t=16,b=35,x=i=>l+(i-start)/Math.max(1,end-start)*(w-l-r);
  const all=shown.flatMap(s=>s.flat.slice(start,end+1));const low=Math.min(-1,Math.floor(Math.min(...all))),high=Math.max(1,Math.ceil(Math.max(...all))),y=v=>t+(high-v)/(high-low)*(h-t-b);
  for(let v=low;v<=high;v++){append(root,svg('line',{x1:l,x2:w-r,y1:y(v),y2:y(v),stroke:v===0?'#7b9795':'#d6ddd9','stroke-width':v===0?1.7:1}),svg('text',{x:l-9,y:y(v)+4,'text-anchor':'end'},String(v)));}
  const step=end-start+1>24?12:end-start+1>12?6:3;
  for(let i=start;i<=end;i+=step){append(root,svg('text',{x:x(i),y:h-10,'text-anchor':i===start?'start':'middle'},monthKey(i)));}
  append(root,svg('line',{x1:x(cursor),x2:x(cursor),y1:t,y2:h-b,stroke:'#102b3b','stroke-dasharray':'4 4'}));
  const dashes={nino4:'none',nino34:'8 4',nino3:'2 4'};
  for(const s of shown){const points=s.flat.slice(start,end+1).map((v,k)=>`${x(start+k)},${y(v)}`).join(' ');append(root,svg('polyline',{points,stroke:PALETTE[s.id],fill:'none','stroke-width':3,'stroke-linejoin':'round','stroke-dasharray':dashes[s.id]}),svg('circle',{cx:x(cursor),cy:y(s.flat[cursor]),r:5,fill:PALETTE[s.id],stroke:'white','stroke-width':2}));}
  root.setAttribute('aria-label',`Monthly anomaly chart, ${monthKey(start)} to ${monthKey(end)}, ${shown.map(s=>s.label).join(', ')}. Exact values are available in the ledger.`);
  $('legend').replaceChildren(...shown.map(s=>{const item=el('span',undefined,'legend-item'),symbol=el('span',s.id==='nino4'?'━':s.id==='nino34'?'┄':'⋯','legend-symbol');symbol.setAttribute('aria-hidden','true');append(item,symbol,el('span',s.label));return item;}));
}
function render(){
  if(!ready)return;
  const matches=matching(series,$('query').value),shown=matches.filter(s=>selected.has(s.id));
  document.querySelectorAll('.region').forEach(r=>r.hidden=!matches.some(s=>s.id===r.dataset.region));
  $('status').textContent=`${matches.length} matching regions · ${shown.length} selected for display`;
  $('empty').hidden=shown.length>0;$('record').hidden=shown.length===0;if(!shown.length)return;
  const from=Number($('from').value),to=Number($('to').value),[start,end]=windowBounds(from,to);
  const at=Math.min(end,Math.max(start,Number($('cursor').value)));
  Object.assign($('cursor'),{min:String(start),max:String(end),value:String(at)});
  $('cursor-date').textContent=monthKey(at);$('cursor').setAttribute('aria-valuetext',monthKey(at));$('prev').disabled=at<=start;$('next').disabled=at>=end;
  drawChart(shown,start,end,at);
  $('metrics').replaceChildren(...shown.map(s=>{const m=summary(s,start,end,at),card=el('article',undefined,'metric');append(card,el('small',`${s.label} · ${monthKey(at)}`),el('strong',`${signed(m.current)} °C`),el('p',`Window min ${signed(m.min)} · max ${signed(m.max)} °C`));return card;}));
  const rows=visibleRows(shown,from,to,$('sign').value,$('sort').value);
  $('table-count').textContent=`${rows.length} visible readings · ${monthKey(start)} through ${monthKey(end)}`;
  $('export').disabled=rows.length===0;
  const tableRows=rows.map(r=>{const tr=el('tr');append(tr,el('td',r.month),el('td',r.label),el('td',signed(r.value)),el('td',r.value>0?'Above':r.value<0?'Below':'At reference'));return tr;});
  if(!tableRows.length){const row=el('tr'),td=el('td','No readings match this filter.');td.colSpan=4;row.append(td);tableRows.push(row);}
  $('rows').replaceChildren(...tableRows);
}
for(const id of ['from','to'])for(const year of YEARS){const o=el('option',String(year));o.value=String(year);$(id).append(o);}
$('query').addEventListener('input',render);
$('from').addEventListener('change',()=>{if(Number($('from').value)>Number($('to').value))$('to').value=$('from').value;render();});
$('to').addEventListener('change',()=>{if(Number($('to').value)<Number($('from').value))$('from').value=$('to').value;render();});
for(const id of ['sign','sort','cursor'])$(id).addEventListener(id==='cursor'?'input':'change',render);
for(const [id,delta] of [['prev',-1],['next',1]])$(id).addEventListener('click',()=>{$('cursor').value=String(Number($('cursor').value)+delta);render();});
for(const id of ['reset','clear'])$(id).addEventListener('click',()=>{defaults();render();if(id==='clear')$('query').focus();});
$('export').addEventListener('click',()=>{
  const shown=matching(series,$('query').value).filter(s=>selected.has(s.id)),rows=visibleRows(shown,Number($('from').value),Number($('to').value),$('sign').value,$('sort').value);
  if(!rows.length)return;
  const blob=new Blob([makeCSV(rows)],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob);const link=el('a');link.href=url;link.download='blue-atlas-noaa-archive.csv';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
});
async function load(){
  ready=false;$('load-error').hidden=true;$('loading').hidden=false;$('workspace').hidden=true;
  try{
    const response=await fetch('data/observations.json');if(!response.ok)throw new Error('Archive unavailable');
    series=validate(await response.json());
    $('regions').replaceChildren(...series.map(s=>{const label=el('label',undefined,'region');label.dataset.region=s.id;const input=el('input');input.type='checkbox';input.checked=true;input.value=s.id;input.addEventListener('change',()=>{if(input.checked)selected.add(s.id);else selected.delete(s.id);render();});const info=el('span');append(info,el('b',s.label),el('small',s.region+' · '+s.bounds));append(label,input,info);return label;}));
    defaults();ready=true;$('workspace').hidden=false;render();
  }catch{$('load-error').hidden=false;}finally{$('loading').hidden=true;}
}
$('retry').addEventListener('click',load);load();
