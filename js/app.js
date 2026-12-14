/* Lernfix – App-Logik: Start, Stufen, Themen, Klausur-Planer, Probeklausuren, Verwaltung, Zugang */
{
const LF = window.LF;
const CONFIG = {url:'https://claude.ai/artifact/1bLTVDGkBkxsEnkdmP5yP5', iterations:150000, repo:'dangerdan2112/Lernfix', branch:'main'};
const $ = s=>document.querySelector(s);
const esc = s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const view = $('#view');
const LV = Object.fromEntries(LF.levels.map(l=>[l.id,l]));
const SUBJ = Object.fromEntries(LF.subjects.map(s=>[s.id,s]));
const TOP = {};
for(const s of LF.subjects)for(const t of s.topics)TOP[t.id]={...t,subj:s.id,level:s.level};
const subjectsOf = l=>LF.subjects.filter(s=>s.level===l.id).concat((l.extra||[]).map(id=>SUBJ[id]).filter(Boolean));
const topicsOf = l=>subjectsOf(l).flatMap(s=>s.topics.map(t=>TOP[t.id]));
const colorOf = id=>(LV[id]||{}).color||'#2f6bff';

/* ---------- Laufzeit und Speicher ---------- */
const rt = {claude:!!(window.claude&&window.claude.use),user:null,db:null,sample:null,dict:null,uid:null,owner:false,account:null,standalone:false};
let st = {p:{},exams:{},last:[],days:[]};
const LKEY = ()=>'lernfix.v1.'+(rt.uid||rt.account?.u||'lokal');
const loadLocal = ()=>{try{const s=JSON.parse(localStorage.getItem(LKEY())||'null');if(s)st={...st,...s}}catch(e){}};
const saveLocal = ()=>{try{localStorage.setItem(LKEY(),JSON.stringify(st))}catch(e){}};
let dirtyState=false;const dirtyExams=new Set();let syncT=null,syncing=false;
function save(examId){saveLocal();dirtyState=true;if(examId)dirtyExams.add(examId);clearTimeout(syncT);syncT=setTimeout(sync,1500)}
async function sync(){if(!rt.db||!rt.uid||syncing)return;syncing=true;const col=rt.db.collection('data/users/'+rt.uid);
 try{if(dirtyState){dirtyState=false;await col.doc('state').set({p:st.p,last:st.last,days:st.days.slice(-400)})}
  for(const id of [...dirtyExams]){dirtyExams.delete(id);if(st.exams[id])await col.doc('exam_'+id).set(st.exams[id]);else await col.doc('exam_'+id).delete()}}
 catch(e){console.warn('Sync',e)}syncing=false;if(dirtyState||dirtyExams.size){clearTimeout(syncT);syncT=setTimeout(sync,3000)}}
async function loadRemote(){if(!rt.db||!rt.uid)return;try{const snap=await rt.db.collection('data/users/'+rt.uid).get();if(snap.metadata&&snap.metadata.fromCache&&!snap.docs.length)return;
 for(const d of snap.docs){const v=d.data();if(d.id==='state'){st.p={...v.p,...st.p};st.last=v.last||st.last;st.days=[...new Set([...(v.days||[]),...st.days])].sort()}
  else if(d.id.startsWith('exam_')){const id=d.id.slice(5);if(!st.exams[id])st.exams[id]=JSON.parse(JSON.stringify(v))}}saveLocal()}catch(e){console.warn('Laden',e)}}

/* ---------- Datum ---------- */
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const pd=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const today=()=>ymd(new Date());
const addD=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return ymd(d)};
const diff=(a,b)=>Math.round((pd(b)-pd(a))/864e5);
const WD=['So','Mo','Di','Mi','Do','Fr','Sa'];
const fdate=s=>{const d=pd(s);return `${WD[d.getDay()]}, ${d.getDate()}.${d.getMonth()+1}.`};
const fdateL=s=>{const d=pd(s);return d.toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long',year:'numeric'})};
function learned(){const t=today();if(!st.days.includes(t)){st.days.push(t);save()}renderStreak()}
function streak(){let n=0,d=today();if(!st.days.includes(d))d=addD(d,-1);while(st.days.includes(d)){n++;d=addD(d,-1)}return n}
function renderStreak(){const n=streak();$('#streak').textContent=n===1?'1 Tag':n+' Tage'}

/* ---------- kleine Helfer ---------- */
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,3200)}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function renderAI(el,text){el.textContent='';for(const raw of String(text).split('\n')){const line=raw.replace(/\*\*/g,'');
 if(/^#{1,4}\s/.test(line)){const h=document.createElement('h4');h.textContent=line.replace(/^#+\s/,'');el.append(h)}
 else{const p=document.createElement('div');p.textContent=line||' ';el.append(p)}}}
const spinner=t=>`<div class="load"><span class="spin"></span><span>${esc(t)}</span></div>`;
async function copy(text,btn){try{await navigator.clipboard.writeText(text);toast('Kopiert')}catch(e){toast('Kopieren ging nicht. Bitte markieren und kopieren.')}}
const prog=t=>st.p[t]||{r:0,w:0};
const mastered=t=>{const p=prog(t);return p.r>=3&&p.r>p.w};

/* ---------- Themen finden ---------- */
const norm=s=>String(s).toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[^a-z0-9 ]/g,' ');
const STOP=new Set('und oder der die das ein eine einer fuer mit von bis zum zur im in auf aus bei ich brauche klausur pruefung arbeit test thema themen alles was wie mein meine ueber the and klasse'.split(' '));
const words=s=>norm(s).split(/\s+/).filter(w=>w.length>2&&!STOP.has(w));
const IDX=Object.values(TOP).map(t=>({t,title:norm(t.t),body:norm(t.d+' '+t.k.join(' ')),subj:norm(SUBJ[t.subj].name),lvl:norm(LV[t.level].name+' '+LV[t.level].sub)}));
const ORDER=Object.fromEntries(Object.keys(TOP).map((id,i)=>[id,i]));
const LVW=new Set(LF.levels.flatMap(l=>words(l.name+' '+l.sub+' '+l.mono)).concat(['techniker','meister','abitur','abi','fhr','klasse','oberstufe','mittelstufe','grundschule','industriemeister','handwerksmeister']));
function match(text,level){const ws=words(text);if(!ws.length)return [];
 const allowed=level?new Set(topicsOf(LV[level]).map(t=>t.id)):null;
 const r=IDX.filter(x=>!allowed||allowed.has(x.t.id)).map(x=>{let s=0;for(const w of ws){const st5=w.slice(0,Math.max(4,w.length-2));
  if(LVW.has(w)){if(x.lvl.includes(st5))s+=1.5;continue}if(x.title.includes(st5))s+=4;if(x.subj.includes(st5))s+=2;if(x.body.includes(st5))s+=1;if(x.lvl.includes(st5))s+=1.5}return {t:x.t,s}})
  .filter(x=>x.s>=3).sort((a,b)=>b.s-a.s);const top=r.length?r[0].s:0;return r.filter(x=>x.s>=top*.4).slice(0,8).sort((a,b)=>ORDER[a.t.id]-ORDER[b.t.id]).map(x=>x.t)}
function guessLevel(text){const n=norm(text);if(/meister|aevo|ausbilder/.test(n))return 'meister';if(/elektrotechn|elektroniker|wechselstrom|drehstrom|asynchron|regelungstechn|sps|frequenzumrichter|leistungselektronik|ex-schutz/.test(n))return 'tet';if(/techniker|mechanik|festigkeit|statik|metallbau|stahlbau|schweiß|schweiss|eurocode|korrosion|bauphysik|vob/.test(n))return 'tech';
 if(/fhr|fachhochschulreife|wirtschaft|bwl|beschaffung|personal|buchfuehrung/.test(n))return 'fhr';if(/abi|oberstufe|leistungskurs|grundkurs|\bq[12]\b/.test(n))return 'abi';
 const m=n.match(/klasse (\d+)|(\d+)\s*klasse/);if(m){const k=+(m[1]||m[2]);return k<=4?'grund':k<=10?'sek1':'abi'}return ''}

/* ---------- Router ---------- */
function route(){const h=decodeURIComponent(location.hash.slice(1))||'start';window.scrollTo(0,0);$('#hits').hidden=true;
 if(h.startsWith('stufe-')&&LV[h.slice(6)])return vLevel(LV[h.slice(6)]);
 if(h.startsWith('thema-')&&TOP[h.slice(6)])return vTopic(TOP[h.slice(6)]);
 if(h.startsWith('klausur-')&&st.exams[h.slice(8)])return vExam(st.exams[h.slice(8)]);
 if(h==='verwaltung'&&rt.owner)return vAdmin();
 return vHome()}
window.addEventListener('hashchange',route);

/* ---------- Start ---------- */
const MIC='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
const APPV=16;let files=[];const picked=new Set();let klasse='';try{klasse=localStorage.getItem('lernfix.klasse')||''}catch(e){}
const KL=[...Array(13)].map((_,i)=>({k:String(i+1),t:String(i+1),lv:i<4?'grund':i<10?'sek1':'abi'})).concat([{k:'fhr',t:'FHR',lv:'fhr'},{k:'tech',t:'Techniker',lv:'tech'},{k:'tet',t:'Techniker Elektro',lv:'tet'},{k:'meister',t:'Meister',lv:'meister'}]);
const klLevel=()=>{const k=KL.find(x=>x.k===klasse);return k?k.lv:''};
const klName=()=>{const k=KL.find(x=>x.k===klasse);return !k?'':/^\d+$/.test(k.k)?'Klasse '+k.k:LV[k.lv].name};
const genHtml=()=>SUGG.map((s,i)=>`<button type="button" data-k="g:${i}" aria-pressed="${picked.has('g:'+i)}">${esc(s)}</button>`).join('');
const SG=[['Metallbautechnik',/^mbau-(?!projekt|automation)/],['Elektrotechnik',/^et-/],['Mathe & Naturwissenschaften',/mathe|physik|chemie|bio|sach|nawi/],['Sprachen',/deutsch|englisch/],['Gesellschaft',/gesch|politik/],['Technik',/^tech-|m-technik|^tg-it|^tg-produktion|^mbau-automation|^mbau-projekt/],['Recht',/recht/],['Wirtschaft',/^fhr-|m-bwl|m-teil3/],['Ausbildung & Führung',/aevo|fuehrung/]];
const SI={mathe:['π','#e5484d','#b4232f'],physik:['⚛','#3e7bfa','#2353c4'],chemie:['⚗','#e0a514','#b07c00'],bio:['❦','#2fb36d','#1b8650'],sach:['☀','#20a5a8','#127a7d'],deutsch:['Aa','#8b5cf6','#6233c9'],englisch:['En','#1d9bf0','#1170b6'],gesch:['⌛','#d9622b','#a8431a'],recht:['§','#64748b','#3f4b5c'],statik:['△','#f97316','#c2520a'],festigkeit:['⇕','#ef4444','#b91c1c'],dynamik:['↻','#ec4899','#b8246f'],werkstoff:['⬡','#a16207','#784805'],fertigung:['⚙','#0ea5e9','#0874a6'],me:['⛭','#14b8a6','#0d8577'],elektro:['ϟ','#eab308','#a37b02'],qm:['✓','#22c55e','#15803d'],zeichnen:['✎','#6366f1','#4338ca'],technik:['⚙','#f97316','#c2520a'],aevo:['☺','#10b981','#047857'],fuehrung:['★','#f43f5e','#be123c'],personal:['☺','#ec4899','#b8246f'],beschaffung:['▤','#0ea5e9','#0874a6'],kosten:['€','#f59e0b','#b45309'],rewe:['∑','#6366f1','#4338ca'],absatz:['➚','#e11d48','#9f1239'],vwl:['◍','#14b8a6','#0d8577'],grundlagen:['B','#8b5cf6','#6233c9'],rechtsformen:['§','#475569','#1e293b'],bwl:['€','#f59e0b','#b45309'],teil3:['€','#d97706','#92400e'],it:['⌨','#6366f1','#4338ca'],produktion:['⟳','#22c55e','#15803d'],gleich:['⎓','#0891b2','#0e7490'],wechsel:['∿','#3e7bfa','#2353c4'],energie:['ϟ','#eab308','#a37b02'],maschinen:['⊛','#f97316','#c2520a'],leistungselektronik:['▷','#ef4444','#b91c1c'],mess:['◔','#14b8a6','#0d8577'],steuerung:['⎔','#8b5cf6','#6233c9'],regelung:['↺','#ec4899','#b8246f'],prozessleit:['⌬','#a16207','#784805'],ikt:['⇄','#1d9bf0','#1170b6'],nawi:['⚛','#3e7bfa','#2353c4'],politik:['⚖','#64748b','#3f4b5c'],stahlbau:['⌶','#f97316','#c2520a'],verbindungen:['⊕','#0ea5e9','#0874a6'],schweissen:['✷','#ef4444','#b91c1c'],konstruktion:['⌂','#8b5cf6','#6233c9'],korrosion:['◈','#a16207','#784805'],bauphysik:['☼','#20a5a8','#127a7d'],automation:['⎔','#eab308','#a37b02'],baurecht:['§','#475569','#1e293b'],projekt:['▦','#22c55e','#15803d']};
const sIcon=id=>{const k=Object.keys(SI).find(k=>id.split('-').slice(1).join('-')===k)||Object.keys(SI).find(k=>id.includes(k));return SI[k]||['•','#6366f1','#4338ca']};
function subjHtml(){const lv=klLevel();if(!lv)return '<p class="note sbhint">Tippe oben auf „Klasse oder Abschluss“ und wähle, dann erscheinen hier deine Fächer zum Ankreuzen.</p>';
 const subs=subjectsOf(LV[lv]);const used=new Set();
 return SG.map(([g,re])=>{const list=subs.filter(sb=>!used.has(sb.id)&&re.test(sb.id));list.forEach(sb=>used.add(sb.id));return [g,list]}).concat([['Mehr',subs.filter(sb=>!used.has(sb.id))]]).filter(x=>x[1].length)
  .map(([g,list])=>`<h3 class="sbg">${esc(g)}</h3><div class="stiles">${list.map((sb,i)=>{const [ic,c1,c2]=sIcon(sb.id);return `<button type="button" class="st${list.length%2&&i===0?' wide':''}" data-k="s:${sb.id}" aria-pressed="${picked.has('s:'+sb.id)}" style="--c1:${c1};--c2:${c2}"><span class="ic">${ic}</span><b>${esc(sb.name.replace(/^Technische Mechanik: /,'TM '))}</b></button>`}).join('')}</div>`).join('')}
const klSum=()=>{const n=[...picked].filter(k=>k.startsWith('s:')).length;return klasse?esc(klName())+(n?` · ${n} ${n===1?'Fach':'Fächer'} angekreuzt`:''):'Noch nichts gewählt'};
const SUGG=['Klasse 3: Einmaleins und schriftliches Rechnen','Mathe Klasse 8: lineare Funktionen und Gleichungen','Abitur Mathe: Ableitungen, Kurvendiskussion, Integrale','FHR Wirtschaft: Beschaffung mit ABC-Analyse und optimaler Bestellmenge','FHR Wirtschaft: Personalwirtschaft und Arbeitsrecht','Techniker: Statik mit Auflagerkräften und Fachwerken','Techniker: Festigkeitslehre mit Biegung, Torsion und Knickung','Techniker Metallbau: Stahlbau nach Eurocode mit Trägern und Stützen','Techniker Metallbau: Schweißtechnik und Korrosionsschutz','Techniker Elektrotechnik: Wechselstrom, Kompensation und Asynchronmotor','Techniker Elektrotechnik: SPS, GRAFCET und Regelungstechnik','Meister: AEVO Handlungsfeld 3, Ausbildung durchführen','Meister: Arbeitsschutz und Instandhaltung'];
function ring(pct,big,small,c){const r=28,C=2*Math.PI*r;return `<span class="ring" style="--c:${c}"><svg viewBox="0 0 66 66"><circle class="bg" cx="33" cy="33" r="${r}"/><circle class="fg" cx="33" cy="33" r="${r}" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-Math.min(1,pct))}"/></svg><b>${big}<small>${small}</small></b></span>`}
function examStats(e){const items=e.plan||[];const done=items.filter(i=>i.done).length;return {done,total:items.length,pct:items.length?done/items.length:0,left:diff(today(),e.date)}}
function vHome(){
 const name=rt.account?.name?', '+rt.account.name.split(' ')[0]:'';
 const exams=Object.values(st.exams).filter(e=>diff(today(),e.date)>=0).sort((a,b)=>a.date.localeCompare(b.date));
 const old=Object.values(st.exams).filter(e=>diff(today(),e.date)<0);
 const lv=LF.levels.map(l=>{const ts=topicsOf(l);const m=ts.filter(t=>mastered(t.id)).length;return `<a class="tile" href="#stufe-${l.id}" style="--c:${l.color}"><span class="mono">${esc(l.mono)}</span><h3>${esc(l.name)}</h3><p>${esc(l.sub)}</p><span class="meta"><span class="bar"><i style="width:${ts.length?m/ts.length*100:0}%"></i></span>${m}/${ts.length}</span></a>`}).join('');
 const recent=st.last.map(id=>TOP[id]).filter(Boolean).slice(0,10);
 view.innerHTML=`
 <div class="hello"><div><h1>Was steht an${esc(name)}?</h1><p>Tippe ein oder kreuze an, was drankommt. Lernfix macht dir den Plan bis zum Prüfungstag.</p></div></div>
 <div class="first">
  <form class="ask" id="askf"><div class="in">
   <div class="tbox"><textarea id="kt" aria-label="Klausurthemen" placeholder="Tippe oder sprich ein, was drankommt, z. B. Biegung und Torsion von Wellen"></textarea>
    <button class="mic" id="mic" type="button" aria-label="Einsprechen" hidden>${MIC}</button></div>
   <div><span class="l">Vorschläge zum Ankreuzen, auch mehrere</span><div class="sugg chips" id="sugg">${genHtml()}</div></div>
   <details class="klbox" id="klbox"${klasse?'':' open'}><summary><span><small>Klasse oder Abschluss</small><b id="klsum">${klasse?esc(klName()):'Bitte wählen'}</b></span><i aria-hidden="true"></i></summary>
    <div class="klin"><div class="klgrid" id="klg" role="group" aria-label="Klasse oder Abschluss">${KL.map(x=>`<button type="button" data-kl="${x.k}" aria-pressed="${klasse===x.k}" style="--c:${LV[x.lv].color}">${x.t}</button>`).join('')}</div></div></details>
   <div id="subjw">${subjHtml()}</div>
   <div class="row">
    <div><label class="l" for="kd">Klausur am</label><input id="kd" type="date" min="${addD(today(),1)}" value="${addD(today(),14)}"></div>
   </div>
   <div class="own" id="own"><div class="ownh"><span><b>Eigene Unterlagen</b><small>PDF, Word oder Text. Namen, Firmen und Kontaktdaten werden auf deinem Gerät durch erfundene ersetzt, das Original wird nicht gespeichert.</small></span>
    <label class="btn sm alt upl2"><input id="up" type="file" multiple accept=".pdf,.docx,.odt,.txt,.md,text/plain,application/pdf">Dateien wählen</label></div><div id="ownout"></div></div>
   <div class="acts">
    <button class="btn" id="go" type="submit">OK, Plan erstellen</button>
   </div>
   <p class="note" id="asknote"></p>
   <div id="askout"></div>
  </div></form>
  <aside class="exams"><h2>Deine Klausuren</h2>
   ${exams.length?exams.map(e=>{const s=examStats(e);const c=colorOf(e.level);return `<a class="ex" href="#klausur-${e.id}" style="--c:${c}">${ring(s.pct,s.left,s.left===1?'Tag':'Tage',c)}<span><h3>${esc(e.title)}</h3><p>${fdate(e.date)} · ${s.done} von ${s.total} Schritten erledigt</p></span></a>`}).join(''):'<div class="empty">Noch keine Klausur geplant.</div><ol class="steps"><li>Tippe oder sprich, was in der Klausur drankommt.</li><li>Wähle das Datum der Klausur.</li><li>Lernfix verteilt Lernen, Üben und zwei Probeklausuren auf die Tage bis dahin.</li><li>Hake jeden Tag ab, was du geschafft hast.</li></ol>'}
   ${old.length?`<details><summary class="note">Vergangene Klausuren (${old.length})</summary>${old.map(e=>`<a class="ex" href="#klausur-${e.id}" style="--c:${colorOf(e.level)}"><span><h3>${esc(e.title)}</h3><p>${fdate(e.date)}</p></span></a>`).join('')}</details>`:''}
  </aside>
 </div>
 <section class="blk"><div class="sh"><div><h2>Alle Stufen</h2><p>Von Klasse 1 bis zum Meister, jedes Thema mit Kernwissen, Quiz und Trainer.</p></div></div><div class="tiles">${lv}</div></section>
 ${recent.length?`<section class="blk"><div class="sh"><h2>Zuletzt gelernt</h2></div><div class="recent">${recent.map(t=>`<a href="#thema-${t.id}" style="--c:${colorOf(t.level)}"><b>${esc(t.t)}</b><small>${esc(LV[t.level].name)} · ${esc(SUBJ[t.subj].name)}</small></a>`).join('')}</div></section>`:''}
 ${foot()}`;
 bindAsk();
}
const foot=()=>`<footer>${rt.account?`<button class="chip" type="button" onclick="localStorage.removeItem('lernfix.session');location.reload()">Abmelden (${esc(rt.account.u)})</button><br><br>`:''}Lernfix Version ${APPV} · Alle Lerninhalte sind eigenständig für Lernfix geschrieben und an den üblichen Themen der Lehr- und Rahmenpläne der Länder orientiert. Hochgeladene Unterlagen werden nur für den einen Plan gelesen und nicht gespeichert.</footer>`;

function bindAsk(){
 const kt=$('#kt'),note=$('#asknote');
 try{const d=sessionStorage.getItem('lernfix.draft');if(d)kt.value=d}catch(e){}
 kt.addEventListener('input',()=>{try{sessionStorage.setItem('lernfix.draft',kt.value)}catch(e){}});
 const tog=e=>{const b=e.target.closest('button[data-k]');if(!b)return;const k=b.dataset.k;picked.has(k)?picked.delete(k):picked.add(k);b.setAttribute('aria-pressed',picked.has(k))};
 $('#sugg').addEventListener('click',tog);$('#subjw').addEventListener('click',tog);
 $('#klg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;klasse=klasse===b.dataset.kl?'':b.dataset.kl;try{localStorage.setItem('lernfix.klasse',klasse)}catch(e){}for(const x of $('#klg').children)x.setAttribute('aria-pressed',x.dataset.kl===klasse);
  for(const k of [...picked])if(k.startsWith('s:')&&!(klLevel()&&subjectsOf(LV[klLevel()]).some(sb=>'s:'+sb.id===k)))picked.delete(k);$('#subjw').innerHTML=subjHtml();$('#klsum').textContent=klasse?klName():'Bitte wählen';if(klasse)$('#klbox').open=false});
 setupMic($('#mic'),kt);
 note.textContent=rt.sample?'Lernfix erstellt mit KI passende Themen, Übungen und zwei Probeklausuren. Das dauert etwa eine Minute.':'Plan, Übungen und Probeklausuren kommen aus dem Lernfix-Stoff.'+(rt.claude?' Die KI ist gerade nicht verfügbar.':'');
 $('#up').addEventListener('change',async e=>{const fs=[...e.target.files];e.target.value='';await readOwn(fs)});drawOwn();
 $('#askf').addEventListener('submit',e=>{e.preventDefault();createExam()});
}
/* ---------- eigene Unterlagen: lesen, anonymisieren, nichts speichern ---------- */
let ownRaw=null,own=null;
async function readOwn(fs){const out=$('#ownout');if(!fs.length)return;out.innerHTML=spinner('Lese deine Unterlagen …');let raw=ownRaw?ownRaw.text:'',names=ownRaw?ownRaw.names:[],scans=ownRaw?ownRaw.scans:[];
 for(const f of fs){if(f.size>25e6){toast(f.name+' ist zu groß (max. 25 MB)');continue}
  try{const r=await LFA.read(f);if(r.scan&&r.text.replace(/\s/g,'').length<200){scans.push(f.name);continue}raw+='\n\n'+r.text;names.push(f.name)}catch(err){console.warn(err);toast(f.name+' konnte nicht gelesen werden')}}
 fs.length=0;ownRaw={text:raw,names,scans};anonOwn()}
function anonOwn(){if(!ownRaw)return;const ex=$('#ownx')?$('#ownx').value:'';const r=LFA.anonymize(ownRaw.text,ex);own={text:r.text,count:r.count,total:r.total,names:ownRaw.names.length,scans:ownRaw.scans,tasks:LFA.tasks(r.text)};drawOwn()}
function drawOwn(){const out=$('#ownout');if(!out)return;if(!own){out.innerHTML='';return}const c=own.count;
 const bits=[c.person&&c.person+' Namen',c.firma&&c.firma+' Firmen',c.kontakt&&c.kontakt+' Kontaktdaten',c.ort&&c.ort+' Adressen',c.extra&&c.extra+' eigene Wörter'].filter(Boolean);
 out.innerHTML=`<div class="ownres"><p><b>${own.names} ${own.names===1?'Datei':'Dateien'} gelesen.</b> ${bits.length?'Ersetzt: '+bits.join(', ')+'.':'Keine Namen oder Firmen gefunden.'} ${own.tasks.length} Aufgaben erkannt.</p>
 ${own.scans.length?`<p class="note">Nicht lesbar (Foto oder Scan ohne Text): ${own.scans.map(esc).join(', ')}</p>`:''}
 <label class="l" for="ownx">Zusätzlich ersetzen (z. B. Namen, die durchgerutscht sind, mit Komma getrennt)</label><input id="ownx" placeholder="z. B. Krause, Hallenbad Nord" value="${esc($('#ownx')?$('#ownx').value:'')}">
 <details><summary class="note">Vorschau ansehen, wie es jetzt aussieht</summary><pre class="ownpre">${esc(own.text.trim().slice(0,4000))}${own.text.length>4000?'\n…':''}</pre></details>
 <p class="note">${rt.sample?'Beim Erstellen erfindet die KI daraus neue, ähnliche Aufgaben mit Lösung. Sie bekommt nur die anonymisierte Fassung.':'Beim Erstellen werden daraus neue Aufgaben mit anderen Zahlen. Die Musterlösung rechnest du selbst nach dem Weg aus deinen Unterlagen.'}</p>
 <button class="btn sm alt" type="button" id="ownclr">Unterlagen verwerfen</button></div>`;
 let tm;$('#ownx').oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>{const pos=$('#ownx').selectionStart;anonOwn();const x=$('#ownx');x.focus();x.setSelectionRange(pos,pos)},500)};
 $('#ownclr').onclick=()=>{ownRaw=null;own=null;drawOwn()}}
function ownTasks(){if(!own)return [];return own.tasks.slice(0,16).map((t,i)=>({thema:'Aus deinen Unterlagen (neue Zahlen)',q:LFA.vary(t),a:'Diese Aufgabe ist eine Abwandlung aus deinen Unterlagen mit neuen Zahlen und erfundenen Namen. Eine fertige Musterlösung gibt es dafür nicht. Rechne sie mit demselben Lösungsweg wie im Original. Passende Erklärungen findest du bei den Themen im Lernplan.'}))}

/* ---------- Sprache ---------- */
function setupMic(btn,target){if(!btn)return;const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!rt.dict&&!SR){btn.hidden=true;return}btn.hidden=false;let on=false,rec=null,base='';
 const set=v=>{on=v;btn.classList.toggle('on',v);btn.setAttribute('aria-label',v?'Aufnahme stoppen':'Einsprechen')};
 btn.onclick=()=>{
  if(rt.dict){const d=rt.dict;if(on){d.stop().catch(()=>{});return}
   base=target.value?target.value.replace(/\s*$/,' '):'';
   d.onPartial(({text})=>{target.value=base+text});d.onFinal(({text})=>{base+=text+' ';target.value=base;target.dispatchEvent(new Event('input'))});
   d.onState(({state})=>set(state==='listening'));
   d.start().catch(err=>{set(false);if(err&&err.code==='not_granted')btn.hidden=true;toast('Mikrofon ist nicht freigegeben. Du kannst tippen.')});set(true);return}
  if(on){rec&&rec.stop();return}
  rec=new SR();rec.lang='de-DE';rec.interimResults=true;rec.continuous=true;base=target.value?target.value.replace(/\s*$/,' '):'';
  rec.onresult=ev=>{let fin='',tmp='';for(const r of ev.results){if(r.isFinal)fin+=r[0].transcript+' ';else tmp+=r[0].transcript}target.value=base+fin+tmp};
  rec.onend=()=>{set(false);target.dispatchEvent(new Event('input'))};rec.onerror=()=>{set(false);toast('Spracheingabe nicht möglich. Du kannst tippen.')};
  try{rec.start();set(true)}catch(e){set(false)}}}

/* ---------- Unterlagen lesen (nur im Speicher) ---------- */
function loadScript(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)})}
async function pdfjs(){if(window.pdfjsLib)return window.pdfjsLib;const b='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
 await loadScript(b+'pdf.min.js');await loadScript(b+'pdf.worker.min.js');window.pdfjsLib.GlobalWorkerOptions.workerSrc=b+'pdf.worker.min.js';return window.pdfjsLib}
async function readFiles(say){let text='';const images=[];const lim=rt.sample&&rt.sample.limits?await rt.sample.limits().catch(()=>({})):{};
 for(const f of files){say('Lese '+f.name+' …');
  try{if(/^image\//.test(f.type)){if(lim.images!==false&&images.length<6)images.push(f);continue}
   if(/pdf$/i.test(f.type)||/\.pdf$/i.test(f.name)){const lib=await pdfjs();const doc=await lib.getDocument({data:await f.arrayBuffer()}).promise;let t='';
    for(let i=1;i<=Math.min(doc.numPages,40);i++){const pg=await doc.getPage(i);const c=await pg.getTextContent();t+=c.items.map(x=>x.str).join(' ')+'\n'}
    if(t.replace(/\s/g,'').length<200&&lim.images!==false){for(let i=1;i<=Math.min(doc.numPages,4)&&images.length<6;i++){const pg=await doc.getPage(i);const vp=pg.getViewport({scale:1.6});const cv=document.createElement('canvas');cv.width=vp.width;cv.height=vp.height;await pg.render({canvasContext:cv.getContext('2d'),viewport:vp}).promise;images.push(await new Promise(r=>cv.toBlob(r,'image/jpeg',.85)))}}
    text+=`\n--- ${f.name} ---\n`+t;continue}
   text+=`\n--- ${f.name} ---\n`+(await f.text())}catch(e){console.warn(e);toast(f.name+' konnte nicht gelesen werden')}}
 return {text:text.slice(0,40000),images}}

/* ---------- Klausur anlegen ---------- */
async function createExam(){
 const kt=$('#kt'),date=$('#kd').value,out=$('#askout'),go=$('#go');
 const subs=[...picked].filter(k=>k.startsWith('s:')).map(k=>SUBJ[k.slice(2)]).filter(Boolean);
 const text=[klName(),kt.value.trim(),...[...picked].filter(k=>k.startsWith('g:')).map(k=>SUGG[+k.slice(2)]),...subs.map(sb=>sb.name)].filter(Boolean).join('. ');
 if(!kt.value.trim()&&!picked.size&&!own){toast('Kreuze etwas an oder tippe ein, was drankommt.');return}
 if(!date||diff(today(),date)<1){toast('Wähle ein Datum ab morgen.');$('#kd').focus();return}
 const level=klLevel()||guessLevel(text+(own?' '+own.text.slice(0,3000):''))||'';
 let found=kt.value.trim()||own||picked.size&&![...picked].some(k=>k.startsWith('s:'))?match(text+(own&&!subs.length?' '+own.text.slice(0,4000):''),level):[];if(!found.length&&level&&kt.value.trim())found=match(text,'');
 const seen=new Set(found.map(t=>t.id));for(const sb of subs)for(const t of sb.topics)if(!seen.has(t.id)){seen.add(t.id);found.push(TOP[t.id])}found=found.slice(0,12);
 const lvl=level||(found[0]&&found[0].level)||'sek1';
 const parts=[...subs.map(sb=>sb.name.replace(/^Technische Mechanik: /,'TM ')),...[...picked].filter(k=>k.startsWith('g:')).map(k=>SUGG[+k.slice(2)].replace(/^[^:]*:\s*/,'')),kt.value.trim()].filter(Boolean);
 let nice=(klName()?klName()+': ':'')+parts.join(', ');if(nice.length>70)nice=nice.slice(0,67)+' …';
 const e={id:uid(),title:nice,text,date,level:lvl,klasse,created:today(),topics:[],ueb:[],kl:[],plan:[],res:{},ai:false};
 go.disabled=true;
 if(rt.sample){out.innerHTML=spinner('Lernfix plant deine Klausur …');const say=m=>{out.innerHTML=spinner(m)};
  try{const mat={text:own?own.text.slice(0,40000):'',images:[]};say('Lernfix schreibt Themen, Übungen und Probeklausuren …');
   const r=await aiExam(e,found,mat);if(r){Object.assign(e,r);e.ai=true}}
  catch(err){console.warn(err);toast(err&&err.code==='rate_limited'?'Die KI ist gerade ausgelastet. Plan kommt aus dem Lernfix-Stoff.':'KI nicht erreichbar. Plan kommt aus dem Lernfix-Stoff.')}}
 if(!e.ai)offlineExam(e,found);
 if(own&&!e.ai){const ot=ownTasks();e.ueb=[...ot.slice(0,8),...e.ueb].slice(0,22);e.kl.forEach((k,i)=>{const extra=ot.slice(8+i*2,10+i*2).length?ot.slice(8+i*2,10+i*2):ot.slice(i,i+1);if(extra.length){k.tasks=[...k.tasks.slice(0,Math.max(3,k.tasks.length-extra.length)),...extra.map(x=>({q:x.q,a:x.a,pt:0}))];const pt=Math.floor(100/k.tasks.length);k.tasks.forEach((x,j)=>x.pt=j===k.tasks.length-1?100-pt*(k.tasks.length-1):pt)}})}
 ownRaw=null;own=null;
 e.plan=buildPlan(e);
 st.exams[e.id]=e;save(e.id);learned();
 try{sessionStorage.removeItem('lernfix.draft')}catch(x){}
 location.hash='klausur-'+e.id}

async function aiExam(e,found,mat){
 const n=diff(today(),e.date);const L=LV[e.level];
 const prompt=`Du bist eine erfahrene Lehrkraft und Prüferin in Deutschland. Erstelle Lernmaterial für eine Klausur.
Stufe: ${L.name} (${L.sub})
Was der Lernende über die Klausur sagt: """${e.text}"""
Klausurdatum: ${e.date}, heute ist ${today()}, also noch ${n} Tage.
Passende Themen aus der Lernfix-Bibliothek: ${found.slice(0,10).map(t=>t.t).join('; ')||'keine gefunden'}
${mat.text?`Der Lernende hat eigene Unterlagen beigefügt (bereits anonymisiert, Namen und Firmen sind erfunden). Erkenne daraus Themen, Aufgabentypen und Niveau. Erfinde dann komplett neue, ähnliche Aufgaben mit anderen Zahlen, anderen erfundenen Personen und Firmen und eigener Lösung. Schreibe keine Aufgabe und keinen Text daraus ab:\n<<<\n${mat.text}\n>>>`:''}${mat.images.length?'\nDazu kommen Bilder der Unterlagen.':''}

Antworte nur mit JSON in genau diesem Format:
{"titel":"kurzer Titel der Klausur, z. B. Mechanik: Biegung und Torsion","themen":[{"name":"Thema","inhalt":"2 bis 3 Sätze: was man können muss","gewicht":2}],"uebungen":[{"thema":"Name aus themen","aufgabe":"Aufgabentext","loesung":"vollständiger Lösungsweg mit Ergebnis"}],"klausuren":[{"titel":"Probeklausur 1","minuten":90,"aufgaben":[{"text":"Aufgabentext","punkte":15,"loesung":"Lösungsweg und Ergebnis"}]}]}

Regeln: 4 bis 9 Themen in sinnvoller Lernreihenfolge, gewicht 1 bis 3 nach Wichtigkeit. 10 bis 14 Übungen vom Leichten zum Schweren, mit Zahlenwerten und Einheiten, wo es passt. Genau 2 Probeklausuren im Stil und Niveau einer echten Klausur dieser Stufe, je 5 bis 8 Aufgaben mit zusammen 100 Punkten; die zweite etwas schwerer. Alles auf Deutsch, Formeln in Klartext (z. B. sigma = F / A). Lösungen fachlich korrekt und nachvollziehbar.`;
 const opts={modelTier:'complex'};if(mat.images.length)opts.images=mat.images;
 const j=await rt.sample.json(prompt,opts);
 if(!j||!Array.isArray(j.themen)||!j.themen.length)return null;
 const s=v=>String(v??'').slice(0,4000);
 const topics=j.themen.slice(0,10).map(t=>{const m=match(t.name+' '+(t.inhalt||''),'')[0];return {name:s(t.name),inhalt:s(t.inhalt),w:Math.max(1,Math.min(3,+t.gewicht||2)),ref:m?m.id:null}});
 const ueb=(j.uebungen||[]).slice(0,20).map(u=>({thema:s(u.thema),q:s(u.aufgabe),a:s(u.loesung)}));
 const kl=(j.klausuren||[]).slice(0,3).map((k,i)=>({titel:s(k.titel)||'Probeklausur '+(i+1),min:Math.max(15,Math.min(240,+k.minuten||90)),tasks:(k.aufgaben||[]).slice(0,12).map(a=>({q:s(a.text),pt:Math.max(1,+a.punkte||10),a:s(a.loesung)}))})).filter(k=>k.tasks.length);
 return {title:s(j.titel).slice(0,80)||e.text.slice(0,60),topics,ueb,kl}}

function taskFrom(t){if(t.g&&LF.gen[t.g]){const r=LF.gen[t.g]();return {thema:t.t,q:r.q,a:r.a+'\n\nRechenweg:\n'+r.s,v:r.v}}
 const q=t.q.length?t.q[Math.floor(Math.random()*t.q.length)]:null;return q?{thema:t.t,q:q[0]+(q[2]&&q[2].length?'\n'+shuffle([q[1],...q[2]]).map((x,i)=>'abcd'[i]+') '+x).join('\n'):''),a:q[1]+'\n\nErklärung: '+(q[3]||bestFact(t,q))}:{thema:t.t,q:'Erkläre in eigenen Worten: '+t.t,a:t.k.join('\n')}}
function offlineExam(e,found){
 let ts=found.slice(0,12);if(!ts.length)ts=topicsOf(LV[e.level]).slice(0,5);
 if(!e.title)e.title=e.text.length>60?e.text.slice(0,57)+' …':e.text;
 e.topics=ts.map(t=>({name:t.t,inhalt:t.d+' '+t.k[0],w:2,ref:t.id}));
 e.ueb=[];for(let r=0;e.ueb.length<Math.min(14,ts.length*3);r++)for(const t of ts){if(e.ueb.length>=14)break;e.ueb.push(taskFrom(t))}
 e.kl=[1,2].map(n=>{const tasks=shuffle(ts).flatMap(t=>[taskFrom(t),...(ts.length<4?[taskFrom(t)]:[])]).slice(0,7);const pt=Math.floor(100/tasks.length);
  return {titel:'Probeklausur '+n,min:Math.max(30,tasks.length*12),tasks:tasks.map((x,i)=>({q:x.q,a:x.a,v:x.v,pt:i===tasks.length-1?100-pt*(tasks.length-1):pt}))}})}

function buildPlan(e){
 const N=Math.max(1,diff(today(),e.date));const T=e.topics.length||1;const days=[...Array(N)].map((_,i)=>({d:addD(today(),i),it:[]}));
 const add=(i,k,t,x={})=>days[Math.min(N-1,Math.max(0,i))].it.push({id:uid(),k,t,...x,done:false});
 const name=i=>e.topics[i]?e.topics[i].name:'Thema';
 const K=e.kl.length;
 if(N<=2){e.topics.forEach((t,i)=>add(0,'lernen','Kernwissen lernen: '+t.name,{ti:i}));add(0,'ueben','Übungen 1 bis '+Math.min(6,e.ueb.length)+' rechnen',{tab:'ueb'});
  if(K)add(N-1,'klausur',e.kl[0].titel+' unter Zeitdruck schreiben',{kl:0});add(N-1,'wdh','Fehler aus der Probeklausur nacharbeiten, früh schlafen');}
 else{const learnD=Math.max(1,Math.round(N*.5)),pracD=Math.max(1,Math.round(N*.25));
  e.topics.forEach((t,i)=>{const d=Math.floor(i*learnD/T);add(d,'lernen','Kernwissen lernen: '+t.name,{ti:i});add(d+1,'ueben','Übungen zu '+t.name,{ti:i,tab:'ueb'})});
  for(let d=0;d<learnD;d++)if(!days[d].it.some(x=>x.k==='lernen')){const i=Math.floor(Math.random()*Math.min(T,Math.ceil((d+1)*T/learnD)));add(d,'wdh','Wiederholen: '+name(i)+' (15 Minuten)',{ti:i})}
  const u=e.ueb.length,per=Math.max(2,Math.ceil(u/pracD));for(let p=0;p<pracD;p++){const a=p*per+1,b=Math.min(u,(p+1)*per);if(a<=b)add(learnD+p,'ueben',`Übungen ${a} bis ${b} rechnen und Lösungen vergleichen`,{tab:'ueb'})}
  if(K)add(learnD+pracD-1,'klausur',e.kl[0].titel+' unter Zeitdruck schreiben',{kl:0});
  const restStart=learnD+pracD;for(let d=restStart;d<N;d++){const i=(d-restStart)%T;add(d,'wdh','Schwachstellen wiederholen: '+name(i),{ti:i})}
  if(K>1)add(Math.max(restStart,N-2),'klausur',e.kl[1].titel+' schreiben',{kl:1});
  add(N-1,'wdh','Kurz alle Themen überfliegen, Formeln prüfen, früh schlafen')}
 return days.flatMap(x=>x.it.map(i=>({...i,d:x.d})))}

/* ---------- Stufe ---------- */
function vLevel(l){const subs=subjectsOf(l);document.title='Lernfix · '+l.name;
 view.innerHTML=`<div class="head" style="--c:${l.color}"><div><a class="crumb" href="#start">Start</a><h1>${esc(l.name)}</h1><p>${esc(l.sub)} · ${subs.reduce((n,s)=>n+s.topics.length,0)} Themen</p></div><a class="btn" href="#start">Klausur planen</a></div>
 ${subs.map(s=>`<section class="subj" style="--c:${colorOf(s.level)}"><h2>${esc(s.name)}${s.level!==l.id?` <small>aus ${esc(LV[s.level].name)}</small>`:''}</h2><div class="tops">${s.topics.map(t=>{const p=prog(t.id);return `<a class="top1" href="#thema-${t.id}"><b>${esc(t.t)}</b><span>${esc(t.d)}</span><span class="st">${mastered(t.id)?'<span class="tag ok">sitzt</span>':p.r||p.w?`<span class="tag">${p.r} richtig</span>`:''}${t.g?'<span class="tag">Trainer</span>':''}</span></a>`}).join('')}</div></section>`).join('')}${foot()}`}

/* ---------- Thema ---------- */
function vTopic(t){const l=LV[t.level],c=l.color;document.title='Lernfix · '+t.t;
 st.last=[t.id,...st.last.filter(x=>x!==t.id)].slice(0,12);save();
 view.innerHTML=`<div class="head" style="--c:${c}"><div><a class="crumb" href="#stufe-${l.id}">${esc(l.name)} · ${esc(SUBJ[t.subj].name)}</a><h1>${esc(t.t)}</h1><p>${esc(t.d)}</p></div></div>
 <div class="tgrid" style="--c:${c}">
  <div class="card"><h2>Das Wichtigste</h2><ol class="facts">${t.k.map(k=>`<li>${esc(k)}</li>`).join('')}</ol><div class="acts" style="margin-top:12px"><button class="btn sm col" id="easy" type="button">Versteh ich nicht – einfacher erklären</button></div><div id="easyo"></div></div>
  <div class="card"><h2>Quiz</h2><div class="qz" id="qz"></div><div class="acts" style="margin-top:12px"><button class="btn sm alt" id="qnew" type="button">Neu mischen</button></div></div>
  ${t.g?`<div class="card trainer"><h2>Rechentrainer</h2><div class="task" id="tq"></div><form class="ans" id="tf"><input id="ta" inputmode="text" autocomplete="off" aria-label="Deine Lösung" placeholder="Deine Lösung"><button class="btn col" type="submit">Prüfen</button><button class="btn alt" id="ts" type="button">Lösung</button><button class="btn alt" id="tn" type="button">Neue Aufgabe</button></form><div id="to"></div><p class="note" id="tc"></p></div>`:''}
  <div class="card" id="tutor" ${rt.sample?'':'hidden'}><h2>KI-Tutor</h2><div class="acts"><button class="btn col" id="ex1" type="button">Erklär es mir</button><button class="btn alt" id="ex2" type="button">5 neue Aufgaben</button></div>
   <form class="ans" id="askt" style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><input id="tq2" style="flex:1;min-width:180px" placeholder="Frag etwas zu diesem Thema" aria-label="Frage an den KI-Tutor"><button class="btn sm" type="submit">Fragen</button></form>
   <div class="out ai" id="aio" hidden></div></div>
 </div>${foot()}`;
 drawQuiz(t);$('#qnew').onclick=()=>drawQuiz(t);
 $('#easy').onclick=()=>{const o=$('#easyo');if(o.innerHTML){o.innerHTML='';return}o.innerHTML=simpleHtml(t);const b=$('#easyai');if(b)b.onclick=()=>{$('#tutor').scrollIntoView({behavior:'smooth'});$('#ex1').click()}};
 if(t.g)trainer(t);
 if(rt.sample)tutor(t);}
function hit(t,ok){const p={...prog(t.id)};ok?p.r++:p.w++;p.seen=today();st.p[t.id]=p;save();learned()}
function simpleHtml(t){const first=k=>{const m=k.replace(/\b(bzw|z|B|d|h|ca|ggf|inkl|u|a|Nr|Abs|evtl|usw|vgl|max|min|mind|Std|Mio|Mrd|Dr|Prof|St|ff)\./g,'$1\u0003').split(/(?<=[.!?])\s(?=[A-ZÄÖÜ0-9])/)[0];return m.replace(/\u0003/g,'.')};
 return `<div class="easy"><h3>Einfach erklärt</h3>${t.x?`<p>${esc(t.x)}</p>`:`<p><b>Worum geht's?</b> ${esc(t.d)}</p>`}
 <p><b>Schritt für Schritt:</b></p><ol>${t.k.map((k,i)=>`<li>${esc(first(k))}${first(k)!==k?`<details><summary>mehr dazu</summary>${esc(k)}</details>`:''}</li>`).join('')}</ol>
 <p class="note">Tipp: Lies einen Punkt, schließ die Augen und sag ihn in eigenen Worten. Dann mach das Quiz. Bei jeder Frage gibt es danach eine Erklärung.</p>
 ${rt.sample?'<button class="btn sm alt" id="easyai" type="button">Noch ausführlicher mit KI erklären</button>':''}</div>`}
function why(t,q){return q[3]?`<div class="why"><b>Warum?</b> ${esc(q[3])}</div>`:`<div class="why"><b>Merke:</b> ${esc(bestFact(t,q))}</div>`}
function bestFact(t,q){const w=new Set(norm(q[0]+' '+q[1]).split(' ').filter(x=>x.length>3));let best=t.k[0],sc=-1;for(const k of t.k){const s=norm(k).split(' ').filter(x=>w.has(x)).length;if(s>sc){sc=s;best=k}}return best}
function drawQuiz(t){const el=$('#qz');const own=t.q.filter(q=>q[4]!=='auto'),auto=t.q.filter(q=>q[4]==='auto');const pick=[...shuffle(own).slice(0,6),...shuffle(auto)].slice(0,Math.max(8,Math.min(own.length,6)+2));
 el.innerHTML=shuffle(pick).map(q=>{const o=q[2]&&q[2].length?shuffle([q[1],...q[2]]):null;
 return `<div class="qq" data-i="${t.q.indexOf(q)}"><p>${esc(q[0])}</p>${o?`<div class="opts">${o.map(x=>`<button type="button" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div>`:`<button class="btn sm alt" data-show type="button">Lösung zeigen</button>`}<div class="res"></div></div>`}).join('')||'<p class="note">Für dieses Thema gibt es den Trainer.</p>';
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const qq=b.closest('.qq');const q=t.q[+qq.dataset.i];
  if(b.hasAttribute('data-easy')){b.outerHTML=simpleHtml(t).replace('id="easyai"','data-x');return}
  if(b.hasAttribute('data-show')){qq.querySelector('.res').innerHTML=`<div class="out">${esc(q[1])}</div>${why(t,q)}`;b.remove();return}
  if(qq.dataset.done)return;qq.dataset.done=1;const ok=b.dataset.v===q[1];b.classList.add(ok?'right':'wrong');
  if(!ok)qq.querySelectorAll('.opts button').forEach(x=>{if(x.dataset.v===q[1])x.classList.add('right')});
  qq.querySelector('.res').innerHTML=(ok?'':`<div class="out bad">Richtig wäre: ${esc(q[1])}</div>`)+why(t,q)+(ok?'':'<button class="btn sm alt" data-easy type="button">Versteh ich nicht – einfacher erklären</button>');hit(t,ok)}}
function trainer(t){let cur=null,tried=false;const sc={r:0,w:0};
 const next=()=>{cur=LF.gen[t.g]();tried=false;$('#tq').textContent=cur.q;$('#ta').value='';$('#to').innerHTML='';};
 const count=()=>{$('#tc').textContent=sc.r+sc.w?`Diese Runde: ${sc.r} richtig, ${sc.w} falsch`:'Unbegrenzt neue Aufgaben, jede mit Rechenweg.'};
 $('#tf').onsubmit=e=>{e.preventDefault();const v=$('#ta').value.trim();if(!v)return;const ok=LF.check(v,cur.v);
  if(ok===null){$('#to').innerHTML=`<div class="out">${esc(cur.a)}\n\n${esc(cur.s)}</div>`;return}
  if(!tried){tried=true;ok?sc.r++:sc.w++;hit(t,ok);count()}
  $('#to').innerHTML=ok?`<div class="out ok">Richtig! ${esc(cur.a)}\n\n${esc(cur.s)}</div>`:`<div class="out bad">Noch nicht. Versuch es nochmal oder tippe auf „Lösung“, dann siehst du den Rechenweg Schritt für Schritt.</div><div class="why"><b>Tipp:</b> ${esc(bestFact(t,[cur.q,'']))}</div>`};
 $('#ts').onclick=()=>{if(!tried){tried=true;sc.w++;hit(t,false);count()}$('#to').innerHTML=`<div class="out">${esc(cur.a)}\n\nRechenweg:\n${esc(cur.s)}</div>`};
 $('#tn').onclick=next;next();count()}
let aiCtl=null;
function tutor(t){const out=$('#aio'),L=LV[t.level];
 const ctx=`Thema: ${t.t} (${SUBJ[t.subj].name}, ${L.name}, ${L.sub}). Kurzbeschreibung: ${t.d}. Kernwissen: ${t.k.join(' | ')}`;
 const run=async(prompt)=>{if(aiCtl)aiCtl.abort();aiCtl=new AbortController();out.hidden=false;out.innerHTML=spinner('Einen Moment …');
  try{const r=await rt.sample(prompt,{signal:aiCtl.signal,onText:({text})=>renderAI(out,text)});renderAI(out,r.text);learned()}
  catch(e){if(e&&e.name==='AbortError')return;out.textContent=e&&e.code==='rate_limited'?'Die KI ist gerade ausgelastet. Versuch es in einer Minute nochmal.':'Die KI ist gerade nicht erreichbar.'}};
 $('#ex1').onclick=()=>run(`Du bist ein geduldiger Nachhilfelehrer. Erkläre einem Lernenden der Stufe ${L.name} das folgende Thema verständlich, mit einem durchgerechneten Beispiel und typischen Fehlern. Nutze kurze Absätze und Überschriften mit #. Formeln in Klartext. Deutsch.\n${ctx}`);
 $('#ex2').onclick=()=>run(`Erstelle 5 neue Übungsaufgaben zum folgenden Thema, vom Leichten zum Schweren, passend für ${L.name}. Gib zu jeder Aufgabe danach unter „Lösung“ den vollständigen Lösungsweg. Überschrift je Aufgabe mit #. Deutsch.\n${ctx}`);
 $('#askt').onsubmit=e=>{e.preventDefault();const q=$('#tq2').value.trim();if(!q)return;run(`Beantworte die Frage eines Lernenden (${L.name}) kurz, richtig und verständlich, gern mit Beispiel. Deutsch.\n${ctx}\nFrage: ${q}`)}}

/* ---------- Klausur ---------- */
let examTab='plan',run=null;
function vExam(e){const c=colorOf(e.level),s=examStats(e);document.title='Lernfix · '+e.title;
 const left=s.left>1?`noch ${s.left} Tage`:s.left===1?'morgen':s.left===0?'heute':'vorbei';
 view.innerHTML=`<div class="head" style="--c:${c}"><div><a class="crumb" href="#start">Start · Klausur</a><h1>${esc(e.title)}</h1><p>${esc(fdateL(e.date))} · ${left} · ${s.done} von ${s.total} Schritten erledigt${e.ai?'':' · aus dem Lernfix-Stoff'}</p></div><div class="acts"><button class="btn alt" id="del" type="button">Löschen</button></div></div>
 <div class="tabs" id="tabs">${[['plan','Lernplan'],['ueb','Übungen'],['kl','Probeklausuren'],['th','Themen']].map(([k,n])=>`<button class="chip" type="button" data-t="${k}" aria-pressed="${examTab===k}">${n}</button>`).join('')}</div>
 <div id="tab" style="--c:${c}"></div>${foot()}`;
 $('#tabs').onclick=ev=>{const b=ev.target.closest('[data-t]');if(b){examTab=b.dataset.t;run=null;vExam(e)}};
 $('#del').onclick=ev=>{const b=ev.currentTarget;if(b.dataset.sure){delete st.exams[e.id];save(e.id);location.hash='start';return}b.dataset.sure=1;b.textContent='Wirklich löschen?';setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.textContent='Löschen'}},4000)};
 ({plan:tPlan,ueb:tUeb,kl:tKl,th:tTh})[examTab](e)}
function tPlan(e){const el=$('#tab'),t=today();const by={};for(const i of e.plan)(by[i.d]=by[i.d]||[]).push(i);
 const KN={lernen:'Lernen',ueben:'Üben',klausur:'Probeklausur',wdh:'Wiederholen',frei:'Frei'};
 const link=i=>{const tp=i.ti!=null&&e.topics[i.ti];if(i.kl!=null)return `<a href="#" data-kl="${i.kl}">${esc(i.t)}</a>`;if(i.tab)return `<a href="#" data-tab="${i.tab}">${esc(i.t)}</a>`;if(tp&&tp.ref)return `<a href="#thema-${tp.ref}">${esc(i.t)}</a>`;return esc(i.t)};
 el.innerHTML=`<div class="plan">${Object.keys(by).sort().map(d=>{const dd=pd(d);return `<div class="day ${d===t?'today':''} ${d<t?'past':''}"><div class="dt">${dd.getDate()}.${dd.getMonth()+1}.<small>${d===t?'Heute':WD[dd.getDay()]}</small></div><div class="items">${by[d].map(i=>`<label class="it ${i.done?'done':''}"><input type="checkbox" data-id="${i.id}" ${i.done?'checked':''}><span class="k ${i.k}">${KN[i.k]||''}</span><span class="tx">${link(i)}</span></label>`).join('')}</div></div>`}).join('')}
  <div class="day" style="--c:#ff3d7f"><div class="dt">${pd(e.date).getDate()}.${pd(e.date).getMonth()+1}.<small>Klausur</small></div><div class="items"><div class="it"><span class="k klausur">Klausur</span><span class="tx"><b>Viel Erfolg!</b> Ausgeschlafen, Taschenrechner und Formelsammlung dabei.</span></div></div></div></div>`;
 el.onchange=ev=>{const id=ev.target.dataset.id;const i=e.plan.find(x=>x.id===id);if(i){i.done=ev.target.checked;ev.target.closest('.it').classList.toggle('done',i.done);save(e.id);if(i.done)learned()}};
 el.onclick=ev=>{const a=ev.target.closest('a[data-kl],a[data-tab]');if(!a)return;ev.preventDefault();if(a.dataset.kl!=null){examTab='kl';vExam(e);startKl(e,+a.dataset.kl)}else{examTab=a.dataset.tab;vExam(e)}}}
function tUeb(e){const el=$('#tab');
 el.innerHTML=`${e.ueb.map((u,i)=>`<div class="task"><div class="th"><span class="nr">${i+1}</span><div class="q"><span class="note">${esc(u.thema||'')}</span>\n${esc(u.q)}</div></div><div class="acts"><button class="btn sm alt" data-s="${i}" type="button">Lösung zeigen</button>${u.ok!=null?`<span class="tag ${u.ok?'ok':''}">${u.ok?'konnte ich':'noch üben'}</span>`:''}</div><div class="res" id="ur${i}"></div></div>`).join('')}
 <div class="acts"><button class="btn col" id="more" type="button">Mehr Übungen</button></div><div id="moreo"></div>`;
 el.onclick=async ev=>{const b=ev.target.closest('button');if(!b)return;
  if(b.dataset.s!=null){const i=+b.dataset.s,u=e.ueb[i];$('#ur'+i).innerHTML=`<div class="out ok">${esc(u.a)}</div><div class="score"><button class="btn sm col" data-ok="${i}" type="button">Konnte ich</button><button class="btn sm alt" data-no="${i}" type="button">Noch üben</button></div>`;return}
  if(b.dataset.ok!=null||b.dataset.no!=null){const i=+(b.dataset.ok??b.dataset.no);e.ueb[i].ok=b.dataset.ok!=null;save(e.id);learned();tUeb(e);return}
  if(b.id==='more'){b.disabled=true;
   if(rt.sample){$('#moreo').innerHTML=spinner('Neue Übungen werden geschrieben …');
    try{const j=await rt.sample.json(`Erstelle 6 neue, abwechslungsreiche Übungsaufgaben mit vollständigem Lösungsweg für diese Klausur. Stufe: ${LV[e.level].name}. Klausur: ${e.title}. Themen: ${e.topics.map(t=>t.name).join('; ')}. Bisherige Aufgaben nicht wiederholen. Nur JSON: {"uebungen":[{"thema":"","aufgabe":"","loesung":""}]}. Deutsch.`,{modelTier:'default'});
     for(const u of (j.uebungen||[]).slice(0,8))e.ueb.push({thema:String(u.thema||''),q:String(u.aufgabe||''),a:String(u.loesung||'')});save(e.id);tUeb(e)}catch(x){$('#moreo').innerHTML='';toast('KI nicht erreichbar, ich nehme den Lernfix-Stoff.');moreOffline(e)}}
   else moreOffline(e)}}}
function moreOffline(e){const ts=e.topics.map(t=>t.ref&&TOP[t.ref]).filter(Boolean);if(!ts.length){toast('Für diese Themen gibt es keine weiteren Aufgaben im Lernfix-Stoff.');return}for(let i=0;i<6;i++)e.ueb.push(taskFrom(ts[i%ts.length]));save(e.id);tUeb(e)}
function tKl(e){const el=$('#tab');if(run&&run.e===e.id)return drawRun(e);
 el.innerHTML=e.kl.length?e.kl.map((k,i)=>{const r=e.res[i];const max=k.tasks.reduce((n,t)=>n+t.pt,0);return `<div class="task"><div class="th"><span class="nr">${i+1}</span><div class="q"><b>${esc(k.titel)}</b>\n${k.tasks.length} Aufgaben · ${k.min} Minuten · ${max} Punkte${r?`\nLetztes Ergebnis: ${r.pts} von ${max} Punkten (${Math.round(r.pts/max*100)} %) am ${fdate(r.at)}`:''}</div></div><button class="btn col" data-k="${i}" type="button">${r?'Nochmal schreiben':'Starten'}</button></div>`}).join(''):'<div class="empty">Keine Probeklausur vorhanden.</div>';
 el.onclick=ev=>{const b=ev.target.closest('[data-k]');if(b)startKl(e,+b.dataset.k)}}
function startKl(e,k){run={e:e.id,k,ans:{},t0:Date.now(),done:false,pts:{}};drawRun(e)}
let tick=null;
function drawRun(e){const el=$('#tab'),k=e.kl[run.k],max=k.tasks.reduce((n,t)=>n+t.pt,0);clearInterval(tick);
 el.innerHTML=`<div class="sticky"><b>${esc(k.titel)}</b><span class="timer" id="tm"></span><span class="acts">${run.done?`<b id="sum"></b><button class="btn alt sm" id="back" type="button">Zur Übersicht</button>`:`<button class="btn col" id="sub" type="button">Abgeben</button>`}</span></div>
 ${k.tasks.map((t,i)=>`<div class="task"><div class="th"><span class="nr">${i+1}</span><div class="q">${esc(t.q)}</div><span class="pt">${t.pt} P.</span></div>
  ${run.done?`<div class="out">${esc(run.ans[i]||'(keine Antwort)')}</div><div class="out ok">Lösung:\n${esc(t.a)}</div><div class="score"><label class="l" for="p${i}">Deine Punkte</label><input id="p${i}" data-p="${i}" type="number" min="0" max="${t.pt}" step="0.5" value="${run.pts[i]??''}" style="width:110px">${rt.sample?`<button class="btn sm alt" data-ai="${i}" type="button">KI bewerten lassen</button>`:''}</div><div id="fb${i}"></div>`:`<textarea data-a="${i}" aria-label="Antwort Aufgabe ${i+1}" placeholder="Deine Lösung mit Rechenweg">${esc(run.ans[i]||'')}</textarea>`}</div>`).join('')}`;
 const tm=$('#tm');const upd=()=>{const s=Math.max(0,k.min*60-Math.floor((Date.now()-run.t0)/1000));tm.textContent=run.done?'':`${Math.floor(s/60)}:${pad(s%60)}`;if(s===0&&!run.done){toast('Die Zeit ist um.');}};
 if(!run.done){upd();tick=setInterval(()=>{if(!tm.isConnected)return clearInterval(tick);upd()},1000)}
 const sum=()=>{const p=Object.values(run.pts).reduce((a,b)=>a+(+b||0),0);const s=$('#sum');if(s)s.textContent=`${p} / ${max} Punkte`;e.res[run.k]={pts:p,at:today()};save(e.id)};
 if(run.done)sum();
 el.oninput=ev=>{const a=ev.target.dataset.a,p=ev.target.dataset.p;if(a!=null)run.ans[a]=ev.target.value;if(p!=null){run.pts[p]=Math.min(k.tasks[p].pt,Math.max(0,+ev.target.value||0));sum()}};
 el.onclick=async ev=>{const b=ev.target.closest('button');if(!b)return;
  if(b.id==='sub'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Wirklich abgeben?';return}run.done=true;
   k.tasks.forEach((t,i)=>{if(t.v!=null&&run.ans[i]&&LF.check(run.ans[i],t.v))run.pts[i]=t.pt});learned();drawRun(e);window.scrollTo(0,0);return}
  if(b.id==='back'){run=null;tKl(e);return}
  if(b.dataset.ai!=null){const i=+b.dataset.ai,t=k.tasks[i],fb=$('#fb'+i);fb.innerHTML=spinner('Wird bewertet …');
   try{const j=await rt.sample.json(`Bewerte die Antwort eines Lernenden (${LV[e.level].name}) auf eine Klausuraufgabe fair wie eine Lehrkraft. Aufgabe: """${t.q}""" Musterlösung: """${t.a}""" Höchstpunktzahl: ${t.pt}. Antwort des Lernenden: """${run.ans[i]||''}""" Antworte nur mit JSON: {"punkte":Zahl,"feedback":"2 bis 4 Sätze: was stimmt, was fehlt, wie man es verbessert"}`,{modelTier:'default'});
    const p=Math.max(0,Math.min(t.pt,+j.punkte||0));run.pts[i]=p;$('#p'+i).value=p;fb.innerHTML=`<div class="out">${esc(j.feedback||'')}</div>`;sum()}
   catch(x){fb.innerHTML='<p class="note">Bewertung gerade nicht möglich.</p>'}}}}
function tTh(e){$('#tab').innerHTML=`<div class="tops">${e.topics.map(t=>`${t.ref?`<a class="top1" href="#thema-${t.ref}">`:'<div class="top1">'}<b>${esc(t.name)}</b><span>${esc(t.inhalt)}</span><span class="st">${'<span class="tag">wichtig</span>'.repeat(t.w>=3?1:0)}${t.ref?'<span class="tag ok">im Lernfix öffnen</span>':''}</span>${t.ref?'</a>':'</div>'}`).join('')}</div>`}

/* ---------- Zugang: Passwörter ---------- */
const enc=new TextEncoder();
async function hashPw(pw,salt,it){const k=await crypto.subtle.importKey('raw',enc.encode(pw),'PBKDF2',false,['deriveBits']);
 const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode(salt),iterations:it,hash:'SHA-256'},k,256);return [...new Uint8Array(bits)].map(b=>b.toString(16).padStart(2,'0')).join('')}
const uname=s=>norm(s).trim().replace(/\s+/g,'.').replace(/[^a-z0-9.]/g,'').slice(0,30);
const rnd=n=>{const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%n};
const WORDS='Apfel Birne Wolke Sonne Tiger Kiwi Mond Stern Fuchs Adler Kugel Pinsel Hafen Insel Kompass Rakete Zebra Lama Brezel Welle Gipfel Anker Feder Kiesel Laterne Mosaik Nebel Orbit Palme Quelle Robbe Segel Tulpe Uhu Vulkan Wal Zirkel Biber Delfin Elch Funke Gletscher Honig Igel Jaguar Kakao Lotus Mango Narwal Otter Pixel'.split(' ');
const genPw=()=>`${WORDS[rnd(WORDS.length)]}-${WORDS[rnd(WORDS.length)]}-${WORDS[rnd(WORDS.length)]}-${10+rnd(90)}`;
const getSession=()=>{try{return JSON.parse(localStorage.getItem('lernfix.session')||'null')}catch(e){return null}};
const setSession=v=>{try{v?localStorage.setItem('lernfix.session',JSON.stringify(v)):localStorage.removeItem('lernfix.session')}catch(e){}};
async function getAcc(u){try{const s=await rt.db.doc('accounts/'+u).get();return s.exists?s.data():null}catch(e){return null}}

/* ---------- Verwaltung ---------- */
/* Zugangsdaten bleiben nur auf dem Gerät des Verwalters (localStorage), damit er sie später kopieren kann.
   Pages-Version: Einladungslinks tragen den Zugang selbst (Name, Salt, Hash) mit ECDSA-Signatur des Verwalters. */
const CKEY='lernfix.admin.zugaenge',SKEY='lernfix.signer';
const getMine=()=>{try{return JSON.parse(localStorage.getItem(CKEY)||'[]')}catch(e){return []}};
const setMine=v=>{try{localStorage.setItem(CKEY,JSON.stringify(v))}catch(e){}};
const appUrl=()=>rt.standalone?location.href.split('#')[0]:CONFIG.url;
const b64u=buf=>btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const unb64u=str=>Uint8Array.from(atob(str.replace(/-/g,'+').replace(/_/g,'/')+'==='.slice((str.length+3)%4)),c=>c.charCodeAt(0));
const ES={name:'ECDSA',namedCurve:'P-256'},SIG={name:'ECDSA',hash:'SHA-256'};
async function unlockSigner(a,pw){if(!a||!a.sk)return;try{const base=await crypto.subtle.importKey('raw',enc.encode(pw),'PBKDF2',false,['deriveKey']);
 const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:enc.encode(a.ks),iterations:a.it||CONFIG.iterations,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']);
 const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv:Uint8Array.from(atob(a.iv),c=>c.charCodeAt(0))},k,Uint8Array.from(atob(a.sk),c=>c.charCodeAt(0)));
 const key=await crypto.subtle.importKey('pkcs8',raw,ES,true,['sign']);localStorage.setItem(SKEY,JSON.stringify(await crypto.subtle.exportKey('jwk',key)))}catch(e){console.warn('Signierschlüssel',e)}}
async function signer(){try{const j=JSON.parse(localStorage.getItem(SKEY)||'null');return j?await crypto.subtle.importKey('jwk',j,ES,false,['sign']):null}catch(e){return null}}
async function inviteLink(m){if(!rt.standalone)return CONFIG.url;const d=mineData(m);const k=await signer();if(!d||!k)return appUrl();
 const payload=b64u(enc.encode(JSON.stringify({u:m.u,...d})));const sig=b64u(await crypto.subtle.sign(SIG,k,enc.encode(payload)));return appUrl()+'#einladung-'+payload+'.'+sig}
async function readInvite(h){try{const [p,sg]=h.split('.');const pub=(window.LF_ACCESS||{}).pub;if(!pub||!p||!sg)return null;
 const key=await crypto.subtle.importKey('jwk',pub,ES,false,['verify']);if(!await crypto.subtle.verify(SIG,key,unb64u(sg),enc.encode(p)))return null;
 const d=JSON.parse(new TextDecoder().decode(unb64u(p)));return d&&d.u&&d.hash?d:null}catch(e){return null}}
const IKEY='lernfix.einladungen';
const getInv=()=>{try{return JSON.parse(localStorage.getItem(IKEY)||'{}')}catch(e){return {}}};
const credText=async m=>`Lernfix: ${await inviteLink(m)}\nBenutzername: ${m.u}\nPasswort: ${m.pw}`;
let accUnsub=null,logUnsub=null,logins={},accs=[];
const blocked={},upl={};
async function checkUploads(){let ch=false;for(const m of getMine()){if(upl[m.u])continue;const j=await ghRaw('zugaenge/'+m.u+'.json');if(j&&j.hash){upl[m.u]=true;ch=true}}if(ch)drawAdmin()}
function drawGh(){const el=$('#ghc');if(!el)return;const t=ghToken();
 el.innerHTML=t?`<h2>GitHub ist verbunden</h2><p class="note">Neue Zugänge werden automatisch gespeichert. Damit kann sich jeder überall nur mit Benutzername und Passwort anmelden.</p><div class="acts"><button class="btn sm alt" id="ghall" type="button">Alle Zugänge hochladen</button><button class="btn sm alt" id="ghoff" type="button">Trennen</button></div>`
 :`<h2>Bisherige Zugänge eintragen</h2><p>Tippe hier und schick Claude den kopierten Text. Dann kommen alle bisherigen Leute auf jedem Gerät nur mit Benutzername und Passwort rein. Passwörter sind darin nicht enthalten.</p><div class="acts" style="margin-bottom:18px"><button class="btn col" style="--c:#1fae6a" id="ghexp" type="button">Alle Zugänge für Claude kopieren</button></div><h2>Einmal GitHub verbinden</h2><p>Dann kann sich jeder auf jedem Gerät nur mit Benutzername und Passwort anmelden, auch ohne Link.</p><ol class="note" style="padding-left:18px;margin:6px 0 12px"><li>Öffne <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">GitHub: neuen Token erstellen</a>.</li><li>Name „Lernfix“, Ablauf nach Wunsch. Bei „Repository access“ <b>Only select repositories</b> und <b>Lernfix</b> wählen.</li><li>Unter „Permissions“ bei <b>Contents</b> „Read and write“ wählen, dann „Generate token“.</li><li>Token kopieren und hier einfügen. Er bleibt nur auf diesem Gerät.</li></ol><form id="ghf" style="display:flex;gap:8px;flex-wrap:wrap"><input id="ght" style="flex:1;min-width:200px" placeholder="github_pat_…" autocomplete="off" aria-label="GitHub-Token"><button class="btn" type="submit">Verbinden</button></form><p class="err" id="gherr"></p>`;
 const f=$('#ghf');if(f)f.onsubmit=async ev=>{ev.preventDefault();const v=$('#ght').value.trim();if(!v)return;
  try{const r=await fetch(`https://api.github.com/repos/${CONFIG.repo}`,{headers:{Authorization:'Bearer '+v,Accept:'application/vnd.github+json'}});const j=r.ok?await r.json():null;
   if(!j||!j.permissions||!j.permissions.push){$('#gherr').textContent='Der Token hat keine Schreibrechte für Lernfix. Bitte Contents auf „Read and write“ stellen.';return}
   localStorage.setItem(GHKEY,v);toast('GitHub verbunden');drawGh();await uploadAll()}catch(x){$('#gherr').textContent='Verbindung ging nicht.'}};
 const ex=$('#ghexp');if(ex)ex.onclick=()=>{const list=getMine().map(m=>{const d=mineData(m);return d?{u:m.u,...d}:null}).filter(Boolean);copy('LERNFIX-ZUGAENGE '+JSON.stringify(list))};const all=$('#ghall');if(all)all.onclick=()=>uploadAll();const off=$('#ghoff');if(off)off.onclick=()=>{localStorage.removeItem(GHKEY);drawGh()}}
async function uploadAll(){let n=0;for(const m of getMine()){const d=mineData(m);if(!d||upl[m.u])continue;try{await ghPut('zugaenge/'+m.u+'.json',d,'Zugang für '+(m.name||m.u));upl[m.u]=true;n++}catch(x){toast('Hochladen ging nicht: '+x.message);break}}if(n)toast(n+' Zugänge hochgeladen');drawAdmin()}
const liveList=()=>rt.standalone?((window.LF_ACCESS||{}).accounts||[]):accs;
const mineData=m=>m.data||(m.line?(()=>{try{const j=JSON.parse(m.line.trim().replace(/,$/,''));const {u,...d}=j;return d}catch(e){return null}})():null);
async function checkBlocked(){if(!rt.standalone)return;let ch=false;for(const m of getMine()){const v=await isBlocked(m.u);if(v!==!!blocked[m.u]){blocked[m.u]=v;ch=true}}if(ch)drawAdmin()}
function vAdmin(){document.title='Lernfix · Verwaltung';
 view.innerHTML=`<div class="head" style="--c:#121527"><div><a class="crumb" href="#start">Start</a><h1>Verwaltung</h1><p>Name eingeben, Link erstellen. Der Zugang steht dann unten in der Liste, dort kopierst du Link und Passwort.</p></div></div>
 ${rt.standalone?`<div class="card" id="ghc" style="margin-bottom:16px"></div>`:''}<div class="card"><div id="nosig"></div><form id="af" class="form2"><div><label class="l" for="an">Name der Person</label><input id="an" required placeholder="z. B. Lena Schmidt" autocomplete="off"></div>
 <div><label class="l" for="au">Benutzername</label><input id="au" placeholder="automatisch" autocomplete="off" autocapitalize="none"></div>
 <div><label class="l" for="ap">Passwort</label><input id="ap" placeholder="automatisch" autocomplete="off" autocapitalize="none"></div>
 <div><button class="btn" type="submit" style="width:100%">Link erstellen</button></div></form><p class="err" id="aerr"></p>
 ${rt.standalone?'<p class="note">Schick der Person den kopierten Link mit Benutzername und Passwort. Wer den Link öffnet und das Passwort eingibt, ist sofort drin. Benutzername und Passwort kannst du selbst festlegen (mindestens 4 Zeichen) oder leer lassen.</p>':'<p class="note">Grün heißt: Die Person hat sich schon angemeldet. Teile den Link über „Teilen“ auf claude.ai. Eingeladene brauchen ein kostenloses claude.ai-Konto.</p>'}</div>
 <section class="blk"><div class="sh"><h2>Zugänge</h2></div><div class="acc" id="acl">${rt.standalone?'':spinner('Lade Zugänge …')}</div></section>${foot()}`;
 if(rt.standalone)signer().then(k=>{if(!k){$('#nosig').innerHTML='<div class="banner" style="margin:0 0 14px">Damit Einladungslinks funktionieren, melde dich bitte einmal ab und mit deinem Passwort wieder an.</div>'}});
 $('#af').onsubmit=async ev=>{ev.preventDefault();const err=$('#aerr');err.textContent='';const name=$('#an').value.trim().slice(0,60);if(!name)return;
  const btn=ev.target.querySelector('button');btn.disabled=true;
  const taken=new Set([...liveList().map(x=>x.u),...getMine().map(x=>x.u)]);const want=uname($('#au').value);const pw=$('#ap').value.trim()||genPw();
  if(pw.length<4){err.textContent='Das Passwort braucht mindestens 4 Zeichen.';btn.disabled=false;return}
  if(want&&(want.length<2||taken.has(want))){err.textContent=want.length<2?'Benutzername zu kurz.':'Diesen Benutzernamen gibt es schon.';btn.disabled=false;return}
  let base=want||uname(name)||'gast';let u=base,i=2;while(!want&&taken.has(u))u=base+(i++);
  const salt=uid()+uid();
  try{const hash=await hashPw(pw,salt,CONFIG.iterations);const acc={name,salt,hash,it:CONFIG.iterations,active:true,created:today()};
   if(!rt.standalone)await rt.db.doc('accounts/'+u).set(acc);
   const data={name,salt,hash,it:CONFIG.iterations,created:today()};setMine([...getMine(),{u,name,pw,created:today(),data}]);
   if(rt.standalone&&ghToken()){try{await ghPut('zugaenge/'+u+'.json',data,'Zugang für '+name);upl[u]=true}catch(x){toast('Hochladen zu GitHub ging nicht: '+x.message)}}
   $('#an').value='';$('#au').value='';$('#ap').value='';drawAdmin();toast('Link für '+name+' erstellt');const row=document.querySelector(`[data-row="${u}"]`);if(row)row.scrollIntoView({behavior:'smooth',block:'center'})}
  catch(x){err.textContent='Speichern ging nicht.'}btn.disabled=false};
 if(rt.standalone){drawGh();drawAdmin();checkBlocked();checkUploads();return}
 if(accUnsub)accUnsub();if(logUnsub)logUnsub();const tm=setTimeout(()=>{const l=$('#acl');if(l&&l.querySelector('.spin'))l.innerHTML='<p class="note">Zugänge konnten nicht geladen werden.</p>'},10000);
 accUnsub=rt.db.collection('accounts').onSnapshot(snap=>{clearTimeout(tm);accs=snap.docs.map(d=>({u:d.id,...d.data()}));drawAdmin()},()=>clearTimeout(tm));
 logUnsub=rt.db.collection('logins').onSnapshot(snap=>{logins={};for(const d of snap.docs)logins[d.id]=d.data();drawAdmin()},()=>{})}
function drawAdmin(){const el=$('#acl');if(!el)return;const live=liveList(),mine=getMine();
 const rows=[...live.map(a=>({...a,live:true,mine:mine.find(m=>m.u===a.u)})),...mine.filter(m=>!live.some(a=>a.u===m.u)).map(m=>({...m,live:false,mine:m}))];
 rows.sort((x,y)=>String(y.created||'').localeCompare(String(x.created||''))||String(x.name||x.u).localeCompare(String(y.name||y.u)));
 const status=a=>{if(rt.standalone){if(a.admin)return '<span class="pill on">Verwaltung</span>';return blocked[a.u]?'<span class="pill off">gesperrt</span>':upl[a.u]?'<span class="pill on">aktiv</span>':'<span class="pill off">nur per Link</span>'}
  if(!a.live)return '<span class="pill off">nicht gespeichert</span>';if(a.active===false)return '<span class="pill off">gesperrt</span>';return logins[a.u]?'<span class="pill on">aktiv</span>':'<span class="pill off">noch nicht angemeldet</span>'};
 el.innerHTML=rows.length?rows.map(a=>`<div class="accrow" data-row="${esc(a.u)}"><div class="who"><b>${esc(a.name||a.u)}</b><small>${esc(a.u)}${a.created?' · erstellt '+fdate(a.created):''}${logins[a.u]&&logins[a.u].at?' · zuletzt da '+fdate(logins[a.u].at):''}</small></div>${status(a)}
  <span class="acts">${a.mine?`<button class="btn sm" data-copy="${esc(a.u)}" type="button">Link und Passwort kopieren</button><button class="btn sm alt" data-show="${esc(a.u)}" type="button">Anzeigen</button>`:''}${rt.standalone&&a.mine?(ghToken()?`<button class="btn sm alt" data-blk="${esc(a.u)}" type="button">${blocked[a.u]?'Entsperren':'Sperren'}</button>`:(blocked[a.u]?`<a class="btn sm alt" href="${esc(ghDel(a.u))}" target="_blank" rel="noopener">Auf GitHub entsperren</a>`:`<a class="btn sm alt" href="${esc(ghBlock(a.u))}" target="_blank" rel="noopener">Auf GitHub sperren</a>`)):''}
  ${!rt.standalone&&a.live?`<button class="btn sm alt" data-pw="${esc(a.u)}" type="button">Neues Passwort</button><button class="btn sm alt" data-lock="${esc(a.u)}" type="button">${a.active===false?'Freigeben':'Sperren'}</button>`:''}${(a.live&&!rt.standalone)||!a.live?`<button class="btn sm alt" data-del="${esc(a.u)}" type="button">${rt.standalone&&!ghToken()?'Aus Liste entfernen':'Löschen'}</button>`:''}</span>
  <div class="cred" data-cred="${esc(a.u)}" hidden style="flex-basis:100%"></div></div>`).join(''):'<div class="empty">Noch keine Zugänge. Gib oben einen Namen ein.</div>';
 el.onclick=async ev=>{const b=ev.target.closest('button');if(!b)return;const u=b.dataset.copy||b.dataset.show||b.dataset.pw||b.dataset.lock||b.dataset.del||b.dataset.blk;const m=getMine().find(x=>x.u===u);
  if(b.dataset.blk){try{b.disabled=true;if(blocked[u])await ghDelete('zugaenge/gesperrt/'+u+'.json','Zugang '+u+' entsperren');else await ghPut('zugaenge/gesperrt/'+u+'.json',{gesperrt:today()},'Zugang '+u+' sperren');blocked[u]=!blocked[u];drawAdmin();toast(blocked[u]?'Gesperrt':'Entsperrt')}catch(x){toast(x.message);b.disabled=false}return}const a=liveList().find(x=>x.u===u);
  try{if(b.dataset.copy)return copy(await credText(m));
   if(b.dataset.show){const c=el.querySelector(`[data-cred="${u}"]`);c.textContent=await credText(m);c.hidden=!c.hidden;b.textContent=c.hidden?'Anzeigen':'Ausblenden';return}
   if(b.dataset.pw){const pw=genPw(),salt=uid()+uid();const hash=await hashPw(pw,salt,CONFIG.iterations);const {u:_u,...rest}=a;await rt.db.doc('accounts/'+u).set({...rest,salt,hash,it:CONFIG.iterations});
    setMine([...getMine().filter(x=>x.u!==u),{u,name:a.name,pw,created:a.created||today()}]);drawAdmin();toast('Neues Passwort erstellt');return}
   if(b.dataset.lock){const {u:_u,...rest}=a;await rt.db.doc('accounts/'+u).set({...rest,active:a.active===false});return}
   if(b.dataset.del){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Wirklich?';return}
    if(!rt.standalone&&a)await rt.db.doc('accounts/'+u).delete();
    if(rt.standalone&&ghToken()){await ghDelete('zugaenge/'+u+'.json','Zugang '+u+' löschen');await ghPut('zugaenge/gesperrt/'+u+'.json',{geloescht:today()},'Zugang '+u+' sperren (Einladungslink ungültig)');delete upl[u]}
    setMine(getMine().filter(x=>x.u!==u));drawAdmin();toast('Gelöscht')}}
  catch(x){toast('Ging nicht: '+(x&&x.message||'Fehler'))}}}
/* ---------- Suche ---------- */
function bindSearch(){const q=$('#q'),hits=$('#hits');
 q.addEventListener('input',()=>{const v=q.value.trim();if(v.length<2){hits.hidden=true;return}const n=norm(v);
  const res=IDX.filter(x=>x.title.includes(n)||x.subj.includes(n)||x.body.includes(n)).sort((a,b)=>(b.title.includes(n)-a.title.includes(n))).slice(0,12);
  hits.innerHTML=res.length?res.map(x=>`<a href="#thema-${x.t.id}" style="--c:${colorOf(x.t.level)}"><span class="dot"></span><span><b>${esc(x.t.t)}</b><small>${esc(LV[x.t.level].name)} · ${esc(SUBJ[x.t.subj].name)}</small></span></a>`).join(''):'<p class="note" style="padding:8px 10px;margin:0">Nichts gefunden. Im Klausur-Feld kannst du jedes Thema eingeben.</p>';hits.hidden=false});
 hits.addEventListener('click',()=>{hits.hidden=true;q.value=''});
 document.addEventListener('click',e=>{if(!e.target.closest('.search'))hits.hidden=true});
 q.addEventListener('keydown',e=>{if(e.key==='Escape'){hits.hidden=true;q.blur()}if(e.key==='Enter'){const a=hits.querySelector('a');if(a){location.hash=a.getAttribute('href').slice(1);hits.hidden=true;q.value=''}}})}

/* Pages-Version: Zugänge aus js/zugang.js, aus geprüften Einladungslinks oder als Datei zugaenge/<name>.json; Sperren per zugaenge/gesperrt/<name>.json */
const GHKEY='lernfix.ghtoken';const ghToken=()=>{try{return localStorage.getItem(GHKEY)||''}catch(e){return ''}};
const GHAPI=p=>`https://api.github.com/repos/${CONFIG.repo}/contents/${p}`;
async function ghRaw(path){try{const r=await fetch(GHAPI(path)+'?ref='+CONFIG.branch+'&t='+Date.now(),{headers:{Accept:'application/vnd.github.raw+json'},cache:'no-store'});if(!r.ok)return null;return await r.json()}catch(e){return null}}
async function ghPut(path,data,msg){const t=ghToken();if(!t)throw new Error('GitHub ist nicht verbunden');const h={Authorization:'Bearer '+t,Accept:'application/vnd.github+json'};
 let sha;const g=await fetch(GHAPI(path)+'?ref='+CONFIG.branch,{headers:h,cache:'no-store'});if(g.ok)sha=(await g.json()).sha;
 const r=await fetch(GHAPI(path),{method:'PUT',headers:h,body:JSON.stringify({message:msg,branch:CONFIG.branch,content:btoa(unescape(encodeURIComponent(JSON.stringify(data,null,1)))),...(sha?{sha}:{})})});if(!r.ok)throw new Error('GitHub antwortet '+r.status)}
async function ghDelete(path,msg){const t=ghToken();if(!t)throw new Error('GitHub ist nicht verbunden');const h={Authorization:'Bearer '+t,Accept:'application/vnd.github+json'};
 const g=await fetch(GHAPI(path)+'?ref='+CONFIG.branch,{headers:h,cache:'no-store'});if(g.status===404)return;if(!g.ok)throw new Error('GitHub antwortet '+g.status);const {sha}=await g.json();
 const r=await fetch(GHAPI(path),{method:'DELETE',headers:h,body:JSON.stringify({message:msg,branch:CONFIG.branch,sha})});if(!r.ok)throw new Error('GitHub antwortet '+r.status)}
async function isBlocked(u){try{const r=await fetch('zugaenge/gesperrt/'+encodeURIComponent(u)+'.json?t='+Date.now(),{cache:'no-store'});if(r.ok&&/json/.test(r.headers.get('content-type')||''))return true}catch(e){}return !!(await ghRaw('zugaenge/gesperrt/'+encodeURIComponent(u)+'.json'))}
async function findLocal(u,allowOffline){const a=((window.LF_ACCESS||{}).accounts||[]).find(x=>x.u===u);if(a)return a;
 let acc=getInv()[u]||null;
 if(!acc){try{const r=await fetch('zugaenge/'+encodeURIComponent(u)+'.json?t='+Date.now(),{cache:'no-store'});if(r.ok&&/json/.test(r.headers.get('content-type')||'')){const j=await r.json();if(j&&j.hash)acc={...j,u}}}catch(e){if(allowOffline&&!navigator.onLine)return {offline:true}}}
 if(!acc){const j=await ghRaw('zugaenge/'+encodeURIComponent(u)+'.json');if(j&&j.hash)acc={...j,u}}
 if(acc&&await isBlocked(u))return {...acc,active:false};return acc}
const ghNew=(path,data,msg)=>`https://github.com/${CONFIG.repo}/new/${CONFIG.branch}?filename=${encodeURIComponent(path)}&value=${encodeURIComponent(JSON.stringify(data,null,1))}&message=${encodeURIComponent(msg)}`;
const ghBlock=u=>ghNew('zugaenge/gesperrt/'+u+'.json',{gesperrt:today()},'Zugang '+u+' sperren');
const ghDel=u=>`https://github.com/${CONFIG.repo}/delete/${CONFIG.branch}/zugaenge/gesperrt/${encodeURIComponent(u)}.json`;
/* ---------- Start der App ---------- */
const gmsg=t=>{$('#gmsg').textContent=t};
function splash(){let seen=false;try{seen=sessionStorage.getItem('lernfix.splash')}catch(e){}if(seen)return;
 const n=rt.account&&rt.account.name?rt.account.name.split(' ')[0]:'';const ex=Object.values(st.exams).filter(e=>diff(today(),e.date)>=0).sort((a,b)=>a.date.localeCompare(b.date))[0];
 const d=document.createElement('div');d.className='splash';d.setAttribute('role','button');d.tabIndex=0;
 d.innerHTML=`<span class="mark big" aria-hidden="true"><i></i><i></i><i></i></span><h1>Hallo${n?' '+esc(n):''}!</h1><p class="sp1">Was kann ich für dich tun?</p>${ex?`<p class="sp2">Noch ${diff(today(),ex.date)} ${diff(today(),ex.date)===1?'Tag':'Tage'} bis ${esc(ex.title)}</p>`:''}<p class="sp3">Tippe irgendwo, um loszulegen</p>`;
 const go=()=>{try{sessionStorage.setItem('lernfix.splash','1')}catch(e){}d.classList.add('out');setTimeout(()=>d.remove(),350);if(location.hash!=='#start')location.hash='start'};
 d.onclick=go;d.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')go()};document.body.append(d);d.focus()}
async function enter(){$('#gate').hidden=true;$('#top').hidden=false;
 if(rt.user&&rt.user.id){try{rt.uid=await rt.user.id()}catch(e){}}
 loadLocal();renderStreak();route();splash();
 if(rt.db&&rt.uid){await loadRemote();renderStreak();if(!document.querySelector('#kt:focus,textarea:focus,input:focus'))route()}
 $('#adminlink').hidden=!rt.owner;$('#logout').hidden=!rt.account;
 $('#logout').onclick=()=>{setSession(null);location.reload()}}
async function boot(){bindSearch();
 if(!rt.claude){rt.standalone=true;fetch('version.txt?'+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(async t=>{const v=parseInt(t);if(v>APPV&&sessionStorage.getItem('lernfix.upd')!==String(v)){sessionStorage.setItem('lernfix.upd',String(v));try{for(const r of await navigator.serviceWorker.getRegistrations())await r.unregister();for(const k of await caches.keys())await caches.delete(k)}catch(e){}location.reload()}}).catch(()=>{});if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update();document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update()})}).catch(()=>{});if(navigator.serviceWorker.controller){let rl=0;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!rl){rl=1;location.reload()}})}
  const list=((window.LF_ACCESS||{}).accounts||[]);if(!list.length)return enter();
  let inv=null;if(location.hash.startsWith('#einladung-')){inv=await readInvite(location.hash.slice(11));history.replaceState(null,'',location.pathname+location.search+'#start');
   if(inv){const all=getInv();const {u:iu,...d}=inv;all[iu]=d;try{localStorage.setItem(IKEY,JSON.stringify(all))}catch(e){}}}
  let s=getSession();if(inv&&s&&s.u!==inv.u){setSession(null);s=null}
  if(s&&s.u){const a=await findLocal(s.u,true);if(a&&a.offline||a&&a.hash===s.h){rt.account={u:s.u,name:a.name||s.u};rt.owner=!!a.admin;return enter()}setSession(null)}
  loginForm(u=>findLocal(u),(a,pw)=>{rt.owner=!!a.admin;if(a.admin)return unlockSigner(a,pw)});
  const pf=$('#ginv');pf.hidden=false;$('#ginvb').onclick=async()=>{const v=$('#ginvt').value.trim();const m=v.match(/einladung-([A-Za-z0-9_\-]+\.[A-Za-z0-9_\-]+)/);const d=m&&await readInvite(m[1]);
   if(!d){$('#gerr').textContent='Dieser Link passt nicht. Kopier ihn bitte komplett aus der Nachricht.';return}const all=getInv();const {u:iu,...dd}=d;all[iu]=dd;try{localStorage.setItem(IKEY,JSON.stringify(all))}catch(e){}
   $('#gu').value=d.u;$('#ginvt').value='';pf.open=false;$('#gerr').textContent='';gmsg('Hallo '+(d.name||d.u)+'! Gib jetzt dein Passwort ein.');$('#gp').focus()};
  if(inv){$('#gu').value=inv.u;gmsg('Hallo '+(inv.name||inv.u)+'! Gib das Passwort ein, das du bekommen hast.');$('#gp').focus()}
  else if(location.hash.length>1&&!s)gmsg('Melde dich mit den Zugangsdaten an, die du bekommen hast.');return}
 const wait=(p,ms)=>Promise.race([Promise.resolve(p).catch(()=>null),new Promise(r=>setTimeout(()=>r(null),ms))]);
 window.claude.use('sample').then(s=>{rt.sample=s;const t=$('#tutor');if(t&&s&&/^#thema-/.test(location.hash))route()}).catch(()=>{});
 window.claude.use('dictation').then(d=>{rt.dict=d;const m=$('#mic');if(m&&d)setupMic(m,$('#kt'))}).catch(()=>{});
 rt.user=await wait(window.claude.use('user'),20000);
 try{rt.owner=rt.user&&rt.user.isOwner?!!(await wait(rt.user.isOwner(),8000)):false}catch(e){rt.owner=false}
 rt.db=await wait(window.claude.use('db'),20000);
 if(rt.owner)return enter();
 if(!rt.db){gmsg('Bitte melde dich bei claude.ai an und öffne den Link danach erneut. Lernfix prüft deinen Zugang über dein claude.ai-Konto.');return}
 const s=getSession();if(s&&s.u){const a=await getAcc(s.u);if(a&&a.active!==false&&a.hash===s.h){rt.account={u:s.u,name:a.name||s.u};markLogin(s.u);return enter()}setSession(null)}
 loginForm(getAcc,a=>markLogin(uname($('#gu').value)))}
function markLogin(u){if(rt.db)rt.db.doc('logins/'+u).set({at:today()}).catch(()=>{})}
function loginForm(lookup,after){gmsg('Melde dich mit den Zugangsdaten an, die du bekommen hast.');const f=$('#gform');f.hidden=false;$('#gu').focus();
 f.onsubmit=async ev=>{ev.preventDefault();const err=$('#gerr');err.textContent='';const btn=f.querySelector('button');btn.disabled=true;
  const u=uname($('#gu').value),pw=$('#gp').value;const a=await lookup(u);
  let ok=false;if(a&&a.active!==false){try{ok=(await hashPw(pw,a.salt,a.it||CONFIG.iterations))===a.hash}catch(x){}}
  btn.disabled=false;if(!ok){err.textContent=a&&a.active===false?'Dieser Zugang ist gesperrt.':!a&&rt.standalone?'Diesen Benutzer kennt die App auf diesem Gerät noch nicht. Öffne einmal deinen Einladungslink oder füge ihn unten ein.':'Benutzername oder Passwort stimmt nicht.';return}
  setSession({u,h:a.hash});rt.account={u,name:a.name||u};if(after)await after(a,pw);enter()}}
boot();
}
