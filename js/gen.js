/* Lernfix – Aufgaben-Generatoren: erzeugen unendlich viele Rechenaufgaben mit Lösungsweg.
   Rückgabe: {q: Aufgabe, a: Lösung als Text, v: Zahl(en) zum Prüfen oder null, u: Einheit, s: Rechenweg} */
(function(){
const LF = window.LF;
const R = (a,b,st=1)=>{const n=Math.floor((b-a)/st);return +(a+st*Math.floor(Math.random()*(n+1))).toFixed(6)};
const P = arr=>arr[Math.floor(Math.random()*arr.length)];
const f = (x,d=2)=>{const r=Math.round(x*10**d)/10**d;return r.toLocaleString('de-DE',{maximumFractionDigits:d})};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const frac=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;if(d<0){n=-n;d=-d}return d===1?String(n):n+'/'+d};
const rad=d=>d*Math.PI/180;
const G = LF.gen = {};

G.plusminus=()=>{const a=R(12,89),b=R(5,a>50?49:89-a);const plus=Math.random()<.5||a<b;
 if(plus){const c=a+b;return {q:`${a} + ${b} = ?`,a:String(c),v:c,u:'',s:`${a} + ${b - b%10} = ${a + b - b%10}, dann + ${b%10} = ${c}`}}
 const c=a-b;return {q:`${a} − ${b} = ?`,a:String(c),v:c,u:'',s:`${a} − ${b - b%10} = ${a - b + b%10}, dann − ${b%10} = ${c}`}};
G.einmaleins=()=>{const a=R(2,10),b=R(2,10);if(Math.random()<.5)return {q:`${a} · ${b} = ?`,a:String(a*b),v:a*b,u:'',s:`${a} · ${b} = ${a*b}`};
 return {q:`${a*b} : ${a} = ?`,a:String(b),v:b,u:'',s:`weil ${a} · ${b} = ${a*b}`}};
G.schriftlich=()=>{const t=P(['+','−','·']);
 if(t==='·'){const a=R(112,989),b=R(12,49),c=a*b;return {q:`${a} · ${b} = ?`,a:String(c),v:c,u:'',s:`${a} · ${Math.floor(b/10)*10} = ${a*Math.floor(b/10)*10}\n${a} · ${b%10} = ${a*(b%10)}\nzusammen ${c}`}}
 const a=R(300,9999),b=R(100,a-1),c=t==='+'?a+b:a-b;return {q:`${a} ${t} ${b} = ?`,a:String(c),v:c,u:'',s:`Stellengerecht untereinander schreiben, Überträge beachten: ${c}`}};
G.bruch=()=>{const a=R(1,5),b=R(2,9),c=R(1,5),d=R(2,9);const op=P(['+','·']);
 if(op==='+'){const n=a*d+c*b,m=b*d;return {q:`${a}/${b} + ${c}/${d} = ?  (gekürzt)`,a:frac(n,m),v:n/m,u:'',s:`Hauptnenner ${b}·${d} = ${m}\n${a*d}/${m} + ${c*b}/${m} = ${n}/${m} = ${frac(n,m)}`}}
 const n=a*c,m=b*d;return {q:`${a}/${b} · ${c}/${d} = ?  (gekürzt)`,a:frac(n,m),v:n/m,u:'',s:`Zähler · Zähler, Nenner · Nenner: ${n}/${m} = ${frac(n,m)}`}};
G.prozent=()=>{const t=P(['W','G','p']);const G0=R(80,2400,20),p=P([5,8,10,12,15,19,20,25,30,40]);const W=G0*p/100;
 if(t==='W')return {q:`Wie viel sind ${p} % von ${f(G0)} €?`,a:f(W)+' €',v:W,u:'€',s:`W = G · p / 100 = ${f(G0)} · ${p} / 100 = ${f(W)} €`};
 if(t==='G')return {q:`${p} % entsprechen ${f(W)} €. Wie groß ist der Grundwert?`,a:f(G0)+' €',v:G0,u:'€',s:`G = W · 100 / p = ${f(W)} · 100 / ${p} = ${f(G0)} €`};
 return {q:`${f(W)} € von ${f(G0)} € sind wie viel Prozent?`,a:p+' %',v:p,u:'%',s:`p = W / G · 100 = ${f(W)} / ${f(G0)} · 100 = ${p} %`}};
G.lingl=()=>{const x=R(-9,12),a=P([2,3,4,5,6,7]),b=R(-15,20),c=a*x+b;
 return {q:`Löse: ${a}x ${b<0?'−':'+'} ${Math.abs(b)} = ${c}`,a:'x = '+x,v:x,u:'',s:`${a}x = ${c} ${b<0?'+':'−'} ${Math.abs(b)} = ${c-b}\nx = ${c-b} : ${a} = ${x}`}};
G.pq=()=>{const x1=R(-8,8),x2=R(-8,8),p=-(x1+x2),q=x1*x2;const ps=p===0?'':(p>0?` + ${p}x`:` − ${-p}x`),qs=q===0?'':(q>0?` + ${q}`:` − ${-q}`);
 const lo=Math.min(x1,x2),hi=Math.max(x1,x2);
 return {q:`Löse: x²${ps}${qs} = 0  (Lösungen mit Semikolon trennen)`,a:lo===hi?`x = ${lo}`:`x₁ = ${lo}; x₂ = ${hi}`,v:lo===hi?[lo]:[lo,hi],u:'',s:`p = ${p}, q = ${q}\nx = ${f(-p/2)} ± √(${f((p/2)**2)} − ${q}) = ${f(-p/2)} ± ${f(Math.sqrt((p/2)**2-q))}`}};
G.pyth=()=>{const tr=P([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15]]),k=P([1,2,3]);const [a,b,c]=tr.map(x=>x*k);
 if(Math.random()<.5)return {q:`Rechtwinkliges Dreieck: a = ${a} cm, b = ${b} cm. Wie lang ist c?`,a:c+' cm',v:c,u:'cm',s:`c = √(${a}² + ${b}²) = √${a*a+b*b} = ${c} cm`};
 return {q:`Rechtwinkliges Dreieck: c = ${c} cm, a = ${a} cm. Wie lang ist b?`,a:b+' cm',v:b,u:'cm',s:`b = √(${c}² − ${a}²) = √${c*c-a*a} = ${b} cm`}};
G.trigo=()=>{const c=R(5,20),al=P([20,25,30,35,40,50,55,60]);const a=c*Math.sin(rad(al));
 return {q:`Hypotenuse c = ${c} cm, Winkel α = ${al}°. Wie lang ist die Gegenkathete a?`,a:f(a)+' cm',v:a,u:'cm',s:`a = c · sin α = ${c} · sin ${al}° = ${f(a)} cm`}};
G.ableitung=()=>{const a=R(1,6),n=R(2,5),b=R(-9,9),x0=R(-3,3);const d=a*n*x0**(n-1)+b;
 return {q:`f(x) = ${a}x^${n} ${b<0?'−':'+'} ${Math.abs(b)}x. Berechne f′(${x0}).`,a:String(d),v:d,u:'',s:`f′(x) = ${a*n}x^${n-1} ${b<0?'−':'+'} ${Math.abs(b)}\nf′(${x0}) = ${a*n} · ${x0}^${n-1} ${b<0?'−':'+'} ${Math.abs(b)} = ${d}`}};
G.integral=()=>{const a=R(1,6),n=R(1,3),u=R(1,4);const v=a*u**(n+1)/(n+1);
 return {q:`Berechne ∫ von 0 bis ${u} von ${a}x^${n} dx.`,a:f(v,3),v,u:'',s:`F(x) = ${a}/${n+1} · x^${n+1}\nF(${u}) − F(0) = ${a}/${n+1} · ${u**(n+1)} = ${f(v,3)}`}};
G.vektor=()=>{const a=[R(-5,5),R(-5,5),R(-5,5)],b=[R(-5,5),R(-5,5),R(-5,5)];const s=a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 return {q:`Skalarprodukt von a = (${a.join('|')}) und b = (${b.join('|')})?`,a:String(s),v:s,u:'',s:`${a[0]}·${b[0]} + ${a[1]}·${b[1]} + ${a[2]}·${b[2]} = ${s}${s===0?' → orthogonal':''}`}};
G.binom=()=>{const n=R(5,12),k=R(0,Math.min(n,5)),p=P([.1,.2,.25,.3,.5]);let c=1;for(let i=0;i<k;i++)c=c*(n-i)/(i+1);const v=c*p**k*(1-p)**(n-k);
 return {q:`X ist binomialverteilt mit n = ${n}, p = ${f(p)}. Berechne P(X = ${k}) auf 4 Stellen.`,a:f(v,4),v,u:'',s:`(${n} über ${k}) = ${c}\nP = ${c} · ${f(p)}^${k} · ${f(1-p)}^${n-k} = ${f(v,4)}`}};
G.kinematik=()=>{const a=R(0.5,4,0.5),t=R(2,12);const v=a*t,s=a*t*t/2;
 return P([{q:`Ein Körper beschleunigt aus dem Stand ${t} s lang mit ${f(a)} m/s². Welche Geschwindigkeit erreicht er?`,a:f(v)+' m/s',v,u:'m/s',s:`v = a · t = ${f(a)} · ${t} = ${f(v)} m/s`},
 {q:`Ein Körper beschleunigt aus dem Stand ${t} s lang mit ${f(a)} m/s². Welchen Weg legt er zurück?`,a:f(s)+' m',v:s,u:'m',s:`s = ½ · a · t² = 0,5 · ${f(a)} · ${t}² = ${f(s)} m`}])};
G.ohm=()=>{const R0=P([4,6,8,10,12,15,20,22,47,100]),I=R(0.5,6,0.5),U=R0*I;const t=P(['U','I','R']);
 if(t==='U')return {q:`R = ${R0} Ω, I = ${f(I)} A. Wie groß ist U?`,a:f(U)+' V',v:U,u:'V',s:`U = R · I = ${R0} · ${f(I)} = ${f(U)} V`};
 if(t==='I')return {q:`U = ${f(U)} V, R = ${R0} Ω. Wie groß ist I?`,a:f(I)+' A',v:I,u:'A',s:`I = U / R = ${f(U)} / ${R0} = ${f(I)} A`};
 return {q:`U = ${f(U)} V, I = ${f(I)} A. Wie groß ist R?`,a:R0+' Ω',v:R0,u:'Ω',s:`R = U / I = ${f(U)} / ${f(I)} = ${R0} Ω`}};

/* Technische Mechanik */
G.kraft=()=>{if(Math.random()<.5){const F=R(200,5000,50),al=P([15,20,30,35,40,45,50,60,70]);const Fx=F*Math.cos(rad(al)),Fy=F*Math.sin(rad(al));
  return {q:`Eine Kraft F = ${F} N wirkt unter α = ${al}° zur x-Achse. Berechne F_x und F_y (mit Semikolon trennen).`,a:`F_x = ${f(Fx,1)} N; F_y = ${f(Fy,1)} N`,v:[Fx,Fy],u:'N',s:`F_x = F · cos α = ${F} · cos ${al}° = ${f(Fx,1)} N\nF_y = F · sin α = ${F} · sin ${al}° = ${f(Fy,1)} N`}}
 const F1=R(100,900,10),F2=R(100,900,10),a1=P([0,10,20,30]),a2=P([60,75,90,110,120,135]);
 const X=F1*Math.cos(rad(a1))+F2*Math.cos(rad(a2)),Y=F1*Math.sin(rad(a1))+F2*Math.sin(rad(a2));const Fr=Math.hypot(X,Y),ar=Math.atan2(Y,X)*180/Math.PI;
 return {q:`Zentrales Kräftesystem: F₁ = ${F1} N unter ${a1}°, F₂ = ${F2} N unter ${a2}° (zur x-Achse). Betrag der Resultierenden?`,a:`F_R = ${f(Fr,1)} N unter ${f(ar,1)}°`,v:Fr,u:'N',s:`ΣF_x = ${F1}·cos ${a1}° + ${F2}·cos ${a2}° = ${f(X,1)} N\nΣF_y = ${F1}·sin ${a1}° + ${F2}·sin ${a2}° = ${f(Y,1)} N\nF_R = √(ΣF_x² + ΣF_y²) = ${f(Fr,1)} N\nα_R = arctan(ΣF_y/ΣF_x) = ${f(ar,1)}°`}};
G.hebel=()=>{const F1=R(50,800,10),l1=R(0.1,1.5,0.05),l2=R(0.1,1.5,0.05);const F2=F1*l1/l2;
 return {q:`Zweiseitiger Hebel im Gleichgewicht: F₁ = ${F1} N wirkt im Abstand ${f(l1)} m vom Drehpunkt. Welche Kraft F₂ ist im Abstand ${f(l2)} m nötig?`,a:f(F2,1)+' N',v:F2,u:'N',s:`ΣM = 0: F₁ · l₁ = F₂ · l₂\nF₂ = ${F1} · ${f(l1)} / ${f(l2)} = ${f(F2,1)} N`}};
G.balken=()=>{const l=R(2,10,0.5),a=R(0.5,l-0.5,0.5),F=R(2,50,1),b=l-a;const A=F*b/l,B=F*a/l,M=F*a*b/l;const t=P(['A','B','M']);
 const base=`Einfeldträger (Festlager A links, Loslager B rechts), l = ${f(l)} m, Einzellast F = ${F} kN im Abstand a = ${f(a)} m von A.`;
 const s=`ΣM_A = 0: F_B · l − F · a = 0 → F_B = ${F} · ${f(a)} / ${f(l)} = ${f(B)} kN\nΣF_y = 0: F_A = F − F_B = ${f(A)} kN\nM_max = F_A · a = ${f(M)} kNm`;
 if(t==='A')return {q:base+' Wie groß ist F_A?',a:f(A)+' kN',v:A,u:'kN',s};
 if(t==='B')return {q:base+' Wie groß ist F_B?',a:f(B)+' kN',v:B,u:'kN',s};
 return {q:base+' Wie groß ist das maximale Biegemoment?',a:f(M)+' kNm',v:M,u:'kNm',s}};
G.schwerpunkt=()=>{const b1=R(20,80,5),h1=R(10,30,5),b2=R(10,30,5),h2=R(20,80,5);
 // T-Profil: Steg unten (b2 x h2) mittig, Gurt oben (b1 x h1)
 const A1=b1*h1,y1=h2+h1/2,A2=b2*h2,y2=h2/2;const ys=(A1*y1+A2*y2)/(A1+A2);
 return {q:`T-Querschnitt: Steg ${b2} × ${h2} mm (unten, mittig), darauf Gurt ${b1} × ${h1} mm. Wie hoch liegt der Schwerpunkt über der Unterkante?`,a:f(ys,1)+' mm',v:ys,u:'mm',s:`A₁ (Gurt) = ${A1} mm², y₁ = ${f(y1,1)} mm\nA₂ (Steg) = ${A2} mm², y₂ = ${f(y2,1)} mm\ny_S = (A₁·y₁ + A₂·y₂) / (A₁ + A₂) = ${f(ys,1)} mm`}};
G.reibung=()=>{if(Math.random()<.5){const m=R(10,500,10),mu=P([0.1,0.12,0.15,0.2,0.3,0.4,0.5]);const FR=m*9.81*mu;
  return {q:`Eine Kiste (m = ${m} kg) wird auf waagerechtem Boden gleichförmig geschoben, μ = ${f(mu)}. Welche Kraft ist nötig?`,a:f(FR,1)+' N',v:FR,u:'N',s:`F_N = m · g = ${m} · 9,81 = ${f(m*9.81,1)} N\nF = F_R = μ · F_N = ${f(FR,1)} N`}}
 const F2=R(100,1000,50),mu=P([0.1,0.15,0.2,0.25,0.3]),w=P([90,180,270,360,450,540]);const F1=F2*Math.exp(mu*rad(w));
 return {q:`Seilreibung: Ein Seil ist ${w}° um einen Poller geschlungen (μ = ${f(mu)}). Auf der losen Seite wird mit ${F2} N gehalten. Welche Kraft kann auf der Lastseite maximal wirken?`,a:f(F1,0)+' N',v:F1,u:'N',s:`α = ${w}° = ${f(rad(w),3)} rad\nF₁ = F₂ · e^(μ·α) = ${F2} · e^(${f(mu)}·${f(rad(w),3)}) = ${f(F1,0)} N`}};
G.zug=()=>{const d=P([8,10,12,16,20,24,30]),F=R(5,80,1);const A=Math.PI*d*d/4,s=F*1000/A;
 if(Math.random()<.6)return {q:`Ein Rundstab d = ${d} mm wird mit F = ${F} kN auf Zug belastet. Wie groß ist die Zugspannung?`,a:f(s,1)+' N/mm²',v:s,u:'N/mm²',s:`A = π · d² / 4 = ${f(A,1)} mm²\nσ = F / A = ${F*1000} N / ${f(A,1)} mm² = ${f(s,1)} N/mm²`};
 const l=R(500,3000,100),E=210000;const dl=F*1000*l/(E*A);
 return {q:`Stahlstab d = ${d} mm, l₀ = ${l} mm, F = ${F} kN (E = 210.000 N/mm²). Wie groß ist die Verlängerung Δl?`,a:f(dl,3)+' mm',v:dl,u:'mm',s:`A = ${f(A,1)} mm²\nΔl = F · l₀ / (E · A) = ${F*1000} · ${l} / (210000 · ${f(A,1)}) = ${f(dl,3)} mm`}};
G.biegung=()=>{const b=R(10,60,5),h=R(20,120,10),F=R(1,20,0.5),l=R(200,2000,100);const W=b*h*h/6,M=F*1000*l,s=M/W;
 return {q:`Kragträger (einseitig eingespannt), Länge ${l} mm, Last am freien Ende F = ${f(F)} kN, Rechteckquerschnitt b = ${b} mm, h = ${h} mm (hochkant). Maximale Biegespannung?`,a:f(s,2)+' N/mm²',v:s,u:'N/mm²',s:`M_b,max = F · l = ${F*1000} N · ${l} mm = ${f(M,0)} Nmm\nW = b · h² / 6 = ${f(W,0)} mm³\nσ_b = M_b / W = ${f(s,2)} N/mm²`}};
G.torsion=()=>{const P0=P([1.5,2.2,4,5.5,7.5,11,15,18.5,22,30]),n=P([700,960,1450,2900]),tz=P([30,40,50,60]);const M=9550*P0/n;const d=Math.cbrt(16*M*1000/(Math.PI*tz));
 if(Math.random()<.5)return {q:`Ein Motor gibt ${f(P0)} kW bei ${n} 1/min ab. Welches Drehmoment liegt an der Welle?`,a:f(M,1)+' Nm',v:M,u:'Nm',s:`M = 9550 · P / n = 9550 · ${f(P0)} / ${n} = ${f(M,1)} Nm`};
 return {q:`Welle für ${f(P0)} kW bei ${n} 1/min, τ_t,zul = ${tz} N/mm². Mindestdurchmesser (Vollwelle)?`,a:f(d,1)+' mm',v:d,u:'mm',s:`M = 9550 · ${f(P0)} / ${n} = ${f(M,1)} Nm = ${f(M*1000,0)} Nmm\nd = ∛(16 · M / (π · τ_zul)) = ${f(d,1)} mm`}};
G.euler=()=>{const d=P([20,25,30,40,50]),l=R(800,3000,100);const fall=P([['beidseitig gelenkig',1],['einseitig eingespannt, oben frei',2],['beidseitig eingespannt',0.5]]);const sk=fall[1]*l,I=Math.PI*d**4/64,E=210000;const F=Math.PI**2*E*I/sk**2;
 return {q:`Stahlstab d = ${d} mm, l = ${l} mm, ${fall[0]}. Knickkraft nach Euler (E = 210.000 N/mm²)?`,a:f(F/1000,2)+' kN',v:F/1000,u:'kN',s:`s_k = ${f(fall[1])} · l = ${f(sk,0)} mm\nI = π · d⁴ / 64 = ${f(I,0)} mm⁴\nF_K = π² · E · I / s_k² = ${f(F,0)} N = ${f(F/1000,2)} kN`}};
G.leistung=()=>{const m=R(100,2000,50),h=R(2,20),t=R(4,40);const P0=m*9.81*h/t;
 return {q:`Ein Aufzug hebt ${m} kg in ${t} s um ${h} m. Welche Leistung ist (ohne Verluste) nötig?`,a:f(P0/1000,2)+' kW',v:P0/1000,u:'kW',s:`W = m · g · h = ${m} · 9,81 · ${h} = ${f(m*9.81*h,0)} J\nP = W / t = ${f(P0,0)} W = ${f(P0/1000,2)} kW`}};
G.schnitt=()=>{const d=P([20,25,32,40,50,63,80,100]),vc=P([80,120,150,180,200,250]);const n=vc*1000/(Math.PI*d);
 return {q:`Drehen: Durchmesser ${d} mm, Schnittgeschwindigkeit ${vc} m/min. Welche Drehzahl?`,a:f(n,0)+' 1/min',v:n,u:'1/min',s:`n = v_c / (π · d) = ${vc} m/min / (π · ${d/1000} m) = ${f(n,0)} 1/min`}};
G.getriebe=()=>{const z1=R(12,30),z2=R(31,90),n1=P([700,960,1450,2900]);const n2=n1*z1/z2;
 return {q:`Zahnradstufe: z₁ = ${z1}, z₂ = ${z2}, n₁ = ${n1} 1/min. Wie groß sind i und n₂?`,a:`i = ${f(z2/z1,3)}; n₂ = ${f(n2,1)} 1/min`,v:n2,u:'1/min',s:`i = z₂ / z₁ = ${f(z2/z1,3)}\nn₂ = n₁ / i = ${f(n2,1)} 1/min`}};

/* Wirtschaft */
G.andler=()=>{const M=R(1000,50000,500),Kb=R(20,200,5),p=R(2,80,0.5),q=P([10,12,15,20,25]);const x=Math.sqrt(200*M*Kb/(p*q));
 return {q:`Jahresbedarf ${f(M,0)} Stück, Bestellkosten ${Kb} € je Bestellung, Einstandspreis ${f(p)} €/Stück, Lagerhaltungskostensatz ${q} %. Optimale Bestellmenge?`,a:f(x,0)+' Stück',v:x,u:'Stück',s:`x_opt = √(200 · M · K_B / (p · q))\n= √(200 · ${M} · ${Kb} / (${f(p)} · ${q})) = ${f(x,0)} Stück`}};
G.melde=()=>{const tv=R(10,200,5),lz=R(2,15),mb=R(50,1000,25);const m=tv*lz+mb;
 return {q:`Tagesverbrauch ${tv} Stück, Beschaffungszeit ${lz} Tage, Mindestbestand ${mb} Stück. Meldebestand?`,a:f(m,0)+' Stück',v:m,u:'Stück',s:`Meldebestand = ${tv} · ${lz} + ${mb} = ${m} Stück`}};
G.lager=()=>{const db=R(2000,40000,500),u=P([4,5,6,8,9,10,12,15,18,20,24]);const jv=db*u,ld=360/u;
 return {q:`Jahresverbrauch ${f(jv,0)} €, durchschnittlicher Lagerbestand ${f(db,0)} €. Berechne Umschlagshäufigkeit und durchschnittliche Lagerdauer.`,a:`${u}; ${f(ld,1)} Tage`,v:[u,ld],u:'',s:`Umschlagshäufigkeit = ${f(jv,0)} / ${f(db,0)} = ${u}\nLagerdauer = 360 / ${u} = ${f(ld,1)} Tage`}};
G.bezug=()=>{const lp=R(500,20000,50),rb=P([5,10,15,20]),sk=P([2,3]),bk=R(20,400,5);const zep=lp*(1-rb/100),bep=zep*(1-sk/100),bp=bep+bk;
 return {q:`Listeneinkaufspreis ${f(lp)} €, Rabatt ${rb} %, Skonto ${sk} %, Bezugskosten ${f(bk)} €. Bezugspreis?`,a:f(bp)+' €',v:bp,u:'€',s:`Zieleinkaufspreis = ${f(lp)} − ${rb} % = ${f(zep)} €\nBareinkaufspreis = ${f(zep)} − ${sk} % = ${f(bep)} €\nBezugspreis = ${f(bep)} + ${f(bk)} = ${f(bp)} €`}};
G.makebuy=()=>{const kf=R(5000,80000,1000),kv=R(5,60),pf=kv+R(3,30);const x=kf/(pf-kv);
 return {q:`Eigenfertigung: Fixkosten ${f(kf,0)} €, variable Kosten ${kv} €/Stück. Fremdbezug: ${pf} €/Stück. Kritische Menge?`,a:f(x,0)+' Stück',v:x,u:'Stück',s:`x = K_f / (p_fremd − k_v) = ${kf} / (${pf} − ${kv}) = ${f(x,1)} Stück\nDarüber lohnt sich die Eigenfertigung.`}};
G.persbed=()=>{const bb=R(40,400),bs=bb-R(-20,25),ab=R(0,25),zu=R(0,15);const nb=bb-bs+ab-zu;
 return {q:`Bruttopersonalbedarf ${bb}, Personalbestand ${bs}, absehbare Abgänge ${ab}, feststehende Zugänge ${zu}. Nettopersonalbedarf?`,a:String(nb),v:nb,u:'',s:`Netto = ${bb} − ${bs} + ${ab} − ${zu} = ${nb}\n${nb>0?'→ Personal beschaffen':nb<0?'→ Personalüberhang, Anpassung nötig':'→ ausgeglichen'}`}};
G.zuschlag=()=>{const mek=R(100,2000,10),mgk=P([8,10,12,15,20]),fek=R(100,2000,10),fgk=P([80,100,120,150,180,200]),vv=P([10,12,15,18,20]);
 const mk=mek*(1+mgk/100),fk=fek*(1+fgk/100),hk=mk+fk,sk=hk*(1+vv/100);
 return {q:`MEK ${f(mek)} €, MGK ${mgk} %, FEK ${f(fek)} €, FGK ${fgk} %, VwVtGK ${vv} %. Berechne die Selbstkosten.`,a:f(sk)+' €',v:sk,u:'€',s:`Materialkosten = ${f(mek)} + ${mgk} % = ${f(mk)} €\nFertigungskosten = ${f(fek)} + ${fgk} % = ${f(fk)} €\nHerstellkosten = ${f(hk)} €\nSelbstkosten = ${f(hk)} + ${vv} % = ${f(sk)} €`}};
G.breakeven=()=>{const p=R(20,300,5),kv=Math.round(p*R(0.3,0.8,0.05)),kf=R(10000,500000,5000);const x=kf/(p-kv);
 return {q:`Verkaufspreis ${p} €/Stück, variable Kosten ${kv} €/Stück, Fixkosten ${f(kf,0)} €. Break-even-Menge?`,a:f(Math.ceil(x),0)+' Stück',v:Math.ceil(x),u:'Stück',s:`db = ${p} − ${kv} = ${p-kv} €\nx = ${f(kf,0)} / ${p-kv} = ${f(x,1)} → ab ${f(Math.ceil(x),0)} Stück Gewinn`}};
G.afa=()=>{const ak=R(5000,200000,1000),nd=P([3,4,5,6,8,10,12,15]),mo=R(1,12);const j=ak/nd,erst=j*(13-mo)/12;
 return {q:`Anschaffungskosten ${f(ak,0)} €, Nutzungsdauer ${nd} Jahre, Anschaffung im Monat ${mo}. Lineare AfA im ersten Jahr (monatsgenau)?`,a:f(erst)+' €',v:erst,u:'€',s:`Jahres-AfA = ${f(ak,0)} / ${nd} = ${f(j)} €\nim 1. Jahr ${13-mo} Monate: ${f(j)} · ${13-mo}/12 = ${f(erst)} €`}};
G.zins=()=>{const K=R(1000,100000,500),p=P([2,3,4,5,6,7,8,9]),t=R(10,360,5);const Z=K*p*t/36000;
 return {q:`Kapital ${f(K,0)} €, Zinssatz ${p} %, Laufzeit ${t} Tage. Zinsen (kaufmännisch, 360 Tage)?`,a:f(Z)+' €',v:Z,u:'€',s:`Z = K · p · t / (100 · 360) = ${f(K,0)} · ${p} · ${t} / 36000 = ${f(Z)} €`}};
G.amort=()=>{const ak=R(10000,500000,5000),g=R(1000,60000,500),nd=P([4,5,6,8,10]);const r=g+ak/nd,a=ak/r;
 return {q:`Investition ${f(ak,0)} €, Nutzungsdauer ${nd} Jahre, jährlicher Gewinn ${f(g,0)} €. Amortisationszeit?`,a:f(a,2)+' Jahre',v:a,u:'Jahre',s:`Rückfluss = Gewinn + AfA = ${f(g,0)} + ${f(ak/nd,0)} = ${f(r,0)} €/Jahr\nt = ${f(ak,0)} / ${f(r,0)} = ${f(a,2)} Jahre`}};
G.refa=()=>{const tr=R(10,90,5),te=R(0.5,8,0.5),m=R(10,400,10);const T=tr+m*te;
 return {q:`Rüstzeit ${tr} min, Zeit je Einheit ${f(te)} min, Auftragsmenge ${m} Stück. Auftragszeit?`,a:f(T,1)+' min',v:T,u:'min',s:`T = t_r + m · t_e = ${tr} + ${m} · ${f(te)} = ${f(T,1)} min (${f(T/60,2)} h)`}};
G.rpz=()=>{const a=R(1,10),b=R(1,10),e=R(1,10);return {q:`FMEA: Auftreten ${a}, Bedeutung ${b}, Entdeckung ${e}. Wie hoch ist die RPZ?`,a:String(a*b*e),v:a*b*e,u:'',s:`RPZ = A · B · E = ${a} · ${b} · ${e} = ${a*b*e}`}};
G.waerme=()=>{const l=R(0.5,20,0.5),dt=R(10,200,5),mat=P([['Stahl',12],['Aluminium',23],['Kupfer',16.5]]);const dl=mat[1]*1e-6*l*1000*dt;
 return {q:`Ein ${mat[0]}stab (α = ${f(mat[1],1)} · 10⁻⁶ 1/K) der Länge ${f(l)} m wird um ${dt} K erwärmt. Längenänderung in mm?`,a:f(dl,3)+' mm',v:dl,u:'mm',s:`Δl = α · l₀ · Δϑ = ${f(mat[1],1)}·10⁻⁶ · ${f(l*1000,0)} mm · ${dt} = ${f(dl,3)} mm`}};

/* Prüfen einer Eingabe gegen v */
LF.check=(input,v)=>{if(v==null)return null;const t=String(input).replace(/−/g,'-').replace(/(\d)\.(\d{3})(?!\d)/g,'$1$2').replace(/,/g,'.').replace(/(-?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/g,(m,a,b)=>String(a/b));const nums=(t.match(/-?\d+(\.\d+)?/g)||[]).map(Number);
 const want=Array.isArray(v)?v:[v];if(nums.length<want.length)return false;
 const ok=(a,b)=>Math.abs(a-b)<=Math.max(Math.abs(b)*0.01,0.011);
 if(want.length===1)return nums.some(n=>ok(n,want[0]));
 return want.every(w=>nums.some(n=>ok(n,w)))};
LF.fmt=f;
})();
