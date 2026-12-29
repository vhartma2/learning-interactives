'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Fill, pale fill, text on pale fill, text on saturated fill. Colors do not imply theme families.
const palette={blending:['#0072B2','#E4F1FA','#005584','#FFFFFF'],pleasure:['#F28E2B','#FFF0DF','#803F00','#172B3A'],nature:['#16834A','#E5F3E9','#126236','#FFFFFF'],number:['#7B2CBF','#F1E6FA','#65209F','#FFFFFF'],acoustics:['#42C7C7','#DFF7F6','#006566','#172B3A'],perception:['#EDC948','#FFF7D6','#705600','#172B3A'],rules:['#65758B','#E9EDF2','#40516A','#FFFFFF'],expression:['#E176B2','#FBE7F2','#8F245E','#172B3A'],morality:['#8C1D32','#F5E5E9','#8C1D32','#FFFFFF'],change:['#A6AD38','#F2F4DB','#535900','#172B3A']};
const themeStyle=id=>`--theme:${palette[id][0]};--theme-soft:${palette[id][1]};--theme-ink:${palette[id][2]};--theme-on:${palette[id][3]}`;
let data;const state={themes:new Set(),search:'',period:'all',author:'',match:'any',century:null};
const ordinal=n=>n+(n%100>=11&&n%100<=13?'th':({1:'st',2:'nd',3:'rd'}[n%10]||'th'));
const centuryOf=r=>Math.floor((r.sortYear-1)/100)+1;
function inPeriod(r){return visibleCenturies().includes(centuryOf(r));}
function baseRecords(){const q=state.search.trim().toLocaleLowerCase();return data.records.filter(r=>inPeriod(r)&&(!state.author||r.author===state.author)&&(!q||[r.author,r.quote,r.work,r.citation,r.date].some(x=>String(x).toLocaleLowerCase().includes(q))));}
function filtered(){return baseRecords().filter(r=>(state.century===null||centuryOf(r)===state.century)&&(!state.themes.size||[...state.themes][state.match==='all'?'every':'some'](t=>r.themes.includes(t))));}
function toggleTheme(id){state.themes.has(id)?state.themes.delete(id):state.themes.add(id);state.century=null;render();}
function goToReading(){$('#reading-title').focus({preventScroll:true});$('#reading-area').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});}
function reset(){state.themes.clear();state.search='';state.period='all';state.author='';state.match='any';state.century=null;$('#search').value='';$('#period').value='all';$('#author').value='';document.querySelector('input[name=match][value=any]').checked=true;render();}
function visibleCenturies(){const range={all:[1,20],early:[1,10],medieval:[11,15],earlymodern:[16,17],eighteenth:[18,18],modern:[19,20]}[state.period];return Array.from({length:range[1]-range[0]+1},(_,i)=>i+range[0]);}
function renderMatrix(){
 const base=baseRecords(),centuries=visibleCenturies();
 $('#theme-matrix').style.setProperty('--centuries',centuries.length);
 $('#theme-matrix').innerHTML=`<caption class="sr-only">Provisional themes in selected excerpts, grouped by century. Select a theme, century, or numbered cell to read definitions below.</caption><thead><tr><th scope="col" class="matrix-corner">THEME <span>CENTURY →</span></th>${centuries.map(c=>`<th scope="col"><button class="century-button" data-century="${c}" aria-pressed="${state.century===c}" aria-label="Read definitions from the ${ordinal(c)} century">${ordinal(c)}</button></th>`).join('')}</tr></thead><tbody>${data.themes.map(t=>`<tr style="${themeStyle(t.id)}" class="${state.themes.has(t.id)?'selected-row':''}"><th scope="row"><button class="matrix-theme" data-matrix-theme="${t.id}" aria-pressed="${state.themes.has(t.id)}" title="${esc(t.description)}"><span class="theme-swatch" aria-hidden="true"></span>${esc(t.name)}</button></th>${centuries.map(c=>{
 const count=base.filter(r=>centuryOf(r)===c&&r.themes.includes(t.id)).length;
 const active=state.century===c&&state.themes.size===1&&state.themes.has(t.id);
 return `<td class="${state.century===c?'selected-column ':''}${active?'selected-cell':''}">${count?`<button class="matrix-count" data-cell-theme="${t.id}" data-cell-century="${c}" aria-pressed="${active}" aria-label="${esc(t.name)}, ${ordinal(c)} century: ${count} ${count===1?'definition':'definitions'}. Read below.">${count}</button>`:'<span class="matrix-empty" aria-label="No tagged excerpts">—</span>'}</td>`;
 }).join('')}</tr>`).join('')}</tbody>`;
 document.querySelectorAll('[data-cell-theme]').forEach(b=>b.addEventListener('click',()=>{state.themes=new Set([b.dataset.cellTheme]);state.century=Number(b.dataset.cellCentury);state.match='any';document.querySelector('input[name=match][value=any]').checked=true;render();goToReading();}));
 document.querySelectorAll('[data-matrix-theme]').forEach(b=>b.addEventListener('click',()=>{toggleTheme(b.dataset.matrixTheme);goToReading();}));
 document.querySelectorAll('[data-century]').forEach(b=>b.addEventListener('click',()=>{state.century=Number(b.dataset.century);render();goToReading();}));
}
function render(){
 const names=Object.fromEntries(data.themes.map(t=>[t.id,t.name]));renderMatrix();
 document.querySelectorAll('[data-filter]').forEach(b=>{b.setAttribute('aria-pressed',state.themes.has(b.dataset.filter));const count=baseRecords().filter(r=>r.themes.includes(b.dataset.filter)).length;b.querySelector('.theme-count').textContent=count;b.querySelector('.theme-count').setAttribute('aria-label',`${count} excerpts in the selected period and search`);});
 $('#selected-themes').innerHTML=data.themes.filter(t=>state.themes.has(t.id)).map(t=>`<p><strong>${esc(t.name)}.</strong> ${esc(t.description)}</p>`).join('');
 $('#century-selection').innerHTML=state.century!==null?`<span>Showing the <strong>${ordinal(state.century)} century</strong></span><button class="text-button" id="clear-century">Show all centuries in this period</button>`:'';
 $('#clear-century')?.addEventListener('click',()=>{state.century=null;render();});
 const records=filtered();$('#result-count').textContent=`${records.length} of ${data.records.length} definitions${state.themes.size||state.search||state.author||state.period!=='all'||state.century!==null?' match your selection':''}`;
 $('#definitions').innerHTML=records.length?records.map(r=>`<article class="definition" id="${esc(r.id)}" aria-labelledby="heading-${esc(r.id)}"><div class="date">${esc(r.date)}<small>${esc(r.id)}</small></div><div class="entry"><h3 id="heading-${esc(r.id)}">${esc(r.author)}</h3>${r.work?`<p class="work">${esc(r.work)}</p>`:'<p class="work">Work title not entered in the supplied record</p>'}<blockquote>${esc(r.quote)}</blockquote><div class="tag-list" aria-label="Proposed themes">${r.themes.map(t=>`<button class="tag" data-tag="${esc(t)}" aria-pressed="${state.themes.has(t)}" title="Filter by ${esc(names[t])}">${esc(names[t])}</button>`).join('')}</div><div class="entry-details"><details><summary>Themes &amp; interpretation</summary><div class="detail-body"><p class="proposed">Proposed assignments · faculty review pending</p><ul>${r.evidence.map(e=>`<li><strong>${esc(names[e.theme])}:</strong> “${esc(e.phrase)}”</li>`).join('')}</ul>${r.notes?`<p>${esc(r.notes)}</p>`:''}</div></details><details><summary>Source &amp; citation</summary><div class="detail-body"><p>${esc(r.citation||'Citation not entered in the supplied record.')}</p><p>Historical date: ${esc(r.date)}. Publication or translation dates in the citation may differ.</p></div></details></div></div></article>`).join(''):`<div class="empty"><h3>No matching definitions</h3><p>Try fewer themes, “Match any,” or a broader search.</p><button class="text-button" id="empty-reset">Reset all filters</button></div>`;
 document.querySelectorAll('[data-tag]').forEach(b=>b.addEventListener('click',()=>toggleTheme(b.dataset.tag)));
 document.querySelectorAll('[data-tag]').forEach(b=>b.setAttribute('style',themeStyle(b.dataset.tag)));
 $('#empty-reset')?.addEventListener('click',reset);
}
async function init(){try{
 const response=await fetch('data.json');if(!response.ok)throw Error('Collection unavailable');data=await response.json();
 $('#author').innerHTML='<option value="">All authors</option>'+[...new Set(data.records.map(r=>r.author))].sort((a,b)=>a.localeCompare(b,'en',{sensitivity:'base'})).map(name=>`<option value="${esc(name)}">${esc(name)}</option>`).join('');
 $('#author').addEventListener('change',e=>{state.author=e.target.value;state.century=null;render();});
 $('#theme-filters').innerHTML=data.themes.map(t=>`<button class="theme-button" data-filter="${esc(t.id)}" aria-pressed="false" title="${esc(t.description)}"><span class="indicator" aria-hidden="true"></span><span class="theme-name">${esc(t.name)}</span><span class="theme-count" aria-label="${data.records.filter(r=>r.themes.includes(t.id)).length} excerpts in this collection">${data.records.filter(r=>r.themes.includes(t.id)).length}</span></button>`).join('');
 document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>toggleTheme(b.dataset.filter)));
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('style',themeStyle(b.dataset.filter)));
 $('#full-guide').innerHTML=data.themes.map(t=>`<h3>${esc(t.name)}</h3><p>${esc(t.description)} ${esc(t.guidance)}</p>`).join('');
 $('#search').addEventListener('input',e=>{state.search=e.target.value;render();});$('#period').addEventListener('change',e=>{state.period=e.target.value;state.century=null;render();});
 document.querySelectorAll('input[name=match]').forEach(i=>i.addEventListener('change',e=>{state.match=e.target.value;render();}));$('#reset').addEventListener('click',reset);$('#overview-reset').addEventListener('click',reset);render();
 const linkedId=location.hash.slice(1);if(data.records.some(r=>r.id===linkedId))requestAnimationFrame(()=>document.getElementById(linkedId)?.scrollIntoView({block:'start'}));
}catch(e){$('#definitions').innerHTML='<p>The collection could not load. Please refresh the page or use the accompanying spreadsheet.</p>';console.error(e);}}
init();
