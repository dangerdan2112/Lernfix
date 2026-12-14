/* Lernfix – eigene Unterlagen lokal lesen, anonymisieren und in neue Aufgaben umbauen.
   Alles läuft im Browser. Dateien werden nicht hochgeladen und nicht gespeichert. */
(function(){
const A = window.LFA = {};
const P = arr=>arr[Math.floor(Math.random()*arr.length)];
const VORN = 'Alexander Andreas Anna Anja Anke Annette Antonia Ben Benjamin Bernd Birgit Björn Carina Carsten Christian Christina Christine Claudia Daniel Daniela David Dennis Dieter Dirk Elena Elias Elke Emil Emily Emma Erik Fabian Felix Finn Florian Frank Franziska Frieda Gabriele Georg Gerhard Hanna Hannah Hans Heike Heinz Helga Helmut Hendrik Ines Ingrid Jan Jana Jannik Jens Jessica Jochen Johanna Johannes Jonas Jörg Julia Julian Jürgen Karin Karl Katharina Kathrin Kerstin Kevin Klaus Laura Lea Lena Leon Leonie Lisa Lukas Luca Luis Maik Manfred Manuel Marc Marcel Maria Marie Mario Mark Markus Martin Martina Matthias Max Maximilian Mehmet Melanie Mia Michael Michaela Mila Monika Nadine Nicole Niklas Nils Noah Olaf Oliver Patrick Paul Peter Petra Philipp Ralf Ralph Robert Sabine Sandra Sara Sarah Sascha Sebastian Silke Simon Simone Sophia Sophie Stefan Stefanie Steffen Stephan Susanne Sven Tanja Thomas Tim Timo Tobias Torsten Ulrike Ursula Ute Uwe Vanessa Volker Werner Wolfgang Yannick Yvonne Ali Ahmet Ayşe Fatma Mustafa Murat Emre Elif Zeynep Can Ivan Olga Natalia Dimitri Piotr Anna-Lena Lara Lina Luisa Ella Clara Ida Paula Theo Henry Oskar Anton Mats Ole Tom Jakob Moritz Kai Malte Till Lars Uli Hartmut Rainer Reinhard Rolf Detlef Günter Günther Horst Herbert Walter Willi Kurt Erika Renate Gisela Brigitte Doris Bärbel Sonja Katrin Nina Tina Jasmin Kim Charlotte Marlene Greta Luise Mathilda Amelie'.split(' ');
const AMB = new Set('Mark Max Can Kim Kai Ida Lea Ella Till Ole Mats Elke Uli Ali Paul Will'.split(' '));
const FAKE_W = ['Lina','Mira','Elif','Nora','Greta','Svenja','Frida','Leni','Alma','Ronja','Selin','Tilda','Juna','Pia','Ylva'];
const FAKE_M = ['Jonas','Tarek','Bastian','Ilias','Malik','Okan','Jasper','Ruben','Kian','Mattis','Henrik','Vito','Elias','Aaron','Nikolai'];
const FAKE_V = FAKE_W.concat(FAKE_M);
const isW = v=>/(a|e|ie|in|ine|y|ey|it|ed|ud|ld|th|el)$/i.test(v)&&!/^(Uwe|Ole|Mike|Udo|Rene|Andre|Kai|Jörg|Eckhard|Michael|Daniel|Manuel|Samuel|Raphael|Emanuel|Gabriel|Ismael|Joel|Noel|Mikael|Erik|Henrik|Ludwig|Gerald|Harald|Arnold|Ewald|Oswald|Reinhold|Leopold|Ronald|Donald|Konrad|Bernhard|Gerhard|Reinhard)$/.test(v);
const FAKE_N = ['Lindqvist','Brückner','Hollmann','Severin','Kaltenbach','Albers','Wendland','Ostrowski','Feldmann','Thal','Reinecke','Morawe','Sandor','Vogt','Ehlers','Kranich','Bergfeld','Hesse','Lorenzen','Abel','Kessler','Marquardt','Nowak','Rademacher','Steinbach','Uhland','Weidner','Ziegler','Falk','Graf'];
const FAKE_F1 = ['Nordlicht','Sonnenfeld','Brückenwerk','Alpenblick','Rheinkraft','Weserstahl','Lindenhof','Elbtal','Falkenstein','Seeblick','Ostwind','Kranich','Ahornweg','Silberbach','Fuchsbau','Rotbuche','Wolkenweit','Sternwarte','Bergquell','Eichenhain'];
const FAKE_F2 = ['Metallbau','Logistik','Maschinenbau','Handel','Technik','Elektro','Systeme','Werkzeugbau','Antriebe','Bürobedarf','Haustechnik','Kunststoffe','Montage','Automation','Holzbau'];
const ORTE = ['Lindenau','Birkenfelde','Hohenwald','Seestadt','Mühlbach','Steinau','Waldheim','Eichstedt','Rosenhain','Talheim'];
const STR = ['Ahornweg','Lindenstraße','Am Mühlbach','Birkenallee','Gartenweg','Sonnenring','Feldstraße','Kastanienplatz','Uferweg','Bergstraße'];
const RF = '(?:GmbH\\s*&\\s*Co\\.?\\s*KG|GmbH|gGmbH|AG|KGaA|KG|OHG|GbR|UG(?:\\s*\\(haftungsbeschränkt\\))?|e\\.\\s?K\\.|e\\.\\s?V\\.|SE|Ltd\\.?|Inc\\.?|mbH)';
const UP = '[A-ZÄÖÜ][A-Za-zÄÖÜäöüß\\-]+';
const esc = s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');

/* ---------- Dateien lesen ---------- */
async function pdfjs(){if(window.pdfjsLib)return window.pdfjsLib;const b='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
 const ld=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)});
 await ld(b+'pdf.min.js');window.pdfjsLib.GlobalWorkerOptions.workerSrc=b+'pdf.worker.min.js';return window.pdfjsLib}
async function inflate(u8){const ds=new DecompressionStream('deflate-raw');const s=new Blob([u8]).stream().pipeThrough(ds);return new Uint8Array(await new Response(s).arrayBuffer())}
async function unzipFile(buf,name){const u=new Uint8Array(buf),dv=new DataView(buf);let e=u.length-22;while(e>=0&&dv.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw new Error('zip');
 let p=dv.getUint32(e+16,true);const n=dv.getUint16(e+10,true);const dec=new TextDecoder();
 for(let i=0;i<n;i++){const m=dv.getUint16(p+10,true),cs=dv.getUint32(p+20,true),fl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),off=dv.getUint32(p+42,true);const fn=dec.decode(u.subarray(p+46,p+46+fl));
  if(fn===name){const lfl=dv.getUint16(off+26,true),lxl=dv.getUint16(off+28,true);const data=u.subarray(off+30+lfl+lxl,off+30+lfl+lxl+cs);return dec.decode(m===0?data:await inflate(data))}
  p+=46+fl+xl+cl}return ''}
A.read=async function(file){const n=file.name.toLowerCase();
 if(/\.pdf$/.test(n)||file.type==='application/pdf'){const lib=await pdfjs();const doc=await lib.getDocument({data:await file.arrayBuffer()}).promise;let t='';
  for(let i=1;i<=Math.min(doc.numPages,60);i++){const pg=await doc.getPage(i);const c=await pg.getTextContent();let last=null;
   for(const it of c.items){const y=it.transform?it.transform[5]:0;if(last!==null&&Math.abs(y-last)>2)t+='\n';else if(t&&!t.endsWith(' ')&&!t.endsWith('\n'))t+=' ';t+=it.str;last=y}t+='\n\n'}
  doc.destroy&&doc.destroy();return {text:t,scan:t.replace(/\s/g,'').length<80*Math.min(doc.numPages,60)/4}}
 if(/\.docx$/.test(n)){const x=await unzipFile(await file.arrayBuffer(),'word/document.xml');
  return {text:x.replace(/<w:tab\/>/g,'\t').replace(/<\/w:p>/g,'\n').replace(/<w:br\/>/g,'\n').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'"),scan:false}}
 if(/\.(odt)$/.test(n)){const x=await unzipFile(await file.arrayBuffer(),'content.xml');return {text:x.replace(/<\/text:p>/g,'\n').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&'),scan:false}}
 if(/^image\//.test(file.type))return {text:'',scan:true};
 return {text:await file.text(),scan:false}};

/* ---------- Anonymisieren ---------- */
A.anonymize=function(text,extra){const map=new Map(),cnt={person:0,firma:0,kontakt:0,ort:0,extra:0};let usedV=0,usedN=0,usedF=0;
 let uw=0,um=0;const fv=w=>w?FAKE_W[(uw++)%FAKE_W.length]:FAKE_M[(um++)%FAKE_M.length];
 const fakeName=(w)=>fv(w===undefined?Math.random()<.5:w)+' '+FAKE_N[(usedN++)%FAKE_N.length];
 const fakeLast=()=>FAKE_N[(usedN++)%FAKE_N.length];
 const fakeFirm=()=>FAKE_F1[(usedF)%FAKE_F1.length]+' '+FAKE_F2[(usedF++*7)%FAKE_F2.length];
 const vals=[];const rep=(orig,make,kind)=>{const key=kind+':'+orig;if(!map.has(key)){vals.push(make());map.set(key,'\u0001'+(vals.length-1)+'\u0002');cnt[kind]++}return map.get(key)};
 const ART=/^((?:Der|Die|Das|Den|Dem|Des|Bei|Von|Für|Mit|Und|Ein|Eine|Einer|Im|Am|Zur|Zum|An|Auf|Aus|Laut|Gegen|Durch|Ohne|Unter|Nach|Wie|Seit)\s+)/;
 let t=text;
 // Kontaktdaten
 t=t.replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g,()=>{cnt.kontakt++;return 'kontakt@beispiel.de'});
 t=t.replace(/\b(?:https?:\/\/|www\.)\S+/g,()=>{cnt.kontakt++;return 'www.beispiel.de'});
 t=t.replace(/\bDE\d{2}(?:\s?\d{4}){4}\s?\d{2}\b/g,()=>{cnt.kontakt++;return 'DE00 0000 0000 0000 0000 00'});
 t=t.replace(/(\+49|\b0)[\d\s\/()-]{6,}\d/g,m=>{if(m.replace(/\D/g,'').length<7)return m;cnt.kontakt++;return '0123 456789'});
 t=t.replace(new RegExp('\\b('+UP+'(?:straße|strasse|str\\.|weg|platz|allee|gasse|ring|damm|ufer|chaussee))\\s+\\d+\\s?[a-z]?\\b','g'),m=>rep(m,()=>P(STR)+' '+(1+Math.floor(Math.random()*90)),'ort'));
 t=t.replace(new RegExp('\\b(\\d{5})\\s+('+UP+')','g'),(m,plz,ort)=>rep(m,()=>'1'+String(Math.floor(Math.random()*9000)+1000)+' '+P(ORTE),'ort'));
 t=t.replace(/\b(geb(?:oren|\.)?\s*(?:am)?\s*)\d{1,2}\.\s?\d{1,2}\.\s?\d{2,4}/gi,(m,p)=>{cnt.person++;return p+'01.01.2000'});
 // Firmen
 t=t.replace(new RegExp('((?:'+UP+'|&|und|\\+)(?:\\s+(?:'+UP+'|&|und|\\+)){0,3})\\s+'+RF+'(?![A-Za-zäöü])','g'),(m)=>{let pre='';while(ART.test(m)){const a=m.match(ART)[1];pre+=a;m=m.slice(a.length)}const rf=m.match(new RegExp(RF+'$'));return pre+rep(m,()=>fakeFirm()+' '+(rf?rf[0]:'GmbH'),'firma')});
 t=t.replace(new RegExp('\\b(Firma|Fa\\.|Unternehmen|Betrieb|Autohaus|Bäckerei|Metzgerei|Schreinerei|Tischlerei|Spedition|Hotel)\\s+('+UP+'(?:\\s+'+UP+')?)','g'),(m,w,n)=>w+' '+rep(n,/^(Firma|Fa\.|Unternehmen|Betrieb)$/.test(w)?fakeFirm:fakeLast,'firma'));
 // Personen
 t=t.replace(new RegExp('\\b(Herrn?|Frau|Hr\\.|Fr\\.)\\s+((?:Dr\\.|Prof\\.)\\s+)?('+UP+'(?:\\s+'+UP+')?)','g'),(m,anr,tit,name)=>{const parts=name.split(/\s+/);const full=parts.length>1&&VORN.includes(parts[0]);const w=/^(Frau|Fr\.)/.test(anr);return anr+' '+(tit||'')+rep(name,full?()=>fakeName(w):fakeLast,'person')});
 t=t.replace(new RegExp('\\b(Name|Mitarbeiter(?:in)?|Bewerber(?:in)?|Auszubildende[rn]?|Azubi|Ansprechpartner(?:in)?|Vorgesetzte[rn]?|Kunde|Kundin|Inhaber(?:in)?|Geschäftsführer(?:in)?|Ausbilder(?:in)?|Schüler(?:in)?|Lehrer(?:in)?|Verfasser(?:in)?|Unterschrift)\\s*:\\s*('+UP+'(?:\\s+'+UP+'){0,2})','g'),(m,lab,name)=>lab+': '+rep(name,name.includes(' ')?()=>fakeName(isW(name.split(/\s+/)[0])):fakeLast,'person'));
 const vre=new RegExp('\\b('+VORN.map(esc).join('|')+')(\\s+(?:von\\s+|van\\s+|de\\s+)?'+UP+')?\\b','g');
 t=t.replace(vre,(m,v,n)=>{if(n&&/^\s+(und|oder|ist|hat|war|wird|soll|muss|kann|GmbH|AG)$/.test(n))n='';if(!n&&AMB.has(v))return m;return n?rep(m,()=>fakeName(isW(v)),'person'):rep(v,()=>fv(isW(v)),'person')});
 t=t.replace(/(Mit freundlichen Grüßen|Viele Grüße|Beste Grüße|Freundliche Grüße)\s*\n\s*([^\n]{2,40})/g,(m,g,n)=>/\d/.test(n)?m:g+'\n'+rep(n.trim(),()=>fakeName(isW(n.trim().split(/\s+/)[0])),'person'));
 // Zusätzliche Wörter des Nutzers
 for(const w of (extra||'').split(/[,;\n]/).map(s=>s.trim()).filter(s=>s.length>1)){const re=new RegExp(esc(w),'gi');if(re.test(t)){t=t.replace(re,()=>rep(w.toLowerCase(),()=>/\b(GmbH|AG|KG)\b/i.test(w)?fakeFirm():w.includes(' ')?fakeName(isW(w.split(/\s+/)[0])):fakeLast(),'extra'))}}
 t=t.replace(/\u0001(\d+)\u0002/g,(m,i)=>vals[+i]);
 return {text:t,count:cnt,total:Object.values(cnt).reduce((a,b)=>a+b,0)}};

/* ---------- Aufgaben finden und mit neuen Zahlen versehen ---------- */
A.tasks=function(text){const clean=text.replace(/\r/g,'').replace(/[ \t]+/g,' ');
 let parts=clean.split(/\n(?=\s*(?:Aufgabe|Übung|Frage|Fall|Situation)\s*\d*[.:)]?\s)|\n(?=\s*\d{1,2}[.)]\s+[A-ZÄÖÜ])/i).map(s=>s.trim()).filter(s=>s.length>40);
 if(parts.length<2)parts=clean.split(/\n\s*\n/).map(s=>s.trim()).filter(s=>s.length>60);
 return parts.slice(0,40).map(s=>s.length>1600?s.slice(0,1600)+' …':s)};
A.vary=function(task){const seen=new Map();
 return task.replace(/(\d{1,3}(?:\.\d{3})+|\d+)(,\d+)?(\s*(?:%|€|EUR|Euro|Stück|Stk\.?|kg|t|m|mm|cm|km|h|Std\.?|Stunden|min|Minuten|Mitarbeite\w*|Personen|Beschäftigte\w*|Stellen|Aufträge|Teile|Liter|l)?)/g,(m,int,dec,unit,off,all)=>{
  const before=all.slice(Math.max(0,off-20),off),after=all.slice(off+m.length,off+m.length+14);if(/(Aufgabe|Übung|§|Nr\.|Abs\.|Art\.|Seite|Klasse|Tel\.?|Fax)\s*$/i.test(before)||/(Tel\.?|Fax|DE\d\d)[\d\s]*$/.test(before)||/(^|\n)\s*$/.test(before)&&/^[.)]/.test(after))return m;
  if(!unit.trim()&&(/^\s*(Wochen|Monat|Monate|Jahre?|Tage?|Werktage|Uhr)\b/.test(after)||/^\d{5}$/.test(int)))return m;
  const v=parseFloat(int.replace(/\./g,'')+(dec?dec.replace(',','.'):''));if(!isFinite(v))return m;
  if(!dec&&v>=1900&&v<=2100&&!unit.trim())return m;if(/^\s*\.\s*\d/.test(all.slice(off+m.length,off+m.length+3)))return m;
  if(v<=1&&!dec)return m;if(/^\s*%/.test(unit)&&v>100)return m;
  const key=m;if(seen.has(key))return seen.get(key);
  let nv=v*(0.7+Math.random()*0.65);if(/%/.test(unit))nv=Math.min(99,Math.max(1,Math.round(nv)));
  else if(!dec)nv=v>=1000?Math.round(nv/50)*50:v>=100?Math.round(nv/5)*5:Math.max(2,Math.round(nv));
  else nv=Math.round(nv*100)/100;if(nv===v)nv=dec?v+0.5:v+1;
  const out=(dec?nv.toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2}):nv.toLocaleString('de-DE'))+unit;seen.set(key,out);return out})};
})();
