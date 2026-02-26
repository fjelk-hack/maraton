const DK=['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];
const DS=['Mån','Tis','Ons','Tors','Fre','Lör','Sön'];
const DL=['Måndag','Tisdag','Onsdag','Torsdag','Fredag','Lördag','Söndag'];
const PC={'1':'p1','2':'p2','3':'p3','4':'p4','5':'p5','6':'p6'};
const PE={'1':'🏃','2':'⚡','3':'🎯','4':'🔄','5':'⚡','6':'🎯'};
const PN={'1':'Grundperiod / Tröskelbas','2':'Maratonspecifik Stockholm','3':'Formtoppning Stockholm','4':'Återhämtning & Rebuild','5':'Frankfurtblock','6':'Formtoppning Frankfurt'};

let DATA=null,wi=0,di=0,sc='w';

function today(){return new Date().toISOString().split('T')[0]}
function cwi(){const t=today();const i=DATA.weeks.findIndex(w=>w.start_date<=t&&w.end_date>=t);return i>=0?i:0}
function cdi(){const d=new Date().getDay();return d===0?6:d-1}
function fdate(iso){const d=new Date(iso+'T00:00:00');const m=['jan','feb','mar','apr','maj','jun','jul','aug','sep','okt','nov','dec'];return d.getDate()+' '+m[d.getMonth()]}

async function init(){
  const res=await fetch('plan_data.json');
  DATA=await res.json();
  try{const s=JSON.parse(localStorage.getItem('mp26'));if(s){wi=Math.min(s.wi||0,DATA.weeks.length-1);di=Math.min(s.di||0,6);sc=s.sc||'w';}}
  catch(e){wi=cwi();di=cdi();}
  document.getElementById('loading').style.display='none';
  render();
}

function save(){try{localStorage.setItem('mp26',JSON.stringify({wi,di,sc}));}catch(e){}}

function render(){
  document.getElementById('screen-week').style.display=sc==='w'?'block':'none';
  document.getElementById('screen-overview').style.display=sc==='o'?'block':'none';
  document.getElementById('screen-stats').style.display=sc==='s'?'block':'none';
  document.querySelectorAll('.nb').forEach(b=>b.classList.toggle('act',b.dataset.s===sc));
  const w=DATA.weeks[wi];
  if(sc==='w')renderWeek(w);
  else if(sc==='o')renderOv();
  else renderSt();
}

function renderWeek(w){
  const ph=w.phase;
  const pb=document.getElementById('pb');
  pb.className='pbanner '+(PC[ph]||'pR');
  document.getElementById('pbl').textContent=(PE[ph]||'')+' '+(PN[ph]||'Återhämtning');
  document.getElementById('pbb').textContent=w.badge||'';
  document.getElementById('wnum').textContent='Vecka '+w.week;
  document.getElementById('wdt').textContent=fdate(w.start_date)+' – '+fdate(w.end_date);
  document.getElementById('wkm').textContent=w.total_km>0?'~'+w.total_km+' km/vecka':'Tävlingsvecka 🏅';
  document.getElementById('bprev').disabled=wi===0;
  document.getElementById('bnext').disabled=wi===DATA.weeks.length-1;
  const isCW=wi===cwi();
  const tabs=document.getElementById('dtabs');
  tabs.innerHTML='';
  DK.forEach((k,i)=>{
    const day=w.days[k];
    const t=document.createElement('button');
    t.className='dtab'+(i===di?' act':'');
    const isToday=isCW&&i===cdi();
    const ns=document.createElement('span');ns.className='tname';ns.textContent=DS[i];
    if(isToday){const dot=document.createElement('span');dot.className='tdot';ns.appendChild(dot);}
    const ks=document.createElement('span');ks.className='tkm'+(day?'':' r');
    ks.textContent=day?.km?day.km+'km':'–';
    t.append(ns,ks);t.onclick=()=>{di=i;save();renderWeek(w);};
    tabs.appendChild(t);
  });
  renderCard(w.days[DK[di]],di);
}

function renderCard(day,dayIdx){
  const el=document.getElementById('pc');
  if(!day){
    el.innerHTML=`<div class="rest"><div class="ri">😴</div><div style="font-size:.98rem;font-weight:700">${DL[dayIdx]} – Vila</div><p style="font-size:.8rem;margin-top:10px;color:#64748b;line-height:1.6">Återhämtning är träning.<br>Kroppen bygger form när du vilar.</p></div>`;
    return;
  }
  const mainTitle=day.title.split('\n')[0];
  const sub=day.description||'';
  let stats='<div class="stats">';
  if(day.km) stats+=`<div class="st"><div class="sv g">${day.km}</div><div class="sl">km</div></div>`;
  if(day.kcal) stats+=`<div class="st"><div class="sv">${day.kcal}</div><div class="sl">kcal/dag äta</div></div>`;
  if(day.weight) stats+=`<div class="st"><div class="sv w">${day.weight.toFixed(1)}</div><div class="sl">kg idag</div></div>`;
  stats+='</div>';
  let secs='';
  if(day.how) secs+=`<div class="sec"><div class="slbl how">Hur du genomför passet</div><div class="htx">${day.how}</div></div>`;
  if(day.why) secs+=`<div class="sec"><div class="slbl wy">Varför du blir bättre</div><div class="wtx">${day.why}</div></div>`;
  if(day.gel) secs+=`<div class="sec"><div class="slbl gl">Gelprotokoll</div><div class="gtx">🟡 ${day.gel}</div></div>`;
  el.innerHTML=`<div class="ph"><div class="pt">${mainTitle}</div>${sub?`<div class="ps">${sub}</div>`:''}</div>${stats}${secs}`;
}

function renderOv(){
  const cw=cwi();let h='',lph=null;
  DATA.weeks.forEach((w,i)=>{
    if(w.phase!==lph){h+=`<div class="otit">${PE[w.phase]||''} ${PN[w.phase]||'Återhämtning'}</div>`;lph=w.phase;}
    const isc=i===cw,isr=w.badge==='TAV',isdl=w.badge==='DL';
    const cls='wr'+(isc?' cw':isr?' rw':'');
    const bc='wrbg'+(isdl?' dl':isr?' tv':'');
    const km=w.total_km>0?'~'+w.total_km+' km':'🏅';
    h+=`<div class="${cls}" data-i="${i}"><div class="wrn">v${w.week}</div><div class="wri"><div class="wrd">${fdate(w.start_date)} – ${fdate(w.end_date)}${isc?'<span class="now">nu</span>':''}</div><div class="wrp">${PN[w.phase]||''}</div></div><div class="wrkm">${km}</div><div class="wrkg">${w.start_weight}kg</div><div class="${bc}">${w.badge}</div></div>`;
  });
  const el=document.getElementById('screen-overview');
  el.innerHTML=h;
  el.querySelectorAll('.wr').forEach(r=>r.addEventListener('click',()=>{wi=parseInt(r.dataset.i);sc='w';save();render();}));
  const cur=el.querySelector('.cw');if(cur)setTimeout(()=>cur.scrollIntoView({block:'center',behavior:'smooth'}),50);
}

function renderSt(){
  const cw=cwi(),tw=DATA.weeks.length;
  const pct=Math.round(cw/tw*100);
  const allkm=DATA.weeks.reduce((a,w)=>a+w.total_km,0);
  const donekm=DATA.weeks.slice(0,cw).reduce((a,w)=>a+w.total_km,0);
  const ds=iso=>Math.round((new Date(iso+'T00:00:00')-new Date())/(1000*60*60*24));
  const sthlm=DATA.weeks.find(w=>w.days?.saturday?.title?.includes('STOCKHOLM'));
  const ffurt=DATA.weeks.find(w=>w.days?.sunday?.title?.includes('FRANKFURT'));
  const dts=sthlm?ds(sthlm.start_date):null;
  const dtf=ffurt?ds(ffurt.start_date):null;
  const curW=DATA.weeks[cw];
  document.getElementById('screen-stats').innerHTML=`
  <div class="sg">
    <div class="sc"><div class="bg">${cw}</div><div class="lb">Veckor klara av ${tw}</div><div class="pb"><div class="pf" style="width:${pct}%"></div></div><div class="lb" style="margin-top:4px">${pct}% av planen</div></div>
    <div class="sc"><div class="bg" style="font-size:1.15rem">${Math.round(donekm).toLocaleString('sv')} km</div><div class="lb">Km klara av ~${allkm.toLocaleString('sv')}</div><div class="pb"><div class="pf" style="width:${allkm?Math.round(donekm/allkm*100):0}%;background:var(--gn)"></div></div></div>
    <div class="sc"><div class="bg" style="color:var(--or)">${dts!==null&&dts<0?'✅':dts!==null?dts+' dgr':'–'}</div><div class="lb">Till Stockholm<br>30 maj 2026</div></div>
    <div class="sc"><div class="bg" style="color:var(--gn)">${dtf!==null&&dtf<0?'✅':dtf!==null?dtf+' dgr':'–'}</div><div class="lb">Till Frankfurt<br>25 okt 2026</div></div>
  </div>
  <div class="sc" style="margin-bottom:8px">
    <div style="font-size:.82rem;font-weight:700;margin-bottom:8px">Viktnedgång 📉</div>
    <div style="display:flex;gap:14px;font-size:.75rem;color:var(--mt)">
      <div>Nu<br><span style="color:var(--tx);font-size:1.05rem;font-weight:800">${curW?curW.start_weight+'kg':'–'}</span></div>
      <div>Stockholm<br><span style="color:var(--or);font-size:1.05rem;font-weight:800">78 kg</span></div>
      <div>Frankfurt<br><span style="color:var(--gn);font-size:1.05rem;font-weight:800">75 kg</span></div>
      <div>Start<br><span style="color:var(--mt)">85 kg</span></div>
    </div>
    <div class="pb" style="margin-top:10px"><div class="pf" style="width:${curW?Math.round(((85-curW.start_weight)/10)*100):0}%;background:linear-gradient(90deg,var(--or),var(--gn))"></div></div>
  </div>
  <div class="sc" style="margin-bottom:8px">
    <div style="font-size:.82rem;font-weight:700;margin-bottom:7px">Kaloribudget</div>
    <div style="font-size:.75rem;color:var(--mt);line-height:1.8">Bas TDEE: 2 400 kcal/dag<br>v8–v22: underskott 500 kcal/dag (−0,5 kg/vecka)<br>v23–v43: underskott 157 kcal/dag (−0,14 kg/vecka)<br><span style="color:var(--tx)">Kcal i appen = vad du ska äta den dagen</span></div>
  </div>
  <div class="sc">
    <div style="font-size:.82rem;font-weight:700;margin-bottom:7px">Mål &amp; fysiologi</div>
    <div style="font-size:.75rem;color:var(--mt);line-height:1.8">🏅 Stockholm sub 3:15 · 4:37/km (start 4:44)<br>🏅 Frankfurt sub 3:00 · 4:16-4:20/km<br>VO2max 67.7 · AT 3:55/km · LT 4:42/km<br>🟡 Gel: Tis km 10 · Tors km 10+20+25 · Sön km 9</div>
  </div>`;
}

document.addEventListener('DOMContentLoaded',()=>{
  document.getElementById('bprev').onclick=()=>{if(wi>0){wi--;di=0;save();render();}};
  document.getElementById('bnext').onclick=()=>{if(wi<DATA.weeks.length-1){wi++;di=0;save();render();}};
  document.getElementById('btod').onclick=()=>{wi=cwi();di=cdi();sc='w';save();render();};
  document.querySelectorAll('.nb').forEach(b=>b.addEventListener('click',()=>{sc=b.dataset.s;save();render();}));
  let tx=0;
  document.getElementById('mc').addEventListener('touchstart',e=>{tx=e.touches[0].clientX;},{passive:true});
  document.getElementById('mc').addEventListener('touchend',e=>{
    const dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)<55)return;
    if(dx<0&&di<6){di++;save();renderWeek(DATA.weeks[wi]);}
    if(dx>0&&di>0){di--;save();renderWeek(DATA.weeks[wi]);}
  },{passive:true});
  document.addEventListener('keydown',e=>{
    if(sc!=='w')return;
    if(e.key==='ArrowLeft'&&di>0){di--;save();renderWeek(DATA.weeks[wi]);}
    if(e.key==='ArrowRight'&&di<6){di++;save();renderWeek(DATA.weeks[wi]);}
    if(e.key==='ArrowUp'&&wi>0){wi--;di=0;save();render();}
    if(e.key==='ArrowDown'&&wi<DATA.weeks.length-1){wi++;di=0;save();render();}
  });
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
  init().catch(err=>{document.getElementById('loading').innerHTML=`<p style="color:#ef4444;padding:20px">Kunde inte ladda: ${err.message}</p>`;});
});
