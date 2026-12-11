/* Lernfix – Techniker Elektrotechnik und Ergänzungen nach den hessischen Lehrplänen
   Eigenständig für Lernfix geschrieben. Gliederung orientiert an den Lehrplänen der
   zweijährigen Fachschule Technik in Hessen (Ausgabe 2020: Elektrotechnik mit den Schwerpunkten
   Automatisierungs- und Prozessleittechnik, Energietechnik, Informations- und Kommunikationstechnik;
   Maschinentechnik) sowie den Stundentafeln anderer Länder.
   Normwerte vereinfacht; im Zweifel gilt die Norm bzw. die Vorgabe der Schule. */
(function(){
const LF = window.LF;
const T = (id,t,d,k,q,g)=>({id,t,d,k,q:q||[],g:g||null});
const S = (id,level,name,topics)=>LF.subjects.push({id,level,name,topics});
const ADD = (sid,topics)=>{const s=LF.subjects.find(x=>x.id===sid);if(s)s.topics.push(...topics)};

LF.levels.push({id:'tet',name:'Techniker Elektrotechnik',sub:'Energie, Automatisierung, IT',mono:'ET',color:'#0891b2',
 extra:['tech-elektro','tg-mathe','tg-nawi','tg-it','tg-deutsch','tg-englisch','tg-politik','tech-qm','tg-produktion','mbau-projekt','mbau-automation','tech-zeichnen','tech-werkstoff','fhr-grundlagen','fhr-kosten','fhr-rechtsformen','fhr-recht','fhr-personal','fhr-beschaffung','m-bwl','m-technik','m-fuehrung','m-aevo','m-recht']});

/* ---------------- Generatoren ---------------- */
const G = LF.gen;
const R = (a,b,st=1)=>{const n=Math.floor((b-a)/st);return +(a+st*Math.floor(Math.random()*(n+1))).toFixed(6)};
const P = arr=>arr[Math.floor(Math.random()*arr.length)];
const f = (x,d=2)=>{const r=Math.round(x*10**d)/10**d;return r.toLocaleString('de-DE',{maximumFractionDigits:d})};
const rd = (x,d)=>Math.round(x*10**d)/10**d;
const PI2 = 2*Math.PI;

G.rnetz=()=>{const R1=R(10,470,10),R2=R(10,470,10),R3=R(10,470,10),U=P([12,24,48,230]);const Rp=R2*R3/(R2+R3),Rg=R1+Rp,I=U/Rg;
 return {q:`R₁ = ${R1} Ω in Reihe mit der Parallelschaltung aus R₂ = ${R2} Ω und R₃ = ${R3} Ω, U = ${U} V. Gesamtwiderstand und Gesamtstrom?`,a:`R_ges = ${f(Rg,1)} Ω, I = ${f(I,3)} A`,v:[rd(Rg,1),rd(I,3)],u:'',s:`R₂₃ = R₂ · R₃ / (R₂ + R₃) = ${f(Rp,1)} Ω\nR_ges = R₁ + R₂₃ = ${f(Rg,1)} Ω\nI = U / R_ges = ${U} / ${f(Rg,1)} = ${f(I,3)} A`}};
G.teiler=()=>{const U=P([5,10,12,24]),R1=R(1,100),R2=R(1,100);const U2=U*R2/(R1+R2);
 if(Math.random()<.6)return {q:`Unbelasteter Spannungsteiler: U = ${U} V, R₁ = ${R1} kΩ, R₂ = ${R2} kΩ. Spannung U₂ an R₂?`,a:f(U2,3)+' V',v:U2,u:'V',s:`U₂ = U · R₂ / (R₁ + R₂) = ${U} · ${R2} / ${R1+R2} = ${f(U2,3)} V`};
 const RL=R(1,100);const R2L=R2*RL/(R2+RL),U2L=U*R2L/(R1+R2L);
 return {q:`Spannungsteiler U = ${U} V, R₁ = ${R1} kΩ, R₂ = ${R2} kΩ, belastet mit R_L = ${RL} kΩ. Ausgangsspannung?`,a:f(U2L,3)+' V',v:U2L,u:'V',s:`R₂ ∥ R_L = ${f(R2L,3)} kΩ\nU₂ = U · R₂L / (R₁ + R₂L) = ${f(U2L,3)} V (unbelastet wären es ${f(U2,3)} V)`}};
G.rc=()=>{const Rr=R(1,100),C=P([1,2.2,4.7,10,22,47,100]),U=P([5,10,12,24]);const tau=Rr*C;const t=rd(tau*P([0.5,1,2,3]),3);const uc=U*(1-Math.exp(-t/tau));
 return {q:`Kondensator C = ${C} µF wird über R = ${Rr} kΩ an U = ${U} V geladen (anfangs leer). Zeitkonstante τ und Spannung u_C nach t = ${f(t,3)} ms?`,a:`τ = ${f(tau,3)} ms, u_C = ${f(uc,2)} V`,v:[rd(tau,3),rd(uc,2)],u:'',s:`τ = R · C = ${Rr} kΩ · ${C} µF = ${f(tau,3)} ms\nu_C = U · (1 − e^(−t/τ)) = ${U} · (1 − e^(−${f(t/tau,3)})) = ${f(uc,2)} V\nNach 5τ gilt der Kondensator als voll geladen.`}};
G.impedanz=()=>{const Rr=R(10,200,5),fr=P([50,50,100,1000]),typ=Math.random()<.5?'L':'C';let X,txt;
 if(typ==='L'){const L=R(0.05,1,0.05);X=PI2*fr*L;txt=`L = ${f(L)} H`}else{const C=P([4.7,10,22,47,100]);X=1/(PI2*fr*C*1e-6);txt=`C = ${C} µF`}
 const Z=Math.hypot(Rr,X),phi=Math.atan(X/Rr)*180/Math.PI,U=230,I=U/Z;
 return {q:`Reihenschaltung R = ${Rr} Ω und ${txt} an ${U} V, ${fr} Hz. Blindwiderstand, Scheinwiderstand Z und Phasenwinkel φ?`,a:`X = ${f(X,2)} Ω, Z = ${f(Z,2)} Ω, φ = ${typ==='C'?'−':''}${f(phi,2)}°`,v:[rd(X,2),rd(Z,2),(typ==='C'?-1:1)*rd(phi,2)],u:'',s:`${typ==='L'?`X_L = 2π · f · L`:`X_C = 1 / (2π · f · C)`} = ${f(X,2)} Ω\nZ = √(R² + X²) = ${f(Z,2)} Ω\nφ = arctan(X / R) = ${f(phi,2)}° (${typ==='L'?'Strom eilt nach':'Strom eilt vor'})\nI = U / Z = ${f(I,3)} A\nKomplex: Z = ${Rr} ${typ==='L'?'+':'−'} j${f(X,2)} Ω`}};
G.wleistung=()=>{const U=P([230,400]),I=R(1,63,0.5),c=P([0.7,0.75,0.8,0.85,0.9,0.95]);const k=U===400?Math.sqrt(3):1;const S=k*U*I,Pw=S*c,Q=Math.sqrt(S*S-Pw*Pw);
 return {q:`${U===400?'Drehstrom-Verbraucher an 400 V':'Wechselstrom-Verbraucher an 230 V'}, I = ${f(I)} A, cos φ = ${f(c)}. Schein-, Wirk- und Blindleistung?`,a:`S = ${f(S/1000,3)} kVA, P = ${f(Pw/1000,3)} kW, Q = ${f(Q/1000,3)} kvar`,v:[rd(S/1000,3),rd(Pw/1000,3),rd(Q/1000,3)],u:'',s:`S = ${U===400?'√3 · ':''}U · I = ${f(S,0)} VA\nP = S · cos φ = ${f(Pw,0)} W\nQ = √(S² − P²) = ${f(Q,0)} var`}};
G.kompensation=()=>{const Pk=R(2,50,0.5),c1=P([0.6,0.65,0.7,0.75,0.8]),c2=P([0.9,0.95]);const t1=Math.tan(Math.acos(c1)),t2=Math.tan(Math.acos(c2));const Qc=Pk*(t1-t2);
 return {q:`Wirkleistung P = ${f(Pk)} kW, cos φ₁ = ${f(c1)}. Welche Kondensatorleistung braucht man für cos φ₂ = ${f(c2)}?`,a:f(Qc,2)+' kvar',v:Qc,u:'kvar',s:`tan φ₁ = ${f(t1,4)}, tan φ₂ = ${f(t2,4)}\nQ_C = P · (tan φ₁ − tan φ₂) = ${f(Pk)} · ${f(t1-t2,4)} = ${f(Qc,2)} kvar`}};
G.resonanz=()=>{const L=P([0.1,0.47,1,2.2,4.7,10]),C=P([10,22,47,100,220,470]);const f0=1/(PI2*Math.sqrt(L*1e-3*C*1e-9));
 return {q:`Reihenschwingkreis L = ${f(L)} mH, C = ${C} nF. Resonanzfrequenz?`,a:f(f0/1000,2)+' kHz',v:f0/1000,u:'kHz',s:`f₀ = 1 / (2π · √(L · C)) = 1 / (2π · √(${f(L)}·10⁻³ · ${C}·10⁻⁹)) = ${f(f0,0)} Hz = ${f(f0/1000,2)} kHz\nBei Resonanz ist X_L = X_C und Z = R (minimal).`}};
G.trafo=()=>{const U1=P([230,400,690,10000]),U2=P([12,24,42,230,400]),S=P([0.1,0.4,1,2.5,10,63]);if(U2>=U1)return G.trafo();const u=U1/U2,I1=S*1000/U1,I2=S*1000/U2;
 return {q:`Einphasentransformator ${f(S)} kVA, ${U1} V / ${U2} V (ideal). Übersetzungsverhältnis und Nennströme?`,a:`ü = ${f(u,2)}, I₁ = ${f(I1,2)} A, I₂ = ${f(I2,2)} A`,v:[rd(u,2),rd(I1,2),rd(I2,2)],u:'',s:`ü = U₁ / U₂ = N₁ / N₂ = ${f(u,2)}\nI₁ = S / U₁ = ${f(I1,2)} A\nI₂ = S / U₂ = ${f(I2,2)} A (Ströme verhalten sich umgekehrt)`}};
G.spfall=()=>{const dreh=Math.random()<.5,l=R(10,80,5),I=R(6,40,1),A=P([1.5,2.5,4,6,10]),c=dreh?0.85:1,k=56;const U=dreh?400:230;const du=(dreh?Math.sqrt(3):2)*l*I*c/(k*A),p=du/U*100;
 return {q:`${dreh?'Drehstromleitung':'Wechselstromleitung'} aus Kupfer (κ = 56 m/(Ω·mm²)), l = ${l} m, I = ${I} A, A = ${f(A)} mm²${dreh?', cos φ = 0,85':''}, U = ${U} V. Spannungsfall in V und %?`,a:`ΔU = ${f(du,2)} V = ${f(p,2)} %`,v:[rd(du,2),rd(p,2)],u:'',s:`ΔU = ${dreh?'√3':'2'} · l · I${dreh?' · cos φ':''} / (κ · A) = ${f(du,2)} V\nΔu = ΔU / U · 100 = ${f(p,2)} %\n${p<=3?'≤ 3 %: eingehalten (Empfehlung DIN 18015-1 für Endstromkreise)':'> 3 %: größeren Querschnitt wählen'}`}};
G.schlupf=()=>{const p=P([1,2,3,4]),fr=P([50,50,60]),ns=60*fr/p,s=R(2,8,0.5);const n=ns*(1-s/100);
 if(Math.random()<.5)return {q:`Asynchronmotor, ${p*2}-polig (p = ${p}), ${fr} Hz, Nenndrehzahl ${f(n,0)} 1/min. Synchrondrehzahl und Schlupf?`,a:`n_s = ${f(ns,0)} 1/min, s = ${f(s,1)} %`,v:[ns,s],u:'',s:`n_s = 60 · f / p = 60 · ${fr} / ${p} = ${f(ns,0)} 1/min\ns = (n_s − n) / n_s · 100 = ${f(s,1)} %`};
 const Pk=P([1.1,2.2,4,5.5,7.5,11,15,22]),eta=P([0.84,0.87,0.9,0.92]),c=P([0.8,0.83,0.86]);const I=Pk*1000/(Math.sqrt(3)*400*eta*c),M=9550*Pk/n;
 return {q:`Drehstrommotor P = ${f(Pk)} kW (abgegeben), 400 V, η = ${f(eta)}, cos φ = ${f(c)}, n = ${f(n,0)} 1/min. Stromaufnahme und Nennmoment?`,a:`I = ${f(I,2)} A, M = ${f(M,2)} Nm`,v:[rd(I,2),rd(M,2)],u:'',s:`P_zu = P / η = ${f(Pk/eta,3)} kW\nI = P_zu / (√3 · U · cos φ) = ${f(I,2)} A\nM = 9550 · P / n = ${f(M,2)} Nm`}};
G.gleichrichter=()=>{const t=P(['B2U','B6U','PWM']);
 if(t==='B2U'){const U=P([12,24,48,230]);const Ud=0.9*U;return {q:`Brückengleichrichter B2U (ungesteuert, ideal) an U = ${U} V Wechselspannung. Arithmetischer Mittelwert der Gleichspannung?`,a:f(Ud,1)+' V',v:Ud,u:'V',s:`U_d = 0,9 · U = 0,9 · ${U} = ${f(Ud,1)} V (Scheitelwert √2 · U = ${f(Math.SQRT2*U,1)} V)`}}
 if(t==='B6U'){const U=P([230,400,690]);const Ud=1.35*U;return {q:`Drehstrom-Brückengleichrichter B6U (ideal) an Leiterspannung ${U} V. Ideelle Gleichspannung?`,a:f(Ud,1)+' V',v:Ud,u:'V',s:`U_di = 1,35 · U_L = 1,35 · ${U} = ${f(Ud,1)} V`}}
 const U=P([24,48,325,560]),D=R(5,95,5);const Um=U*D/100;return {q:`PWM mit Versorgungsspannung ${U} V und Tastgrad ${D} %. Mittlere Ausgangsspannung?`,a:f(Um,2)+' V',v:Um,u:'V',s:`U_m = U · D = ${U} · ${f(D/100,2)} = ${f(Um,2)} V`}};
G.messbereich=()=>{const Ri=P([10,50,100,500,1000]),Ii=P([0.1,0.5,1,2]);
 if(Math.random()<.5){const I=P([0.1,1,5,10]);const Rp=Ri*Ii/1000/(I-Ii/1000);return {q:`Messwerk R_i = ${Ri} Ω, Vollausschlag bei ${f(Ii)} mA. Welcher Nebenwiderstand (Shunt) erweitert auf ${f(I)} A?`,a:f(Rp*1000,3)+' mΩ',v:Rp*1000,u:'mΩ',s:`U_M = R_i · I_i = ${f(Ri*Ii/1000,4)} V\nR_p = U_M / (I − I_i) = ${f(Rp,6)} Ω = ${f(Rp*1000,3)} mΩ`}}
 const U=P([10,30,100,300]);const Rv=(U-Ri*Ii/1000)/(Ii/1000);return {q:`Messwerk R_i = ${Ri} Ω, Vollausschlag bei ${f(Ii)} mA. Welcher Vorwiderstand erweitert auf ${U} V?`,a:f(Rv/1000,3)+' kΩ',v:Rv/1000,u:'kΩ',s:`R_ges = U / I_i = ${f(U/(Ii/1000),0)} Ω\nR_v = R_ges − R_i = ${f(Rv,0)} Ω = ${f(Rv/1000,3)} kΩ`}};
G.einheitssignal=()=>{const t=P([['Druck','bar',0,P([10,16,25,40])],['Temperatur','°C',P([-50,0]),P([100,150,200])],['Füllstand','%',0,100]]),I=R(4,20,0.1);const x=t[2]+(I-4)/16*(t[3]-t[2]);
 if(Math.random()<.5)return {q:`Messumformer ${t[0]} ${t[2]} … ${t[3]} ${t[1]} ↔ 4 … 20 mA. Gemessen werden ${f(I,1)} mA. Welcher Messwert liegt an?`,a:`${f(x,2)} ${t[1]}`,v:x,u:t[1],s:`x = x_min + (I − 4 mA) / 16 mA · (x_max − x_min)\n= ${t[2]} + (${f(I,1)} − 4) / 16 · ${t[3]-t[2]} = ${f(x,2)} ${t[1]}`};
 const raw=Math.round((I-4)/16*27648);return {q:`Analogeingang einer SPS: 4 … 20 mA ↔ 0 … 27648 (Rohwert), Messbereich ${t[2]} … ${t[3]} ${t[1]}. Rohwert ${raw}. Messwert?`,a:`${f(t[2]+raw/27648*(t[3]-t[2]),2)} ${t[1]}`,v:t[2]+raw/27648*(t[3]-t[2]),u:t[1],s:`x = x_min + Rohwert / 27648 · (x_max − x_min) = ${t[2]} + ${raw} / 27648 · ${t[3]-t[2]} = ${f(t[2]+raw/27648*(t[3]-t[2]),2)} ${t[1]}`}};
G.pt100=()=>{const th=R(-50,400,5);const Rt=100*(1+0.00385*th);
 if(Math.random()<.5)return {q:`Pt100 (α = 0,00385 1/K, linear genähert). Widerstand bei ${th} °C?`,a:f(Rt,2)+' Ω',v:Rt,u:'Ω',s:`R = R₀ · (1 + α · ϑ) = 100 Ω · (1 + 0,00385 · ${th}) = ${f(Rt,2)} Ω`};
 return {q:`Ein Pt100 (α = 0,00385 1/K) zeigt ${f(Rt,2)} Ω. Welche Temperatur liegt vor?`,a:f(th,1)+' °C',v:th,u:'°C',s:`ϑ = (R / R₀ − 1) / α = (${f(Rt,2)} / 100 − 1) / 0,00385 = ${f(th,1)} °C`}};
G.messfehler=()=>{const mb=P([10,20,100,300,600]),kl=P([0.5,1,1.5,2.5]),x=rd(mb*R(0.1,0.9,0.05),2);const abs=mb*kl/100,rel=abs/x*100;
 return {q:`Analoges Messgerät, Klasse ${f(kl,1)}, Messbereich ${mb} V. Angezeigt werden ${f(x)} V. Größter absoluter und relativer Fehler?`,a:`± ${f(abs,3)} V, ± ${f(rel,2)} %`,v:[rd(abs,3),rd(rel,2)],u:'',s:`F_abs = Klasse · Messbereichsendwert / 100 = ${f(kl,1)} · ${mb} / 100 = ${f(abs,3)} V\nF_rel = F_abs / Messwert · 100 = ${f(rel,2)} %\nMerke: im oberen Drittel des Messbereichs messen.`}};
G.pt1=()=>{const K=R(0.5,5,0.5),dy=R(1,10,1),T=R(1,30,1),t=rd(T*P([0.5,1,2,3,5]),2);const x=K*dy*(1-Math.exp(-t/T));
 return {q:`PT1-Strecke mit K_S = ${f(K)} und T = ${T} s. Eingangssprung Δy = ${dy}. Ausgangsgröße x nach t = ${f(t)} s (Start bei 0)?`,a:f(x,3),v:x,u:'',s:`x(t) = K_S · Δy · (1 − e^(−t/T)) = ${f(K)} · ${dy} · (1 − e^(−${f(t/T,3)})) = ${f(x,3)}\nNach t = T sind 63 % erreicht, nach 5T etwa 99 %.`}};
G.zn=()=>{const Kk=R(1,20,0.5),Tk=R(2,120,2),typ=P(['P','PI','PID']);let s,a,v;
 if(typ==='P'){a=`K_P = ${f(0.5*Kk,3)}`;v=0.5*Kk;s=`K_P = 0,5 · K_krit = ${f(0.5*Kk,3)}`}
 else if(typ==='PI'){a=`K_P = ${f(0.45*Kk,3)}, T_n = ${f(0.85*Tk,2)} s`;v=[rd(0.45*Kk,3),rd(0.85*Tk,2)];s=`K_P = 0,45 · K_krit = ${f(0.45*Kk,3)}\nT_n = 0,85 · T_krit = ${f(0.85*Tk,2)} s`}
 else{a=`K_P = ${f(0.6*Kk,3)}, T_n = ${f(0.5*Tk,2)} s, T_v = ${f(0.125*Tk,3)} s`;v=[rd(0.6*Kk,3),rd(0.5*Tk,2),rd(0.125*Tk,3)];s=`K_P = 0,6 · K_krit = ${f(0.6*Kk,3)}\nT_n = 0,5 · T_krit = ${f(0.5*Tk,2)} s\nT_v = 0,125 · T_krit = ${f(0.125*Tk,3)} s`}
 return {q:`Schwingversuch nach Ziegler-Nichols: K_krit = ${f(Kk)}, T_krit = ${Tk} s. Einstellwerte für einen ${typ}-Regler?`,a,v,u:'',s}};
G.opv=()=>{const R1=P([1,2.2,4.7,10,22]),R2=P([10,22,47,100,220]),Ue=R(-2,2,0.1);if(Math.random()<.5){const V=-R2/R1;return {q:`Invertierender Verstärker: R₁ = ${R1} kΩ, R₂ = ${R2} kΩ, U_e = ${f(Ue,1)} V. Verstärkung und Ausgangsspannung (ideal, nicht übersteuert)?`,a:`V = ${f(V,3)}, U_a = ${f(V*Ue,3)} V`,v:[rd(V,3),rd(V*Ue,3)],u:'',s:`V = −R₂ / R₁ = ${f(V,3)}\nU_a = V · U_e = ${f(V*Ue,3)} V`}}
 const V=1+R2/R1;return {q:`Nichtinvertierender Verstärker: R₁ = ${R1} kΩ (gegen Masse), R₂ = ${R2} kΩ (Rückkopplung), U_e = ${f(Ue,1)} V. Verstärkung und U_a?`,a:`V = ${f(V,3)}, U_a = ${f(V*Ue,3)} V`,v:[rd(V,3),rd(V*Ue,3)],u:'',s:`V = 1 + R₂ / R₁ = ${f(V,3)}\nU_a = V · U_e = ${f(V*Ue,3)} V`}};
G.subnetz=()=>{const pre=R(20,30);const h=2**(32-pre)-2;const mask=[0,1,2,3].map(i=>{const b=Math.max(0,Math.min(8,pre-8*i));return 256-2**(8-b)}).join('.');
 return {q:`IPv4-Netz mit Präfix /${pre}. Wie viele Hosts sind nutzbar, und wie lautet die Subnetzmaske?`,a:`${h} Hosts, Maske ${mask}`,v:h,u:'',s:`Hostbits = 32 − ${pre} = ${32-pre}\nHosts = 2^${32-pre} − 2 = ${h} (Netz- und Broadcastadresse abziehen)\nMaske: ${pre} Einsen von links = ${mask}`}};
G.zahlen=()=>{const n=R(5,255);const t=P(['bin','hex','dez']);
 if(t==='bin')return {q:`Wandle die Dezimalzahl ${n} in eine Dualzahl um.`,a:n.toString(2),v:+n.toString(2),u:'',s:`Fortlaufend durch 2 teilen, Reste von unten lesen: ${n}₁₀ = ${n.toString(2)}₂`};
 if(t==='hex')return {q:`Wandle die Dezimalzahl ${n} in eine Hexadezimalzahl um.`,a:n.toString(16).toUpperCase()+'₁₆',v:null,u:'',s:`${n} : 16 = ${Math.floor(n/16)} Rest ${n%16} → ${n.toString(16).toUpperCase()}₁₆`};
 return {q:`Welcher Dezimalzahl entspricht die Dualzahl ${n.toString(2)}?`,a:String(n),v:n,u:'',s:n.toString(2).split('').reverse().map((b,i)=>b==='1'?`2^${i}`:'').filter(Boolean).reverse().join(' + ')+` = ${n}`}};
G.stroemung=()=>{const d1=P([50,80,100,150]),d2=P([25,32,40,50]),v1=R(0.5,3,0.1);if(d2>=d1)return G.stroemung();const v2=v1*(d1/d2)**2,Q=Math.PI*(d1/1000)**2/4*v1*3600;
 return {q:`Rohr verengt sich von d₁ = ${d1} mm auf d₂ = ${d2} mm, v₁ = ${f(v1,1)} m/s. Geschwindigkeit v₂ und Volumenstrom in m³/h?`,a:`v₂ = ${f(v2,2)} m/s, Q = ${f(Q,2)} m³/h`,v:[rd(v2,2),rd(Q,2)],u:'',s:`Kontinuität: A₁ · v₁ = A₂ · v₂ ⇒ v₂ = v₁ · (d₁/d₂)² = ${f(v2,2)} m/s\nQ = A₁ · v₁ = ${f(Math.PI*(d1/1000)**2/4,5)} m² · ${f(v1,1)} m/s · 3600 = ${f(Q,2)} m³/h`}};
G.oee=()=>{const pl=480,st=R(10,90,5),soll=R(0.5,2,0.1),stk=R(150,400,5),gut=stk-R(0,20,1);const lauf=pl-st;if(stk*soll>lauf)return G.oee();const V=lauf/pl,L=stk*soll/lauf,Q=gut/stk,O=V*L*Q*100;
 return {q:`Schicht 480 min, Stillstand ${st} min, Taktzeit soll ${f(soll,1)} min/Stück, gefertigt ${stk} Stück, davon ${gut} gut. OEE?`,a:f(O,1)+' %',v:O,u:'%',s:`Verfügbarkeit = ${lauf} / 480 = ${f(V*100,1)} %\nLeistung = ${stk} · ${f(soll,1)} / ${lauf} = ${f(L*100,1)} %\nQualität = ${gut} / ${stk} = ${f(Q*100,1)} %\nOEE = V · L · Q = ${f(O,1)} %`}};
G.komplex=()=>{const a=R(-9,9),b=R(-9,9),c=R(-9,9),d=R(-9,9);const t=P(['+','·','betrag']);
 if(t==='+')return {q:`Berechne (${a} ${b<0?'−':'+'} j${Math.abs(b)}) + (${c} ${d<0?'−':'+'} j${Math.abs(d)}).`,a:`${a+c} ${b+d<0?'−':'+'} j${Math.abs(b+d)}`,v:[a+c,Math.abs(b+d)],u:'',s:`Real- und Imaginärteile getrennt addieren: (${a}+${c}) + j(${b}+${d}) = ${a+c} ${b+d<0?'−':'+'} j${Math.abs(b+d)}`};
 if(t==='·'){const re=a*c-b*d,im=a*d+b*c;return {q:`Berechne (${a} ${b<0?'−':'+'} j${Math.abs(b)}) · (${c} ${d<0?'−':'+'} j${Math.abs(d)}).`,a:`${re} ${im<0?'−':'+'} j${Math.abs(im)}`,v:[re,Math.abs(im)],u:'',s:`(a + jb)(c + jd) = (ac − bd) + j(ad + bc), denn j² = −1\n= (${a*c} − ${b*d}) + j(${a*d} + ${b*c}) = ${re} ${im<0?'−':'+'} j${Math.abs(im)}`}}
 const r=Math.hypot(a,b)||1,ph=Math.atan2(b,a)*180/Math.PI;return {q:`Wandle z = ${a} ${b<0?'−':'+'} j${Math.abs(b)} in Polarform (Betrag und Winkel) um.`,a:`|z| = ${f(r,3)}, φ = ${f(ph,2)}°`,v:[rd(r,3),rd(ph,2)],u:'',s:`|z| = √(${a}² + ${b}²) = ${f(r,3)}\nφ = atan2(${b}; ${a}) = ${f(ph,2)}°`}};

/* ---------------- Ergänzungen nach hessischen Lehrplänen (alle Techniker) ---------------- */
ADD('tg-mathe',[
 T('tgm-potenz','Potenzen, Logarithmen und Exponentialgleichungen','Rechenregeln für Wachstum, Dämpfung und dB.',
  ['Potenzregeln: aᵐ · aⁿ = aᵐ⁺ⁿ, (aᵐ)ⁿ = aᵐⁿ, a⁻ⁿ = 1/aⁿ.','Logarithmus: log_a(x) = y ⇔ aʸ = x. lg = Basis 10, ln = Basis e.','Regeln: lg(x·y) = lg x + lg y, lg(xⁿ) = n · lg x.','Exponentialgleichung lösen: logarithmieren, z. B. e^(−t/τ) = 0,5 ⇒ t = τ · ln 2.','Pegel in Dezibel: L = 10 · lg(P₂/P₁) dB bzw. 20 · lg(U₂/U₁) dB.'],
  [['Wie viel ist lg(1000)?','3',['30','100','0,3']],['Wann ist ein RC-Glied auf die Hälfte entladen?','t = τ · ln 2',['t = τ','t = 2τ','t = τ / 2']]]),
 T('tgm-komplex','Komplexe Zahlen und Zeigerdiagramme','Grundlage der Wechselstromrechnung.',
  ['Imaginäre Einheit j mit j² = −1 (in der Elektrotechnik j statt i).','Algebraische Form z = a + jb, Polarform z = |z| · e^(jφ) mit |z| = √(a² + b²), φ = arctan(b/a) (Quadrant beachten).','Addition in algebraischer Form, Multiplikation und Division bequem in Polarform (Beträge multiplizieren, Winkel addieren).','Eulersche Formel: e^(jφ) = cos φ + j · sin φ.','Gaußsche Zahlenebene: Realteil waagerecht, Imaginärteil senkrecht; Zeigerdiagramme von Spannung und Strom.'],
  [['Was ergibt j²?','−1',['1','j','0']],['Wie multipliziert man zwei komplexe Zahlen in Polarform?','Beträge multiplizieren, Winkel addieren',['Beträge addieren, Winkel multiplizieren','Realteile multiplizieren','nur Winkel addieren']]],'komplex'),
 T('tgm-vektoren','Vektoren in der Technik','Kräfte und Momente räumlich beschreiben.',
  ['Vektor: Betrag und Richtung, Komponenten (x, y, z). Betrag |a| = √(x² + y² + z²).','Skalarprodukt a · b = |a| · |b| · cos φ ⇒ Winkel zwischen Vektoren, Arbeit W = F · s.','Kreuzprodukt a × b steht senkrecht auf beiden; Betrag = Fläche des Parallelogramms; Moment M = r × F.','Anwendung: räumliche Kräftesysteme, CAD-Koordinaten, Roboterbahnen.'],
  [['Welches Produkt liefert das Moment M aus Hebelarm r und Kraft F?','Kreuzprodukt r × F',['Skalarprodukt','Summe','Quotient']]],'vektor')
]);
ADD('tg-nawi',[
 T('tgn-stroemung','Strömungslehre','Kontinuität und Bernoulli in Rohren und Kanälen.',
  ['Volumenstrom Q = A · v. Massenstrom ṁ = ρ · Q.','Kontinuitätsgleichung: A₁ · v₁ = A₂ · v₂ – in Engstellen strömt es schneller.','Bernoulli (reibungsfrei): p + ½ρv² + ρgh = konstant. Wo die Geschwindigkeit steigt, sinkt der statische Druck.','Reale Strömung: Druckverluste durch Reibung, laminar oder turbulent (Reynoldszahl, Grenze ca. 2300 im Rohr).','Anwendung: Durchflussmessung (Blende, Venturi), Lüftung, Kühlwasser, Hydraulik.'],
  [['Was passiert mit der Geschwindigkeit in einer Rohrverengung?','sie steigt',['sie sinkt','sie bleibt gleich','sie wird null']],['Bis zu welcher Reynoldszahl gilt die Rohrströmung als laminar?','ca. 2300',['ca. 23','ca. 230.000','immer laminar']]],'stroemung'),
 T('tgn-schwingungen','Schwingungen und Wellen','Periodische Vorgänge beschreiben.',
  ['Kenngrößen: Periodendauer T, Frequenz f = 1/T, Kreisfrequenz ω = 2πf, Amplitude.','Harmonische Schwingung y(t) = ŷ · sin(ωt + φ).','Federpendel: f₀ = 1/(2π) · √(c/m). Resonanz: Anregung mit der Eigenfrequenz ⇒ große Amplituden.','Dämpfung verringert die Amplitude; Schwingungsisolierung von Maschinen über elastische Lager.','Wellen: c = λ · f (Schall in Luft ca. 340 m/s, Licht 3 · 10⁸ m/s).'],
  [['Wie hängen ω und f zusammen?','ω = 2π · f',['ω = f / 2π','ω = f²','ω = 1 / f']]])
]);
S('tg-it','tech','Informationstechnik und Digitaltechnik',[
 T('tgi-zahlen','Zahlensysteme und Codes','Dual, hexadezimal, BCD.',
  ['Dualsystem (Basis 2), Hexadezimalsystem (Basis 16, Ziffern 0–9 und A–F), Dezimal (Basis 10).','1 Byte = 8 Bit, ein Hex-Zeichen = 4 Bit (Nibble).','Umrechnung dezimal → dual: fortlaufend durch 2 teilen, Reste von unten lesen.','BCD-Code: jede Dezimalziffer einzeln als 4 Bit. Gray-Code: nur ein Bit ändert sich je Schritt (Drehgeber).','Zweierkomplement für negative Zahlen; Datentypen in der SPS: BOOL, INT (16 Bit), DINT (32 Bit), REAL.'],
  [['Wie viel ist FF₁₆ dezimal?','255',['256','15','1515']],['Welcher Code ändert pro Schritt nur ein Bit?','Gray-Code',['BCD-Code','ASCII','Zweierkomplement']]],'zahlen'),
 T('tgi-logik','Boolesche Algebra und KV-Diagramm','Schaltungen vereinfachen.',
  ['Grundverknüpfungen UND (∧), ODER (∨), NICHT (¬); daraus NAND, NOR, XOR.','Rechenregeln: Kommutativ-, Assoziativ-, Distributivgesetz.','De Morgan: ¬(A ∧ B) = ¬A ∨ ¬B und ¬(A ∨ B) = ¬A ∧ ¬B.','Disjunktive Normalform aus der Wahrheitstabelle: alle Zeilen mit Ausgang 1 verodern.','KV-Diagramm: benachbarte Einsen in 2er-, 4er-, 8er-Blöcken zusammenfassen ⇒ minimierte Funktion.'],
  [['Was ergibt ¬(A ∧ B) nach De Morgan?','¬A ∨ ¬B',['¬A ∧ ¬B','A ∨ B','A ∧ ¬B']],['Welches Gatter liefert 1, wenn genau ein Eingang 1 ist (2 Eingänge)?','XOR',['NAND','NOR','UND']]]),
 T('tgi-programm','Algorithmen und Programmierung','Strukturiert programmieren.',
  ['Kontrollstrukturen: Folge (Sequenz), Verzweigung (IF/CASE), Wiederholung (FOR, WHILE, REPEAT).','Darstellung: Struktogramm (Nassi-Shneiderman), Programmablaufplan, Zustandsdiagramm.','Variablen, Datentypen, Felder (Arrays), Funktionen mit Parametern und Rückgabewert.','Strukturierter Text (ST) in der SPS ähnelt Pascal: IF … THEN … ELSIF … END_IF;','Testen: Schreibtischtest, Simulation, Grenzwerte prüfen, Kommentare und Dokumentation.'],
  [['Welche Struktur wiederholt Anweisungen, solange eine Bedingung gilt?','WHILE-Schleife',['IF-Verzweigung','Sequenz','CASE']]]),
 T('tgi-netze','Netzwerke und Industrial IoT','Geräte vernetzen.',
  ['OSI-Modell mit 7 Schichten: Bitübertragung, Sicherung, Vermittlung, Transport, Sitzung, Darstellung, Anwendung.','IPv4: 32 Bit, z. B. 192.168.0.10/24. IPv6: 128 Bit. Subnetzmaske trennt Netz- und Hostanteil.','Topologien: Stern, Linie, Ring (Redundanz), Baum. Switch (Schicht 2), Router (Schicht 3).','Industrial Ethernet: PROFINET, EtherNet/IP, EtherCAT; Echtzeitfähigkeit für Antriebe.','IIoT: Sensordaten über OPC UA oder MQTT in Cloud/Edge, Industrie 4.0, digitaler Zwilling.'],
  [['Auf welcher OSI-Schicht arbeitet ein Router?','Schicht 3 (Vermittlung)',['Schicht 1','Schicht 2','Schicht 7']],['Wie viele nutzbare Hosts hat ein /24-Netz?','254',['256','255','24']]],'subnetz'),
 T('tgi-sicherheit','IT-Sicherheit und Verfügbarkeit','Anlagen gegen Angriffe und Ausfälle schützen.',
  ['Schutzziele: Vertraulichkeit, Integrität, Verfügbarkeit.','Maßnahmen: Firewall, Netzsegmentierung (Zellen), VPN für Fernwartung, starke Authentifizierung, Verschlüsselung.','Patch-Management, Benutzerrechte nach dem Minimalprinzip, Protokollierung.','Verfügbarkeit: USV, Redundanz, regelmäßige Backups (3-2-1-Regel), Notfallplan.','Orientierung: BSI IT-Grundschutz, IEC 62443 für industrielle Automatisierung.'],
  [['Welche drei Schutzziele hat die IT-Sicherheit?','Vertraulichkeit, Integrität, Verfügbarkeit',['Schnelligkeit, Preis, Design','Firewall, VPN, Backup','Hardware, Software, Netz']],['Welche Norm behandelt IT-Sicherheit in der industriellen Automatisierung?','IEC 62443',['ISO 9001','EN 1090','DIN 18065']]])
]);
S('tg-produktion','tech','Produktionsorganisation und Lean',[
 T('tgl-lean','Lean Production','Verschwendung vermeiden.',
  ['Sieben Verschwendungsarten (Muda): Überproduktion, Bestände, Transport, Bewegung, Wartezeit, falsche Prozesse, Fehler/Nacharbeit.','5S: Sortieren, Systematisieren (Ordnung), Säubern, Standardisieren, Selbstdisziplin.','Kaizen / KVP: kleine, ständige Verbesserungen durch die Mitarbeitenden.','Just-in-Time und Kanban: Ziehprinzip (Pull) statt Schieben, Bestände senken.','Poka Yoke: Fehler durch Gestaltung unmöglich machen.'],
  [['Wofür steht das Ziehprinzip?','Produktion nach tatsächlichem Verbrauch (Pull)',['Produktion auf Lager','Schieben nach Plan','Akkordlohn']],['Was ist Poka Yoke?','Fehlhandlungen konstruktiv verhindern',['ein Lohnsystem','eine Lagerform','ein Schweißverfahren']]]),
 T('tgl-tpm','TPM und Anlageneffektivität (OEE)','Anlagen ausfallarm betreiben.',
  ['TPM (Total Productive Maintenance): Bediener übernehmen einfache Wartung, Ziel null Ausfälle und null Fehler.','OEE = Verfügbarkeit · Leistungsgrad · Qualitätsrate. Weltklasse etwa 85 %.','Verlustarten: Ausfälle, Rüsten, Leerlauf/Kurzstopps, verringerte Geschwindigkeit, Ausschuss, Anlaufverluste.','SMED: Rüstzeiten verkürzen, indem internes Rüsten in externes verlagert wird.'],
  [['Aus welchen drei Faktoren besteht die OEE?','Verfügbarkeit, Leistung, Qualität',['Lohn, Material, Zeit','Kosten, Umsatz, Gewinn','Wartung, Inspektion, Instandsetzung']]],'oee'),
 T('tgl-durchlauf','Durchlaufzeit, Losgröße und Kapazität','Aufträge planen und steuern.',
  ['Durchlaufzeit = Rüsten + Bearbeiten + Transport + Liegen/Warten; Liegezeiten sind oft der größte Anteil.','Optimale Losgröße nach Andler: Rüstkosten gegen Lagerkosten abwägen.','Kapazitätsabgleich: Belastung ≤ Kapazität, Engpass bestimmt den Durchsatz.','Fertigungsarten: Einzel-, Serien-, Massenfertigung; Organisationsformen: Werkstatt-, Gruppen-, Fließfertigung.'],
  [['Welcher Anteil der Durchlaufzeit ist oft am größten?','Liege- und Wartezeiten',['Bearbeitungszeit','Prüfzeit','Rüstzeit immer']]],'andler')
]);
ADD('tech-qm',[
 T('qm-spc','Statistische Prozesslenkung (SPC)','Regelkarten und Prozessfähigkeit.',
  ['Normalverteilung: ±1σ ≈ 68,3 %, ±2σ ≈ 95,4 %, ±3σ ≈ 99,73 % aller Werte.','Qualitätsregelkarte (x̄-s- oder x̄-R-Karte): Eingriffsgrenzen bei ±3σ, Warngrenzen bei ±2σ.','Eingriff bei Punkten außerhalb der Grenzen oder Mustern (Run: 7 Punkte auf einer Seite, Trend: 7 steigend/fallend).','Prozessfähigkeit: C_p = (OGW − UGW) / 6σ, C_pk = min(OGW − x̄; x̄ − UGW) / 3σ. Üblich gefordert C_pk ≥ 1,33.','Maschinenfähigkeit C_m/C_mk (kurzzeitig, meist ≥ 1,67).'],
  [['Wie viel Prozent der Werte liegen bei Normalverteilung innerhalb ±3σ?','99,73 %',['68,3 %','95,4 %','100 %']],['Welcher C_pk-Wert wird üblicherweise mindestens gefordert?','1,33',['0,5','1,0','3,0']]]),
 T('qm-pruefmittel','Prüfplanung, Prüfmittel und Audits','Qualität messbar machen.',
  ['Prüfplan: was, wie, womit, wie oft, von wem geprüft wird.','Prüfmittelüberwachung: Kalibrieren in festen Intervallen, Rückführbarkeit auf nationale Normale, Kennzeichnung.','Messsystemanalyse (MSA): Wiederholbarkeit und Vergleichbarkeit (%GRR).','Audits: intern (1st party), Lieferantenaudit (2nd party), Zertifizierungsaudit (3rd party).','CE-Kennzeichnung: Hersteller erklärt die Übereinstimmung mit EU-Richtlinien bzw. -Verordnungen.'],
  [['Was bedeutet Kalibrieren?','Abweichung eines Messmittels gegenüber einem Normal feststellen und dokumentieren',['Messmittel reparieren','Messmittel verschrotten','Messmittel einstellen ohne Vergleich']]])
]);
ADD('mbau-projekt',[
 T('mbt-agil','Agile Methoden: Scrum und Kanban','Projekte in kurzen Schleifen steuern.',
  ['Klassisch (Wasserfall): Phasen nacheinander, Anforderungen vorab fest. Agil: iterativ, Anforderungen dürfen sich ändern.','Scrum-Rollen: Product Owner (Was?), Scrum Master (Prozess), Entwicklungsteam (Wie?).','Scrum-Ereignisse: Sprint (1–4 Wochen), Sprint Planning, Daily Scrum (15 min), Review, Retrospektive.','Artefakte: Product Backlog, Sprint Backlog, Inkrement.','Kanban-Board: To do – In Arbeit – Erledigt, Begrenzung der Arbeit in Arbeit (WIP-Limit).','Projektabschluss: Abnahme, Übergabeprotokoll, Lessons Learned.'],
  [['Wer verantwortet im Scrum das Product Backlog?','der Product Owner',['der Scrum Master','der Kunde allein','das Controlling']],['Wie lange dauert ein Daily Scrum?','15 Minuten',['1 Stunde','einen Tag','eine Woche']]])
]);
ADD('tech-werkstoff',[
 T('wt-tribologie','Verschleiß, Reibung und Schmierung','Tribologie im Maschinen- und Anlagenbau.',
  ['Verschleißmechanismen: Abrasion, Adhäsion, Oberflächenzerrüttung (Pitting), tribochemische Reaktion.','Reibungszustände: Festkörper-, Misch- und Flüssigkeitsreibung (Stribeck-Kurve).','Schmierstoffe: Öle (Viskosität nach ISO VG), Fette (NLGI-Klasse), Festschmierstoffe (Graphit, MoS₂).','Verschleißschutz: Härten, Nitrieren, Beschichten, passende Werkstoffpaarung.'],
  [['Welcher Reibungszustand ist für Gleitlager im Betrieb anzustreben?','Flüssigkeitsreibung',['Festkörperreibung','Mischreibung','Haftreibung']]])
]);
ADD('tech-zeichnen',[
 T('tz-fem','FEM und Simulation','Bauteile am Rechner prüfen.',
  ['Finite-Elemente-Methode: Bauteil wird in kleine Elemente vernetzt, Spannungen und Verformungen werden numerisch berechnet.','Ablauf: Geometrie → Werkstoff → Randbedingungen (Lagerung) → Lasten → Vernetzung → Lösen → Auswerten.','Vergleichsspannung nach von Mises mit zulässiger Spannung vergleichen.','Fehlerquellen: falsche Lagerung, Spannungsspitzen an scharfen Ecken (Singularitäten), zu grobes Netz.','Ergebnisse immer mit einer Handrechnung plausibilisieren.'],
  [['Was ist bei FEM-Ergebnissen an scharfen Innenecken zu beachten?','Spannungsspitzen können Singularitäten sein',['dort ist die Spannung immer null','scharfe Ecken sind ideal','das Netz spielt keine Rolle']]])
]);

/* ---------------- TECHNIKER ELEKTROTECHNIK ---------------- */
S('et-gleich','tet','Gleichstromtechnik',[
 T('etx-netz','Widerstandsnetzwerke und Kirchhoff','Reihen-, Parallel- und gemischte Schaltungen.',
  ['Ohmsches Gesetz U = R · I. Leistung P = U · I = I² · R = U²/R.','Reihe: R_ges = R₁ + R₂ + …, gleicher Strom, Spannungen addieren sich.','Parallel: 1/R_ges = 1/R₁ + 1/R₂ + …, gleiche Spannung; zwei Widerstände: R = R₁·R₂/(R₁+R₂).','Knotenregel: Σ I_zu = Σ I_ab. Maschenregel: Σ U = 0 in jeder Masche.','Widerstand eines Leiters R = l / (κ · A); Temperaturabhängigkeit R_ϑ = R₂₀ · (1 + α · Δϑ).'],
  [['Wie groß ist R_ges von 100 Ω parallel 100 Ω?','50 Ω',['200 Ω','100 Ω','25 Ω']],['Was sagt die Maschenregel?','Die Summe der Spannungen in einer Masche ist null',['Die Ströme in einem Knoten sind gleich','R ist konstant','P = U · I']]],'rnetz'),
 T('etx-teiler','Spannungsteiler und Brückenschaltung','Spannungen gezielt teilen und messen.',
  ['Unbelasteter Teiler: U₂ = U · R₂ / (R₁ + R₂).','Belasteter Teiler: R_L liegt parallel zu R₂ ⇒ U₂ sinkt. Faustregel: Querstrom ≥ 10 · Laststrom für stabile Spannung.','Wheatstone-Brücke: abgeglichen, wenn R₁/R₂ = R₃/R₄ ⇒ Brückenspannung 0.','Anwendung: Messbrücken mit Dehnungsmessstreifen und Pt100, Pegelanpassung von Signalen.'],
  [['Wann ist eine Wheatstone-Brücke abgeglichen?','R₁/R₂ = R₃/R₄',['R₁ = R₂ = R₃ = R₄ immer','U = 0 an der Quelle','I = 0 im ganzen Kreis']]],'teiler'),
 T('etx-kondensator','Kondensator und Spule','Energiespeicher und Schaltvorgänge.',
  ['Kapazität C = Q / U, Plattenkondensator C = ε₀ · ε_r · A / d. Energie W = ½ · C · U².','Zeitkonstante RC-Glied τ = R · C; nach τ 63 %, nach 5τ ca. 99 % geladen.','Spule: Induktivität L, Energie W = ½ · L · I². Zeitkonstante RL-Glied τ = L / R.','Beim Abschalten einer Spule entsteht eine hohe Induktionsspannung ⇒ Freilaufdiode bei Relais- und Ventilspulen.','Reihenschaltung von Kondensatoren: 1/C = 1/C₁ + 1/C₂; Parallelschaltung: C = C₁ + C₂.'],
  [['Wozu dient eine Freilaufdiode an einer Relaisspule?','sie begrenzt die Abschaltspannung der Spule',['sie erhöht den Strom','sie richtet die Netzspannung gleich','sie misst die Temperatur']],['Wie viel Prozent der Endspannung erreicht ein RC-Glied nach t = τ?','ca. 63 %',['ca. 37 %','ca. 99 %','50 %']]],'rc'),
 T('etx-feld','Elektrisches und magnetisches Feld','Grundlagen für Maschinen und Sensoren.',
  ['Elektrische Feldstärke E = U / d (V/m). Kraft auf Ladung F = Q · E.','Magnetfeld um einen Leiter; Durchflutung Θ = I · N; magnetische Flussdichte B in Tesla.','Lorentzkraft: F = B · I · l (Motorprinzip).','Induktion: u = N · ΔΦ / Δt (Generator- und Transformatorprinzip), Lenzsche Regel.','Anwendung: Hallsensor, induktiver Näherungsschalter, Schütz, Elektromotor.'],
  [['Welche Kraft treibt einen Elektromotor an?','Lorentzkraft',['Gewichtskraft','Reibungskraft','Coulombkraft zwischen Platten']]])
]);
S('et-wechsel','tet','Wechselstromtechnik',[
 T('etx-sinus','Wechselgrößen','Kenngrößen sinusförmiger Spannungen.',
  ['u(t) = û · sin(ωt + φ), ω = 2πf. Netz: 50 Hz, T = 20 ms.','Effektivwert U = û / √2 (Sinus). 230 V Netz ⇒ Scheitelwert ca. 325 V.','Gleichrichtwert |u|‾ = 0,637 · û; Formfaktor = Effektivwert / Gleichrichtwert = 1,11.','Phasenverschiebung φ zwischen Spannung und Strom bei Spule und Kondensator.'],
  [['Welchen Scheitelwert hat die 230-V-Netzspannung?','ca. 325 V',['230 V','400 V','163 V']],['Wie lang ist die Periodendauer bei 50 Hz?','20 ms',['50 ms','2 ms','10 ms']]]),
 T('etx-impedanz','Komplexe Wechselstromrechnung','Widerstände von R, L und C.',
  ['Induktiver Blindwiderstand X_L = ωL = 2πfL: Strom eilt der Spannung um 90° nach.','Kapazitiver Blindwiderstand X_C = 1/(ωC): Strom eilt um 90° vor.','Impedanz Z = R + jX, Betrag |Z| = √(R² + X²), φ = arctan(X/R).','Reihenschaltung: Impedanzen addieren. Parallelschaltung: Admittanzen Y = 1/Z addieren.','Merkhilfe: „Beim Kondensator eilt der Strom vor, bei Induktivitäten kommt er zu spät.“'],
  [['Wie verhält sich X_C, wenn die Frequenz steigt?','X_C sinkt',['X_C steigt','X_C bleibt gleich','X_C wird negativ unendlich']],['Wo eilt der Strom der Spannung nach?','an der Spule',['am Kondensator','am Widerstand','nirgends']]],'impedanz'),
 T('etx-leistung','Wirk-, Blind- und Scheinleistung','Leistung im Wechsel- und Drehstromnetz.',
  ['Scheinleistung S = U · I (VA), Wirkleistung P = S · cos φ (W), Blindleistung Q = S · sin φ (var). S² = P² + Q².','Drehstrom: S = √3 · U_L · I_L.','Leistungsfaktor cos φ = P / S; niedriger cos φ belastet Leitungen und Transformatoren.','Wirkarbeit W = P · t in kWh; Blindarbeit wird bei Großkunden zusätzlich abgerechnet.'],
  [['Welche Einheit hat die Blindleistung?','var',['W','VA','kWh']],['Wie berechnet man die Scheinleistung im Drehstromnetz?','S = √3 · U · I',['S = 3 · U · I','S = U · I · cos φ','S = U² · R']]],'wleistung'),
 T('etx-kompensation','Blindleistungskompensation','Den Leistungsfaktor verbessern.',
  ['Induktive Verbraucher (Motoren, Drosseln) benötigen Blindleistung; Kondensatoren liefern sie vor Ort.','Erforderliche Kondensatorleistung Q_C = P · (tan φ₁ − tan φ₂).','Arten: Einzel-, Gruppen- und Zentralkompensation (mit Blindleistungsregler).','Bei Oberschwingungen verdrosselte Anlagen einsetzen, um Resonanzen zu vermeiden.','Ziel meist cos φ ≈ 0,9 bis 0,95; Überkompensation vermeiden.'],
  [['Womit wird induktive Blindleistung kompensiert?','mit Kondensatoren',['mit Spulen','mit Widerständen','mit Dioden']]],'kompensation'),
 T('etx-schwingkreis','Schwingkreise und Filter','Resonanz und Frequenzgang.',
  ['Resonanzfrequenz f₀ = 1 / (2π · √(LC)); dort gilt X_L = X_C.','Reihenschwingkreis: bei Resonanz Impedanz minimal (= R), Strom maximal.','Parallelschwingkreis: bei Resonanz Impedanz maximal.','RC-Tiefpass lässt tiefe Frequenzen durch; Grenzfrequenz f_g = 1 / (2πRC), dort −3 dB und 45°.','Anwendung: Entstörfilter, Signalaufbereitung, Oberschwingungsfilter.'],
  [['Was gilt im Reihenschwingkreis bei Resonanz?','Die Impedanz ist minimal',['Die Impedanz ist maximal','Der Strom ist null','X_L ist doppelt so groß wie X_C']]],'resonanz')
]);
S('et-energie','tet','Energietechnik und Elektroinstallation',[
 T('etx-netzsysteme','Netzsysteme und Schutz gegen elektrischen Schlag','TN, TT, IT und Abschaltbedingungen.',
  ['TN-S: Schutz- und Neutralleiter getrennt; TN-C: PEN-Leiter (mind. 10 mm² Cu); TN-C-S: Kombination.','TT: Körper über eigenen Anlagenerder geerdet ⇒ meist RCD nötig.','IT: kein aktiver Leiter direkt geerdet, erster Fehler wird nur gemeldet (Isolationsüberwachung) – Krankenhaus, Industrie.','Abschaltzeit in TN-Systemen 230 V für Endstromkreise bis 32 A: 0,4 s; Verteilerstromkreise 5 s. TT: 0,2 s.','Zusätzlicher Schutz: RCD mit I_ΔN ≤ 30 mA für Steckdosen bis 32 A und Endstromkreise für Leuchten in Wohnungen.'],
  [['In welchem Netzsystem führt der erste Körperschluss nicht zur Abschaltung?','IT-System',['TN-C','TN-S','TT']],['Welcher Bemessungsfehlerstrom gilt für den zusätzlichen Schutz?','30 mA',['300 mA','10 A','3 mA']],['Wie lang darf die Abschaltzeit im TN-System (230 V, Endstromkreis ≤ 32 A) höchstens sein?','0,4 s',['5 s','0,04 s','2 s']]]),
 T('etx-leitung','Leitungsdimensionierung','Querschnitt, Absicherung und Spannungsfall.',
  ['Bedingung: I_B ≤ I_n ≤ I_z (Betriebsstrom ≤ Nennstrom der Sicherung ≤ Belastbarkeit der Leitung) und I₂ ≤ 1,45 · I_z.','Belastbarkeit nach Verlegeart (A1, B1, B2, C, E …), Häufung und Umgebungstemperatur reduzieren.','Spannungsfall Wechselstrom ΔU = 2 · l · I · cos φ / (κ · A); Drehstrom ΔU = √3 · l · I · cos φ / (κ · A). κ_Cu ≈ 56 m/(Ω·mm²).','Empfehlung: max. 3 % vom Zähler bis zum Verbraucher (DIN 18015-1).','Kurzschlussschutz und Abschaltbedingung (Schleifenimpedanz) prüfen.'],
  [['Wie lautet die Grundbedingung für den Überlastschutz?','I_B ≤ I_n ≤ I_z',['I_z ≤ I_n ≤ I_B','I_n ≥ 2 · I_z','I_B = I_z = 0']],['Welcher Spannungsfall wird vom Zähler bis zum Verbraucher empfohlen?','höchstens 3 %',['höchstens 10 %','höchstens 0,1 %','beliebig']]],'spfall'),
 T('etx-trafo','Transformatoren','Spannung und Strom umsetzen.',
  ['Übersetzungsverhältnis ü = U₁/U₂ = N₁/N₂ = I₂/I₁ (idealer Trafo).','Verluste: Eisenverluste (Leerlauf, konstant), Kupferverluste (lastabhängig, ~ I²).','Kurzschlussspannung u_k (%) bestimmt den Kurzschlussstrom: I_k = I_N · 100 % / u_k.','Drehstromtrafos: Schaltgruppen wie Dyn5 (Ortsnetz 20 kV / 0,4 kV).','Sicherheitstransformator für SELV (max. 50 V AC / 120 V DC).'],
  [['Wie verhalten sich die Ströme beim idealen Transformator?','umgekehrt zum Spannungsverhältnis',['wie die Spannungen','sie sind gleich','sie sind null']],['Welche Spannung darf SELV (Wechselspannung) höchstens haben?','50 V',['230 V','12 V','120 V']]],'trafo'),
 T('etx-arbeitssicherheit','Arbeiten an elektrischen Anlagen','Fünf Sicherheitsregeln und Prüfungen.',
  ['Fünf Sicherheitsregeln: 1. Freischalten, 2. gegen Wiedereinschalten sichern, 3. Spannungsfreiheit feststellen, 4. Erden und kurzschließen, 5. benachbarte, unter Spannung stehende Teile abdecken oder abschranken.','Elektrofachkraft, elektrotechnisch unterwiesene Person, Laie: Aufgaben nur nach Qualifikation (DGUV Vorschrift 3, DIN VDE 0105-100).','Wiederkehrende Prüfung: ortsfeste Anlagen Richtwert 4 Jahre, ortsveränderliche Geräte Richtwert 6 Monate (Baustelle 3 Monate) – Fristen per Gefährdungsbeurteilung festlegen.','Erstprüfung nach DIN VDE 0100-600: Besichtigen, Erproben, Messen (Isolationswiderstand, Schleifenimpedanz, RCD).'],
  [['Was ist die dritte der fünf Sicherheitsregeln?','Spannungsfreiheit feststellen',['Freischalten','Erden und kurzschließen','Abdecken']],['Was wird bei der Erstprüfung einer Anlage gemessen?','u. a. Isolationswiderstand und Schleifenimpedanz',['nur die Farbe der Leitungen','der Stromverbrauch des Vormonats','die Raumtemperatur']]]),
 T('etx-erneuerbar','Erneuerbare Energien und Speicher','PV, Wind, Speicher und Netzintegration.',
  ['Photovoltaik: Leistung in kWp (bei STC 1000 W/m², 25 °C), Jahresertrag in Deutschland ca. 900–1100 kWh/kWp.','Wechselrichter wandelt Gleich- in Wechselstrom, MPP-Tracker sucht den Punkt maximaler Leistung.','Batteriespeicher: Kapazität in kWh, Lade-/Entladeleistung in kW, Zyklen, Wirkungsgrad.','Netzanschluss nach VDE-AR-N 4105 (Niederspannung): Einspeisemanagement, Blindleistungsbereitstellung.','Wärmepumpe: Leistungszahl/JAZ = Wärme / elektrische Energie, typisch 3–4,5.'],
  [['Wofür steht kWp bei PV-Anlagen?','Spitzenleistung unter Standard-Testbedingungen',['Kilowatt pro Stunde','Kosten pro Watt','Kapazität des Speichers']]])
]);
S('et-maschinen','tet','Elektrische Maschinen und Antriebe',[
 T('etx-asm','Drehstrom-Asynchronmotor','Der Standardantrieb der Industrie.',
  ['Drehfeld durch drei um 120° versetzte Wicklungen; Synchrondrehzahl n_s = 60 · f / p.','Der Läufer dreht etwas langsamer (Schlupf s = (n_s − n)/n_s, typisch 2–8 %).','Stern-Dreieck-Anlauf: Anlaufstrom und Anlaufmoment sinken auf 1/3.','Typenschild: Nennleistung (abgegeben, mechanisch), Spannung (Δ/Y, z. B. 230/400 V), Strom, cos φ, Drehzahl, Effizienzklasse.','Effizienzklassen IE1–IE5; in der EU gilt für viele Drehstrommotoren 0,75–1000 kW mindestens IE3.'],
  [['Welche Synchrondrehzahl hat ein 4-poliger Motor an 50 Hz?','1500 1/min',['3000 1/min','1000 1/min','750 1/min']],['Auf welchen Anteil sinkt der Anlaufstrom beim Stern-Dreieck-Anlauf?','1/3',['1/2','1/√3','1/9']]],'schlupf'),
 T('etx-weitere','Gleichstrom-, Synchron-, Servo- und Schrittmotoren','Antriebe für besondere Aufgaben.',
  ['Gleichstrommotor: Drehzahl über Ankerspannung einstellbar; Nebenschluss-, Reihenschluss-, permanenterregte Bauform.','Synchronmotor: Läufer dreht genau mit der Drehfelddrehzahl; Permanentmagnet-Synchronmotor (PMSM) als Servoantrieb.','Servoantrieb: Motor mit Geber (Resolver/Encoder) im geschlossenen Lage- und Drehzahlregelkreis.','Schrittmotor: Positionieren ohne Rückführung, Gefahr von Schrittverlusten.','Betriebsarten S1 Dauerbetrieb, S2 Kurzzeitbetrieb, S3 Aussetzbetrieb; Schutzarten IP (z. B. IP55), Isolierstoffklassen (F = 155 °C).'],
  [['Welcher Motor positioniert ohne Rückmeldung, kann aber Schritte verlieren?','Schrittmotor',['Servomotor','Asynchronmotor mit Geber','Gleichstrom-Reihenschlussmotor']],['Was bedeutet die erste Ziffer der IP-Schutzart?','Schutz gegen Fremdkörper/Berührung',['Schutz gegen Wasser','Leistungsklasse','Isolierstoffklasse']]]),
 T('etx-fu','Frequenzumrichter und Softstarter','Drehzahl stufenlos verstellen.',
  ['Aufbau Frequenzumrichter: Gleichrichter – Zwischenkreis (Kondensator) – Wechselrichter (IGBT mit PWM).','U/f-Kennlinie: Spannung proportional zur Frequenz, damit der Fluss konstant bleibt; Vektorregelung für hohe Dynamik.','Vorteile: sanfter Anlauf, Energieeinsparung bei Pumpen und Lüftern (P ~ n³).','Bremsen: Bremswiderstand (Bremschopper) oder Netzrückspeisung.','EMV: geschirmte Motorleitung, Netzfilter; RCD Typ B bei FU in Drehstromnetzen.'],
  [['Wie hängt die Leistung eines Lüfters von der Drehzahl ab?','P ~ n³',['P ~ n','P ~ √n','unabhängig']],['Welchen RCD-Typ braucht man meist bei Drehstrom-Frequenzumrichtern?','Typ B',['Typ AC','Typ A','keinen']]]),
 T('etx-antriebsauslegung','Antriebe auslegen','Moment, Leistung und Lastkennlinien.',
  ['Mechanische Leistung P = M · ω = 2π · M · n / 60; mit n in 1/min: M = 9550 · P(kW) / n.','Lastkennlinien: konstantes Moment (Förderband, Hubwerk), quadratisches Moment (Pumpe, Lüfter), konstante Leistung (Wickler).','Beschleunigungsmoment M_B = J · α; Massenträgheit über Getriebe: J_Motor = J_Last / i².','Vier-Quadranten-Betrieb: Motor- und Generatorbetrieb in beiden Drehrichtungen.','Getriebe: Übersetzung i = n₁/n₂, Moment steigt mit i (abzüglich Wirkungsgrad).'],
  [['Welches Lastmoment hat ein Förderband typischerweise?','konstantes Moment',['quadratisches Moment','konstante Leistung','kein Moment']]],'torsion')
]);
S('et-leistungselektronik','tet','Elektronik und Leistungselektronik',[
 T('etx-halbleiter','Dioden, Transistoren und Thyristoren','Bauelemente der Leistungselektronik.',
  ['Diode: leitet in Durchlassrichtung ab ca. 0,7 V (Si). Z-Diode zur Spannungsstabilisierung.','Bipolartransistor als Schalter: kleiner Basisstrom steuert großen Kollektorstrom.','MOSFET (spannungsgesteuert, schnell, kleine Leistungen bis mittlere) und IGBT (hohe Spannungen und Ströme, Frequenzumrichter).','Thyristor: zündet per Gatestrom, löscht erst bei Stromnulldurchgang ⇒ Phasenanschnittsteuerung.','Kühlung: Verlustleistung über Kühlkörper abführen, Wärmewiderstand R_th beachten.'],
  [['Welches Bauteil steckt meist im Wechselrichter eines Frequenzumrichters?','IGBT',['Z-Diode','Glühlampe','Relais']],['Wann löscht ein Thyristor?','wenn der Strom null wird',['sobald das Gate abgeschaltet wird','nie','bei 0,7 V']]]),
 T('etx-gleichrichter','Gleichrichter, Wechselrichter und PWM','Strom umformen.',
  ['B2U-Brücke (einphasig): U_d ≈ 0,9 · U. B6U-Brücke (Drehstrom): U_di ≈ 1,35 · U_L (400 V ⇒ ca. 540 V Zwischenkreis).','Glättung mit Kondensator; Restwelligkeit sinkt mit größerer Kapazität.','Gesteuerte Gleichrichter (Thyristoren) stellen die Gleichspannung über den Steuerwinkel ein.','PWM: mittlere Spannung U_m = U · Tastgrad; hohe Taktfrequenz, Glättung durch Induktivität der Last.','Schaltnetzteil: hohe Frequenz ⇒ kleiner Trafo, hoher Wirkungsgrad.'],
  [['Welche Zwischenkreisspannung entsteht etwa aus einem 400-V-Drehstromnetz mit B6U?','ca. 540 V',['ca. 230 V','ca. 400 V','ca. 325 V']]],'gleichrichter'),
 T('etx-opv','Operationsverstärker','Analoge Signale verarbeiten.',
  ['Idealer OPV: unendliche Verstärkung, unendlicher Eingangswiderstand, U_D = 0 in Gegenkopplung.','Invertierender Verstärker: V = −R₂/R₁. Nichtinvertierender: V = 1 + R₂/R₁. Impedanzwandler: V = 1.','Komparator (ohne Gegenkopplung) und Schmitt-Trigger (Mitkopplung, Hysterese).','Weitere Schaltungen: Addierer, Subtrahierer, Integrierer (I-Regler), Differenzierer.'],
  [['Welche Verstärkung hat ein Impedanzwandler (Spannungsfolger)?','1',['0','−1','unendlich']]],'opv')
]);
S('et-mess','tet','Messtechnik und Sensorik',[
 T('etx-messfehler','Messfehler und Messgeräte','Genau und richtig messen.',
  ['Systematische Fehler (gleichbleibend, korrigierbar) und zufällige Fehler (streuen, statistisch auswerten).','Klassengenauigkeit: Fehler = Klasse · Messbereichsendwert / 100 ⇒ im oberen Drittel des Bereichs messen.','Messbereichserweiterung: Strom mit Nebenwiderstand (Shunt), Spannung mit Vorwiderstand.','Strommessung in Reihe (Amperemeter klein), Spannungsmessung parallel (Voltmeter groß).','Oszilloskop: zeitlicher Verlauf, Amplitude, Periodendauer, Phasenverschiebung; Tastkopf 10:1.'],
  [['Wie wird ein Strommesser angeschlossen?','in Reihe zum Verbraucher',['parallel zum Verbraucher','gar nicht','an den Schutzleiter']],['Wie erweitert man den Messbereich eines Strommessers?','mit einem Nebenwiderstand (Shunt)',['mit einem Vorwiderstand','mit einem Kondensator','mit einer Spule in Reihe']]],'messbereich'),
 T('etx-sensoren','Sensoren für Prozessgrößen','Temperatur, Druck, Durchfluss, Füllstand.',
  ['Temperatur: Pt100/Pt1000 (R = R₀ · (1 + 0,00385 · ϑ)), Thermoelement (Thermospannung, z. B. Typ K), NTC.','Pt100 in Drei- oder Vierleiterschaltung, damit der Leitungswiderstand nicht verfälscht.','Druck: Dehnungsmessstreifen, piezoresistiv, kapazitiv. Relativ-, Absolut- und Differenzdruck.','Durchfluss: magnetisch-induktiv (leitfähige Flüssigkeit), Coriolis (Massenstrom), Wirbel, Ultraschall, Wirkdruck.','Füllstand: Radar, Ultraschall, hydrostatisch, Grenzstand mit Vibration oder kapazitiv.'],
  [['Welches Durchflussmessgerät misst direkt den Massenstrom?','Coriolis-Messgerät',['magnetisch-induktiv','Ultraschall','Schwebekörper']],['Warum schließt man einen Pt100 in Vierleitertechnik an?','damit der Leitungswiderstand das Ergebnis nicht verfälscht',['weil er vier Pole hat','um Strom zu sparen','wegen der Schutzart']]],'pt100'),
 T('etx-signale','Signalübertragung und Einheitssignale','Messwerte störsicher übertragen.',
  ['Einheitssignale: 4 … 20 mA (Live-Zero erkennt Drahtbruch), 0 … 10 V.','Zweileitertechnik: Messumformer wird über die Signalschleife versorgt.','Störungen vermeiden: geschirmte, verdrillte Leitungen, Schirm einseitig/beidseitig nach Konzept, Trennverstärker gegen Masseschleifen.','Digital: HART (auf 4–20 mA aufmoduliert), IO-Link, Feldbus, Ethernet-APL.','SPS-Analogwerte werden normiert, z. B. 0 … 27648 ↔ Messbereich.'],
  [['Welchen Vorteil hat 4 … 20 mA gegenüber 0 … 20 mA?','Drahtbruch wird erkannt (Live Zero)',['höhere Genauigkeit immer','kein Kabel nötig','geringere Kosten']]],'einheitssignal'),
 T('etx-messfehler2','Messunsicherheit und Statistik','Messergebnisse richtig angeben.',
  ['Mittelwert x̄ und Standardabweichung s aus mehreren Messungen.','Messergebnis = Messwert ± Messunsicherheit (mit Einheit).','Fehlerfortpflanzung: bei Summen addieren sich absolute, bei Produkten relative Fehler (Größtfehler).','Kalibrierung und Rückführbarkeit sichern die Vergleichbarkeit.'],
  [['Wie addieren sich die Größtfehler bei einem Produkt (z. B. P = U · I)?','die relativen Fehler addieren sich',['die absoluten Fehler addieren sich','sie heben sich auf','sie multiplizieren sich']]],'messfehler')
]);
S('et-steuerung','tet','Steuerungstechnik, SPS und Bussysteme',[
 T('etx-grafcet','GRAFCET','Ablaufsteuerungen normgerecht beschreiben.',
  ['GRAFCET nach DIN EN 60848: Schritte (Rechteck, Anfangsschritt doppelt umrandet), Transitionen mit Bedingungen, Wirkungsverbindungen.','Aktionen: kontinuierlich wirkend (solange Schritt aktiv) oder speichernd (S := 1 beim Aktivieren, R := 0).','Verzweigungen: alternativ (ODER, einfacher Strich) und parallel (UND, Doppelstrich).','Zeitbedingungen, z. B. 5s/X3 = 5 Sekunden nach Aktivierung von Schritt 3.','Umsetzung in der SPS mit Schrittketten (SR-Speicher oder Ablaufsprache).'],
  [['Wie wird der Anfangsschritt im GRAFCET dargestellt?','doppelt umrandetes Rechteck',['Kreis','Raute','gestrichelte Linie']],['Wie ist eine Parallelverzweigung gekennzeichnet?','Doppelstrich',['einfacher Strich','Pfeil','Stern']]]),
 T('etx-sps','SPS-Programmierung nach IEC 61131-3','Bausteine, Datentypen und Normierung.',
  ['Zyklische Arbeitsweise: Prozessabbild der Eingänge lesen, Programm bearbeiten, Ausgänge schreiben; Zykluszeit im ms-Bereich.','Sprachen: FUP, KOP, ST/SCL, Ablaufsprache (AS). Bausteine: Funktion (FC, ohne Gedächtnis), Funktionsbaustein (FB, mit Instanz-Datenbaustein).','Datentypen: BOOL, BYTE, WORD, INT, DINT, REAL, TIME; Typumwandlung beachten.','Analogwert-Normierung: Rohwert 0 … 27648 linear auf den Messbereich umrechnen.','Strukturierte Programmierung: Bibliotheken, wiederverwendbare FBs, Kommentare, Versionsverwaltung, Simulation vor Inbetriebnahme.'],
  [['Welcher Baustein hat ein Gedächtnis (Instanzdaten)?','Funktionsbaustein (FB)',['Funktion (FC)','Organisationsbaustein immer','Merker']],['Welcher Rohwert entspricht bei vielen SPS 100 % eines Analogsignals?','27648',['32767','1000','4096']]],'einheitssignal'),
 T('etx-bus','Bussysteme und Kommunikation','Feldgeräte und Steuerungen vernetzen.',
  ['Automatisierungspyramide: Feld – Steuerung – Prozessleit – Betriebsleit (MES) – Unternehmensleitebene (ERP).','PROFINET, EtherCAT, EtherNet/IP: Echtzeit-Ethernet. PROFIBUS DP und Modbus RTU: serielle Feldbusse (RS-485).','AS-Interface: einfache Sensoren/Aktoren über eine gelbe Zweidrahtleitung (Daten + Energie).','IO-Link: Punkt-zu-Punkt-Verbindung zum intelligenten Sensor, Parameter und Diagnose.','OPC UA: herstellerunabhängiger, sicherer Datenaustausch mit Informationsmodell (Industrie 4.0).'],
  [['Welches System verbindet einen einzelnen Sensor Punkt zu Punkt mit Parametrierung?','IO-Link',['PROFIBUS DP','AS-i','Ethernet-Hub']],['Was steht über der Steuerungsebene in der Automatisierungspyramide?','Prozessleitebene',['Feldebene','Sensorebene','Aktorebene']]]),
 T('etx-hmi','Visualisierung und HMI','Anlagen bedienen und beobachten.',
  ['HMI: Bedien- und Beobachtungsgerät oder Webserver; Prozessbilder, Trends, Rezepte, Meldungen.','Alarmkonzept: Prioritäten, Quittierung, keine Alarmflut.','Benutzerverwaltung mit Rollen und Passwörtern.','Ergonomie: klare Farben (Rot = Störung, Gelb = Warnung, Grün = OK), wenige Elemente pro Bild.'],
  [['Welche Farbe kennzeichnet in der Visualisierung üblicherweise eine Störung?','Rot',['Grün','Blau','Weiß']]]),
 T('etx-funksicherheit','Funktionale Sicherheit','Sicherheitsfunktionen bewerten.',
  ['Risikobeurteilung: Gefährdung erkennen, Risiko einschätzen und mindern.','Performance Level PL a … e nach DIN EN ISO 13849-1 (Maschinen) über den Risikographen (Schwere, Häufigkeit, Vermeidbarkeit).','SIL 1 … 4 nach IEC 61508 / IEC 61511 (Prozessindustrie).','Kategorien B, 1, 2, 3, 4: Struktur (z. B. zweikanalig mit Querschlusserkennung ab Kategorie 3).','Sicherheits-SPS bzw. Sicherheitsrelais, Not-Halt, Schutztürüberwachung, Lichtvorhang.'],
  [['Welche Norm definiert Performance Level für Maschinensteuerungen?','DIN EN ISO 13849-1',['ISO 9001','VDE 0100-410','IEC 61131-3']],['Welcher Performance Level steht für das höchste Sicherheitsniveau?','PL e',['PL a','PL c','PL 1']]])
]);
S('et-regelung','tet','Regelungstechnik',[
 T('etx-regelkreis','Regelkreis und Begriffe','Steuern oder regeln?',
  ['Steuerung: offene Wirkungskette, keine Rückmeldung. Regelung: geschlossener Kreis mit Rückführung der Regelgröße.','Größen: Führungsgröße w (Sollwert), Regelgröße x (Istwert), Regeldifferenz e = w − x, Stellgröße y, Störgröße z.','Glieder: Regler, Stellglied, Regelstrecke, Messeinrichtung.','Gütekriterien: bleibende Regelabweichung, Überschwingweite, Anregel- und Ausregelzeit, Stabilität.'],
  [['Wie lautet die Regeldifferenz?','e = w − x',['e = x − y','e = y − z','e = w + x']],['Was unterscheidet eine Regelung von einer Steuerung?','die Rückführung der Regelgröße',['der Einsatz einer SPS','die Größe der Anlage','der Strompreis']]]),
 T('etx-strecken','Regelstrecken','Verhalten aus der Sprungantwort erkennen.',
  ['P-Strecke: Ausgang folgt sofort proportional (x = K_S · y).','I-Strecke: Ausgang steigt stetig (Füllstand bei Zulauf ohne Ablauf), keine Selbstregelung.','PT1-Strecke: x(t) = K_S · Δy · (1 − e^(−t/T)), 63 % nach T.','PT2/PTn: S-förmige Sprungantwort, Kennwerte Verzugszeit T_u und Ausgleichszeit T_g; Regelbarkeit T_g/T_u (> 10 gut, < 3 schwierig).','Totzeit T_t: Ausgang reagiert erst verzögert (Förderband, lange Leitungen).'],
  [['Welche Strecke hat keinen Ausgleich (keine Selbstregelung)?','I-Strecke',['P-Strecke','PT1-Strecke','PT2-Strecke']],['Wann gilt eine Strecke als gut regelbar?','wenn T_g / T_u > 10',['wenn T_u > T_g','wenn T_g / T_u < 1','immer']]],'pt1'),
 T('etx-regler','Regler: P, I, PI, PID','Reglertypen und ihr Verhalten.',
  ['P-Regler: y = K_P · e, schnell, aber bleibende Regelabweichung (bei P-Strecken).','I-Regler: integriert die Regeldifferenz, keine bleibende Abweichung, langsam. Nachstellzeit T_n.','PI-Regler: schnell und ohne bleibende Abweichung – am häufigsten eingesetzt.','D-Anteil (Vorhaltzeit T_v) reagiert auf die Änderungsgeschwindigkeit, dämpft, aber empfindlich gegen Messrauschen.','Unstetige Regler: Zweipunkt (Bimetall, Heizung, Schaltdifferenz), Dreipunkt (Stellmotor auf/zu/halt).'],
  [['Welcher Regler hat eine bleibende Regelabweichung an einer P-Strecke?','P-Regler',['PI-Regler','I-Regler','PID-Regler']],['Welcher Anteil reagiert auf die Änderungsgeschwindigkeit der Regeldifferenz?','D-Anteil',['P-Anteil','I-Anteil','Totzeit']]]),
 T('etx-einstellung','Reglereinstellung','Parameter nach Faustformeln finden.',
  ['Ziegler-Nichols (Schwingversuch): P: K_P = 0,5 K_krit. PI: K_P = 0,45 K_krit, T_n = 0,85 T_krit. PID: K_P = 0,6 K_krit, T_n = 0,5 T_krit, T_v = 0,125 T_krit.','Chien-Hrones-Reswick (CHR) und T-Summen-Regel aus der Sprungantwort der Strecke.','Danach empirisch nachoptimieren und mit Simulation prüfen.','Erweiterte Strukturen: Kaskadenregelung (Hilfsregelgröße), Störgrößenaufschaltung, Verhältnisregelung.'],
  [['Welche Nachstellzeit empfiehlt Ziegler-Nichols für einen PI-Regler?','T_n = 0,85 · T_krit',['T_n = 0,5 · T_krit','T_n = T_krit','T_n = 0,125 · T_krit']]],'zn')
]);
S('et-prozessleit','tet','Prozessleittechnik und Explosionsschutz',[
 T('etx-pltstelle','R&I-Fließbilder und PLT-Stellen','Prozesse zeichnerisch beschreiben.',
  ['R&I-Fließbild (Rohrleitungs- und Instrumentenfließbild) zeigt Apparate, Leitungen, Armaturen und PLT-Stellen.','Kennbuchstaben (DIN EN 62424): Erstbuchstabe Messgröße – T Temperatur, P Druck, F Durchfluss, L Füllstand, Q Qualität.','Folgebuchstaben Verarbeitung: I Anzeige, R Registrierung, C Regelung, S Schaltung, A Alarm (H/L hoch/tief), Z Schutz.','Beispiel TIC 101: Temperatur – Anzeige – Regelung, Stelle 101.'],
  [['Was bedeutet FIC?','Durchfluss anzeigen und regeln',['Füllstand Alarm','Temperatur registrieren','Druck schalten']],['Welcher Buchstabe steht für Füllstand?','L',['F','P','T']]]),
 T('etx-leitsystem','Prozessleitsysteme','Große Anlagen führen und überwachen.',
  ['Aufgaben: Prozessführung, Überwachung, Stabilisierung, Sicherung, Optimierung, Bilanzierung.','Aufbau: Bedien- und Engineeringstationen, Server, Automatisierungsstationen, dezentrale Peripherie.','Redundanz von Steuerungen, Netzwerk und Stromversorgung für hohe Verfügbarkeit.','Rezeptsteuerung (Batch, z. B. nach ISA-88), Alarmmanagement, Trends und Archive.','Anbindung an MES/ERP, Fernwartung über gesicherte Zugänge.'],
  [['Wozu dient Redundanz im Leitsystem?','hohe Verfügbarkeit bei Ausfall einzelner Komponenten',['geringere Kosten','schnellere Bedienung','weniger Kabel']]]),
 T('etx-ex','Explosionsschutz (ATEX)','Zonen, Geräte und Zündschutzarten.',
  ['Explosionsdreieck: brennbarer Stoff, Sauerstoff, Zündquelle.','Zonen Gas: 0 (ständig/langzeitig), 1 (gelegentlich), 2 (selten und kurzzeitig). Staub: 20, 21, 22.','Gerätekategorien 1 (Zone 0/20), 2 (Zone 1/21), 3 (Zone 2/22).','Zündschutzarten: Ex d druckfeste Kapselung, Ex e erhöhte Sicherheit, Ex i Eigensicherheit, Ex p Überdruckkapselung, Ex m Vergusskapselung.','Temperaturklassen: T1 450 °C … T4 135 °C … T6 85 °C maximale Oberflächentemperatur.'],
  [['In welcher Zone ist explosionsfähige Gasatmosphäre ständig vorhanden?','Zone 0',['Zone 1','Zone 2','Zone 22']],['Welche maximale Oberflächentemperatur hat Temperaturklasse T4?','135 °C',['450 °C','85 °C','200 °C']],['Wofür steht Ex i?','Eigensicherheit',['druckfeste Kapselung','Ölkapselung','erhöhte Sicherheit']]])
]);
S('et-ikt','tet','Informations- und Kommunikationstechnik',[
 T('etx-subnetz','IP-Adressen und Subnetting','Netze planen.',
  ['IPv4-Adresse: 4 Oktette, z. B. 10.0.5.17; private Bereiche 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.','Präfix /n = Anzahl Netzbits; nutzbare Hosts = 2^(32−n) − 2.','Netzadresse (alle Hostbits 0) und Broadcast (alle Hostbits 1) sind nicht für Hosts nutzbar.','Gateway verbindet ins nächste Netz, DNS löst Namen auf, DHCP vergibt Adressen automatisch.','VLANs trennen Netze logisch auf demselben Switch (Office und Produktion).'],
  [['Ist 192.168.1.20 eine private Adresse?','ja',['nein','nur in IPv6','nur nachts']],['Wofür ist DHCP zuständig?','automatische Vergabe von IP-Adressen',['Namensauflösung','Verschlüsselung','Routing zwischen Kontinenten']]],'subnetz'),
 T('etx-uebertragung','Übertragungstechnik und Medien','Kupfer, Glasfaser, Funk.',
  ['Twisted Pair (Cat 6/6A/7): bis 100 m je Strecke für Ethernet.','Lichtwellenleiter: Multimode (kürzere Strecken) und Singlemode (große Entfernungen), unempfindlich gegen EMV.','Funk: WLAN, 5G-Campusnetze, Bluetooth; Bandbreite und Reichweite abwägen.','Dämpfung in dB, Bitrate in bit/s, Bandbreite in Hz.'],
  [['Welches Medium ist unempfindlich gegenüber elektromagnetischen Störungen?','Lichtwellenleiter',['ungeschirmtes Kupferkabel','Funk','Koaxialkabel ohne Schirm']],['Wie lang darf eine Twisted-Pair-Ethernetstrecke höchstens sein?','100 m',['10 m','1000 m','5 km']]]),
 T('etx-iot','Edge, Cloud und Datenanalyse','Daten aus Anlagen nutzen.',
  ['Edge-Computing: Daten nahe an der Maschine vorverarbeiten, Cloud für Speicherung und Auswertung.','Protokolle: OPC UA, MQTT (Publish/Subscribe, leichtgewichtig).','Datenbanken: relational (Tabellen, SQL) für Prozessdaten und Rezepte.','Anwendungen: Zustandsüberwachung (Condition Monitoring), vorausschauende Wartung (Predictive Maintenance).'],
  [['Welches Protokoll arbeitet nach dem Publish/Subscribe-Prinzip?','MQTT',['FTP','SMTP','RS-232']]])
]);
})();
