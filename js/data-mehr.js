/* Lernfix – Zusatzaufgaben Wirtschaft und Personal, neue Rechentrainer.
   Eigenständig für Lernfix geschrieben. Werte Stand 2026 (Sozialversicherung: RV 18,6 %, AV 2,6 %,
   KV 14,6 % + Zusatzbeitrag Ø 2,9 %, PV 3,6 % + 0,6 % Kinderlosenzuschlag; Mindestlohn 13,90 €).
   Format einer Frage: [Frage, richtige Antwort, [falsche Antworten], Erklärung] */
(function(){
const LF = window.LF;
const R = (a,b,st=1)=>{const n=Math.floor((b-a)/st);return +(a+st*Math.floor(Math.random()*(n+1))).toFixed(6)};
const P = arr=>arr[Math.floor(Math.random()*arr.length)];
const f = (x,d=2)=>{const r=Math.round(x*10**d)/10**d;return r.toLocaleString('de-DE',{minimumFractionDigits:d===2&&Math.abs(r)>=1&&r%1?2:0,maximumFractionDigits:d})};
const e2 = x=>f(x,2)+' €';
const G = LF.gen;
const T = (id,t,d,k,q,g,x)=>({id,t,d,k,q:q||[],g:g||null,x:x||''});
const S = id=>LF.subjects.find(s=>s.id===id);
const top = id=>{for(const s of LF.subjects)for(const t of s.topics)if(t.id===id)return t};
const Q = (id,list)=>{const t=top(id);if(t)t.q.push(...list)};
const X = (id,x)=>{const t=top(id);if(t)t.x=x};
const NEW = (sid,topics)=>{const s=S(sid);if(s)s.topics.push(...topics)};

/* ---------- neue Rechentrainer ---------- */
G.akkord=()=>{const ml=P([13.9,14.5,15,16.2,17.8]),z=P([10,15,20,25]),vz=P([3,4,5,6,7.5,8,10,12]),st=R(60,140);
 const ars=ml*(1+z/100),min=ars/60,lohn=st*vz*min;
 return {q:`Stückakkord: Mindestlohn ${f(ml)} €/h, Akkordzuschlag ${z} %, Vorgabezeit ${f(vz)} min/Stück. Ein Mitarbeiter schafft ${st} Stück pro Tag. Wie hoch ist sein Tagesverdienst?`,a:e2(lohn),v:lohn,u:'€',
  s:`Akkordrichtsatz = ${f(ml)} € · ${f(1+z/100)} = ${f(ars,4)} €/h\nMinutenfaktor = ${f(ars,4)} € : 60 = ${f(min,4)} €/min\nVerdienst = Stück · Vorgabezeit · Minutenfaktor = ${st} · ${f(vz)} · ${f(min,4)} = ${e2(lohn)}`}};
G.zeitgrad=()=>{const vz=P([4,5,6,8,10,12]),st=R(50,110),h=P([7.5,8]);const vorg=st*vz,ist=h*60,lg=vorg/ist*100;
 return {q:`Vorgabezeit ${vz} min/Stück, gefertigt ${st} Stück in ${f(h)} Stunden. Wie hoch ist der Leistungsgrad in Prozent?`,a:f(lg,1)+' %',v:Math.round(lg*10)/10,u:'%',
  s:`Vorgabezeit gesamt = ${st} · ${vz} = ${vorg} min\nIst-Zeit = ${f(h)} · 60 = ${ist} min\nLeistungsgrad = ${vorg} : ${ist} · 100 = ${f(lg,1)} %`}};
G.praemie=()=>{const gl=P([15,16.5,18,19.2,21]),h=R(150,175),soll=R(800,1200,50),ist=soll+R(40,240,10),p=P([0.5,0.8,1,1.2]);const pr=(ist-soll)*p,sum=gl*h+pr;
 return {q:`Prämienlohn: Grundlohn ${f(gl)} €/h, ${h} Stunden im Monat. Soll ${soll} Stück, Ist ${ist} Stück. Je Mehrstück gibt es ${f(p)} € Prämie. Wie hoch ist der Bruttolohn?`,a:e2(sum),v:sum,u:'€',
  s:`Grundlohn = ${f(gl)} · ${h} = ${e2(gl*h)}\nPrämie = (${ist} − ${soll}) · ${f(p)} = ${e2(pr)}\nBrutto = ${e2(sum)}`}};
G.svbeitrag=()=>{const br=R(2200,5200,50);const kinderlos=Math.random()<.5,zb=P([2.5,2.9,3.1]);
 const rv=br*.093,av=br*.013,kv=br*(7.3+zb/2)/100,pv=br*(kinderlos?2.4:1.8)/100,sum=rv+av+kv+pv;
 return {q:`Bruttogehalt ${e2(br)}. Berechne den Arbeitnehmeranteil zur Sozialversicherung (RV 18,6 %, AV 2,6 %, KV 14,6 % + ${f(zb,1)} % Zusatzbeitrag, PV 3,6 %${kinderlos?', Arbeitnehmer ist 25 und kinderlos':', Arbeitnehmer hat ein Kind'}).`,a:e2(sum),v:sum,u:'€',
  s:`RV 9,3 % = ${e2(rv)}\nAV 1,3 % = ${e2(av)}\nKV ${f(7.3+zb/2,2)} % = ${e2(kv)}\nPV ${kinderlos?'1,8 % + 0,6 % Zuschlag = 2,4 %':'1,8 %'} = ${e2(pv)}\nSumme = ${e2(sum)}\n(Arbeitnehmer und Arbeitgeber teilen sich die Sätze je zur Hälfte, den Kinderlosenzuschlag zahlt der Arbeitnehmer allein.)`}};
G.nettolohn=()=>{const br=R(2400,4800,50),ls=Math.round(br*P([.07,.09,.11,.13])),ki=Math.random()<.4;const kst=ki?ls*.09:0,sv=br*(9.3+1.3+8.75+1.8)/100,net=br-ls-kst-sv;
 return {q:`Brutto ${e2(br)}, Lohnsteuer laut Tabelle ${e2(ls)}${ki?', Kirchensteuer 9 %':', keine Kirchensteuer'}. SV-Anteil Arbeitnehmer: 21,15 % (RV 9,3 + AV 1,3 + KV 8,75 + PV 1,8). Soli fällt nicht an. Wie hoch ist das Nettogehalt?`,a:e2(net),v:net,u:'€',
  s:`Sozialversicherung = ${e2(br)} · 21,15 % = ${e2(sv)}\n${ki?`Kirchensteuer = 9 % von ${e2(ls)} = ${e2(kst)}\n`:''}Netto = ${e2(br)} − ${e2(ls)}${ki?' − '+e2(kst):''} − ${e2(sv)} = ${e2(net)}`}};
G.agkosten=()=>{const br=R(2500,5500,100);const ag=br*(9.3+1.3+8.75+1.8)/100,uv=br*P([.012,.015,.02]),u=br*.016,sum=br+ag+uv+u;
 return {q:`Ein Mitarbeiter verdient ${e2(br)} brutto. Arbeitgeberanteil SV 21,15 %, Unfallversicherung ${f(uv/br*100,1)} %, Umlagen U1/U2/Insolvenzgeld zusammen 1,6 %. Was kostet er den Betrieb im Monat?`,a:e2(sum),v:sum,u:'€',
  s:`AG-Anteil SV = ${e2(ag)}\nUnfallversicherung = ${e2(uv)}\nUmlagen = ${e2(u)}\nGesamt = ${e2(br)} + ${e2(ag)} + ${e2(uv)} + ${e2(u)} = ${e2(sum)}`}};
G.fluktuation=()=>{const ma=R(80,900,10),ab=R(3,Math.round(ma*.15));const q=ab/ma*100;
 return {q:`Ein Betrieb hat im Durchschnitt ${ma} Beschäftigte. Im Jahr kündigten ${ab} Mitarbeitende selbst. Wie hoch ist die Fluktuationsquote?`,a:f(q,1)+' %',v:Math.round(q*10)/10,u:'%',s:`Fluktuationsquote = Abgänge : durchschnittlicher Personalbestand · 100 = ${ab} : ${ma} · 100 = ${f(q,1)} %`}};
G.krankenquote=()=>{const ma=R(20,200,5),tage=P([220,225,230]),kt=R(Math.round(ma*5),Math.round(ma*16));const q=kt/(ma*tage)*100;
 return {q:`${ma} Mitarbeitende, je ${tage} Soll-Arbeitstage im Jahr. Zusammen ${kt} Krankheitstage. Wie hoch ist die Krankenquote?`,a:f(q,1)+' %',v:Math.round(q*10)/10,u:'%',s:`Soll-Arbeitstage gesamt = ${ma} · ${tage} = ${ma*tage}\nKrankenquote = ${kt} : ${ma*tage} · 100 = ${f(q,1)} %`}};
G.teilurlaub=()=>{const ju=P([24,25,26,28,30]),m=R(2,5);const t=Math.ceil(ju*m/12*2)/2,tt=ju*m/12,r=tt%1>=.5?Math.ceil(tt):tt;
 return {q:`Jahresurlaub ${ju} Tage. Eine Mitarbeiterin ist neu eingetreten und bis zum Jahresende nur ${m} volle Monate beschäftigt, die Wartezeit von 6 Monaten ist also nicht erfüllt. Wie viele Urlaubstage stehen ihr zu (Teilurlaub nach BUrlG, Bruchteile ab einem halben Tag aufrunden)?`,a:f(r,2)+' Tage',v:r,u:'Tage',s:`Teilurlaub = ${ju} : 12 · ${m} = ${f(tt,2)} Tage\n§ 5 Abs. 2 BUrlG: ab einem halben Tag wird aufgerundet → ${f(r,2)} Tage`}};
G.ueberstunden=()=>{const sl=P([16,17.5,18.4,19,21.6]),h=R(4,24),z=P([25,30,50]);const v=h*sl*(1+z/100);
 return {q:`Stundenlohn ${f(sl)} €, ${h} Überstunden mit ${z} % Zuschlag laut Tarifvertrag. Wie viel gibt es dafür brutto?`,a:e2(v),v,u:'€',s:`Überstundenlohn = ${f(sl)} € · ${f(1+z/100)} = ${f(sl*(1+z/100))} €/h\n${h} · ${f(sl*(1+z/100))} € = ${e2(v)}`}};
G.persbedarf2=()=>{const auf=R(12000,60000,500),zeit=P([1.5,2,2.5,3,4]),ah=P([1600,1650,1700,1720]);const b=auf*zeit/ah,r=Math.ceil(b);
 return {q:`Für das nächste Jahr werden ${auf} Aufträge erwartet, je Auftrag ${f(zeit,1)} Stunden. Eine Vollzeitkraft arbeitet effektiv ${ah} Stunden im Jahr. Wie viele Vollzeitkräfte werden gebraucht (aufrunden)?`,a:r+' Vollzeitkräfte',v:r,u:'',s:`Arbeitszeitbedarf = ${auf} · ${f(zeit,1)} = ${f(auf*zeit,0)} h\nBedarf = ${f(auf*zeit,0)} : ${ah} = ${f(b,2)} → ${r} Vollzeitkräfte`}};
G.kuendfrist=()=>{const j=P([1,3,6,9,12,16,21]);const w=j<2?'4 Wochen zum 15. oder zum Monatsende':j<5?'1 Monat zum Monatsende':j<8?'2 Monate zum Monatsende':j<10?'3 Monate zum Monatsende':j<12?'4 Monate zum Monatsende':j<15?'5 Monate zum Monatsende':j<20?'6 Monate zum Monatsende':'7 Monate zum Monatsende';
 return {q:`Der Arbeitgeber kündigt eine Mitarbeiterin, die seit ${j} ${j===1?'Jahr':'Jahren'} im Betrieb ist (kein Tarifvertrag). Welche Kündigungsfrist gilt nach § 622 BGB?`,a:w,v:null,u:'',s:`§ 622 BGB: Grundkündigungsfrist 4 Wochen zum 15. oder Monatsende. Für den Arbeitgeber verlängert sie sich: ab 2 Jahren 1 Monat, 5 J. 2 Monate, 8 J. 3 Monate, 10 J. 4 Monate, 12 J. 5 Monate, 15 J. 6 Monate, 20 J. 7 Monate, jeweils zum Monatsende.\nHier: ${j} ${j===1?'Jahr':'Jahre'} → ${w}`}};
G.bruttonetto=()=>P([G.nettolohn,G.svbeitrag])();

/* ---------- Personalwirtschaft: mehr Aufgaben zu den vorhandenen Themen ---------- */
Q('fhr-personalbedarf',[
 ['Was gibt der Nettopersonalbedarf an?','wie viele Personen zusätzlich beschafft oder abgebaut werden müssen',['wie viele Personen insgesamt gebraucht werden','die Personalkosten pro Jahr','die Zahl der Auszubildenden'],'Brutto = alle Stellen, die gebraucht werden. Netto = was nach Abzug des vorhandenen Personals (plus Abgänge, minus feste Zugänge) noch fehlt oder zu viel ist.'],
 ['Nettopersonalbedarf ist negativ. Was bedeutet das?','Personalüberdeckung, Personal muss angepasst werden',['Es fehlen Mitarbeitende','Die Rechnung ist falsch','Es müssen Azubis eingestellt werden'],'Negativ heißt: Es ist mehr Personal da als gebraucht. Dann helfen z. B. Abbau von Überstunden, Versetzung, keine Neueinstellungen, im letzten Schritt Kündigung.'],
 ['Was gehört zu den Abgängen bei der Personalplanung?','Rente, Kündigung, Elternzeit, Ende befristeter Verträge',['Neueinstellungen','Übernahme von Azubis','Rückkehr aus Elternzeit'],'Abgänge sind alle, die im Planungszeitraum weggehen werden. Rückkehrer und übernommene Azubis sind dagegen feste Zugänge.'],
 ['Welche Planung fragt „Welche Qualifikation wird gebraucht?“','qualitative Personalbedarfsplanung',['quantitative Personalbedarfsplanung','zeitliche Planung','örtliche Planung'],'Quantitativ = wie viele, qualitativ = mit welchen Fähigkeiten, zeitlich = wann, örtlich = wo.'],
 ['Wozu dient der Reservebedarf?','Ausgleich für Urlaub, Krankheit und Weiterbildung',['Ersatz für Rentner','Planung von Beförderungen','Bezahlung von Überstunden'],'Wer 30 Tage Urlaub hat und mal krank ist, fehlt rund 15 % der Zeit. Damit die Arbeit trotzdem erledigt wird, plant man eine Reserve ein.']]);
Q('fhr-personalbeschaffung',[
 ['Was ist ein Nachteil der externen Personalbeschaffung?','hohe Kosten und längere Einarbeitung',['Betriebsblindheit','kleine Auswahl','Frust bei nicht beförderten Kollegen'],'Extern kostet Anzeige, Auswahl und Einarbeitung Geld und Zeit. Betriebsblindheit und Frust bei Kollegen sind typische Nachteile der internen Beschaffung.'],
 ['Was ist ein Assessment-Center?','mehrtägiges Auswahlverfahren mit Gruppenübungen, Rollenspielen und Präsentationen',['ein Personaldienstleister','ein Eignungstest am Computer','die Personalakte'],'Mehrere Beobachter sehen die Bewerber in realitätsnahen Übungen. Teuer, aber aussagekräftig, vor allem für Führungskräfte.'],
 ['Was regelt § 99 BetrVG bei Einstellungen?','der Betriebsrat muss zustimmen (ab mehr als 20 Arbeitnehmern)',['der Betriebsrat muss nur informiert werden','die Arbeitsagentur muss zustimmen','gar nichts'],'In Unternehmen mit mehr als 20 wahlberechtigten Arbeitnehmern braucht jede Einstellung die Zustimmung des Betriebsrats. Er darf nur aus den im Gesetz genannten Gründen verweigern.'],
 ['Welche Frage ist im Vorstellungsgespräch grundsätzlich unzulässig?','Sind Sie schwanger?',['Welche Ausbildung haben Sie?','Warum möchten Sie wechseln?','Wann könnten Sie anfangen?'],'Fragen nach Schwangerschaft, Religion, Partei oder Familienplanung verstoßen gegen das AGG. Auf unzulässige Fragen darf man sogar falsch antworten.'],
 ['Was bedeutet Personalleasing?','Arbeitnehmerüberlassung: Leiharbeiter einer Zeitarbeitsfirma',['Kauf von Arbeitskleidung','Ausbildung im Verbund','Teilzeit'],'Der Leiharbeiter ist bei der Zeitarbeitsfirma angestellt und arbeitet im Einsatzbetrieb. Vorteil: schnell und flexibel. Gesetz: AÜG, Höchstdauer in der Regel 18 Monate.']]);
Q('fhr-arbeitsvertrag',[
 ['Bis wann muss der Arbeitgeber die wesentlichen Vertragsbedingungen schriftlich aushändigen (Nachweisgesetz)?','die wichtigsten am ersten Arbeitstag, den Rest spätestens nach einem Monat',['nach einem Jahr','nie, mündlich reicht','nur auf Wunsch'],'Seit 2022 gilt das verschärfte Nachweisgesetz: Name, Entgelt und Arbeitszeit am ersten Tag, weitere Angaben innerhalb von 7 Tagen bzw. einem Monat.'],
 ['Was ist eine fristlose Kündigung?','außerordentliche Kündigung aus wichtigem Grund nach § 626 BGB',['Kündigung in der Probezeit','Aufhebungsvertrag','Änderungskündigung'],'Bei schweren Verstößen (z. B. Diebstahl) endet das Arbeitsverhältnis sofort. Sie muss innerhalb von 2 Wochen nach Kenntnis des Grundes erklärt werden.'],
 ['Was muss meist vor einer verhaltensbedingten Kündigung erfolgen?','eine Abmahnung',['eine Versetzung','eine Gehaltskürzung','eine Betriebsversammlung'],'Die Abmahnung zeigt das Fehlverhalten, verlangt Besserung und droht für die Wiederholung Konsequenzen an. Erst danach ist eine Kündigung meist sozial gerechtfertigt.'],
 ['Wie lange darf ein Arbeitsvertrag ohne Sachgrund höchstens befristet werden?','2 Jahre, dabei höchstens 3 Verlängerungen',['6 Monate','5 Jahre','unbegrenzt'],'Teilzeit- und Befristungsgesetz § 14 Abs. 2. Mit Sachgrund (z. B. Elternzeitvertretung) geht es auch länger.'],
 ['Wer hat besonderen Kündigungsschutz?','Schwangere, Schwerbehinderte, Betriebsratsmitglieder, Azubis nach der Probezeit',['alle Teilzeitkräfte','Führungskräfte','Mitarbeiter über 30'],'Diese Gruppen können nur unter strengen Bedingungen gekündigt werden, oft nur mit Zustimmung einer Behörde (z. B. Integrationsamt).'],
 ['Was ist ein Aufhebungsvertrag?','beide Seiten beenden das Arbeitsverhältnis einvernehmlich',['eine einseitige Kündigung','eine Abmahnung','eine Befristung'],'Keine Kündigungsfrist und kein Kündigungsschutz nötig. Achtung für Arbeitnehmer: oft Sperrzeit beim Arbeitslosengeld.']]);
Q('fhr-entgelt',[
 ['Wie hoch ist der gesetzliche Mindestlohn 2026?','13,90 € pro Stunde',['12,41 €','12,82 €','15,00 €'],'Die Mindestlohnkommission hat die Erhöhung auf 13,90 € zum 1. Januar 2026 beschlossen. 2027 sollen 14,60 € folgen.'],
 ['Wie hoch ist der Beitragssatz zur Rentenversicherung 2026?','18,6 %',['14,6 %','9,3 %','2,6 %'],'18,6 % vom Brutto, je zur Hälfte (9,3 %) von Arbeitnehmer und Arbeitgeber.'],
 ['Wer zahlt den Kinderlosenzuschlag zur Pflegeversicherung?','der Arbeitnehmer allein',['der Arbeitgeber allein','beide je zur Hälfte','die Krankenkasse'],'Kinderlose ab 23 zahlen 0,6 % zusätzlich, und zwar allein. Der Grundbeitrag von 3,6 % wird geteilt.'],
 ['Was versteht man unter dem Akkordrichtsatz?','Stundenverdienst bei Normalleistung im Akkord (Grundlohn + Akkordzuschlag)',['Vorgabezeit pro Stück','Lohn pro Tag','Mindestlohn ohne Zuschlag'],'Beispiel: Grundlohn 16 € + 20 % Zuschlag = 19,20 €/h. Wer schneller arbeitet, verdient mehr.'],
 ['Welcher Lohn eignet sich für Arbeiten, bei denen Qualität wichtiger ist als Menge?','Zeitlohn',['Akkordlohn','Stücklohn','Provision'],'Beim Zeitlohn gibt es keinen Anreiz zur Hetze. Gut für Prüfarbeiten, Wartung oder gefährliche Tätigkeiten.'],
 ['Was zieht man vom Brutto ab, um das Netto zu erhalten?','Lohnsteuer, ggf. Soli und Kirchensteuer, AN-Anteile zur Sozialversicherung',['nur die Lohnsteuer','die Arbeitgeberanteile','die Unfallversicherung'],'Arbeitgeberanteile und Unfallversicherung erhöhen die Personalkosten, aber nicht die Abzüge des Arbeitnehmers.'],
 ['Was ist ein Minijob 2026?','Beschäftigung bis 603 € im Monat',['bis 520 €','bis 556 €','bis 1.000 €'],'Die Minijob-Grenze ist an den Mindestlohn gekoppelt: 13,90 € · 130 : 3 = 603 €.']]);
Q('fhr-mitbestimmung',[
 ['Wobei hat der Betriebsrat ein echtes Mitbestimmungsrecht?','Beginn und Ende der täglichen Arbeitszeit',['Höhe der Investitionen','Wahl des Lieferanten','Preis der Produkte'],'§ 87 BetrVG: soziale Angelegenheiten wie Arbeitszeitlage, Urlaubsgrundsätze, Überwachungstechnik, Akkordsätze. Ohne Zustimmung geht es nicht.'],
 ['Für wie viele Jahre wird der Betriebsrat gewählt?','4 Jahre',['2 Jahre','3 Jahre','5 Jahre'],'Regelmäßige Wahlen finden alle 4 Jahre zwischen 1. März und 31. Mai statt (zuletzt 2022, nächste 2026).'],
 ['Wer vertritt Jugendliche und Azubis unter 25?','die Jugend- und Auszubildendenvertretung (JAV)',['der Personalchef','die Gewerkschaft','der Ausbilder'],'Eine JAV kann ab 5 Jugendlichen bzw. Azubis unter 25 gewählt werden, wenn es einen Betriebsrat gibt.'],
 ['Was ist eine Betriebsvereinbarung?','schriftlicher Vertrag zwischen Arbeitgeber und Betriebsrat',['Vertrag zwischen Gewerkschaft und Arbeitgeberverband','Arbeitsvertrag','Gesetz'],'Sie gilt für alle im Betrieb, z. B. zur Gleitzeit. Ein Tarifvertrag wird dagegen von Gewerkschaft und Arbeitgeberverband geschlossen.']]);
Q('fhr-personalentwicklung',[
 ['Was ist Job-Rotation?','planmäßiger Wechsel des Arbeitsplatzes',['mehr Verantwortung','mehr gleichartige Aufgaben','Teilzeit'],'Wer rotiert, lernt mehrere Bereiche kennen und ist flexibler einsetzbar. Gut für Nachwuchskräfte.'],
 ['Wofür steht das M in SMART?','messbar',['motivierend','modern','mündlich'],'Spezifisch, Messbar, Attraktiv (oder akzeptiert), Realistisch, Terminiert. Ein Ziel wie „mehr verkaufen“ ist nicht SMART, „10 % mehr Umsatz bis 30.6.“ schon.'],
 ['Was ist der Halo-Effekt?','ein auffälliges Merkmal überstrahlt die ganze Beurteilung',['nur die letzten Wochen zählen','alle bekommen eine mittlere Note','zu milde Beurteilung'],'Beispiel: Jemand ist sehr freundlich, deshalb wird auch seine Fachleistung zu gut bewertet.'],
 ['Was steht im qualifizierten Arbeitszeugnis zusätzlich zum einfachen?','Leistung und Verhalten',['nur Art und Dauer','das Gehalt','der Kündigungsgrund'],'Das einfache Zeugnis nennt nur Art und Dauer der Tätigkeit. Das qualifizierte bewertet zusätzlich Leistung und Verhalten, wohlwollend formuliert.'],
 ['Was ist „training on the job“?','Lernen direkt am Arbeitsplatz, z. B. Unterweisung oder Job-Rotation',['Seminar im Hotel','Studium','Online-Kurs am Abend'],'„On the job“ = am Arbeitsplatz, „off the job“ = außerhalb (Seminar, Lehrgang), „near the job“ = in der Nähe (Qualitätszirkel, Lernstatt).']]);

/* ---------- Personalwirtschaft: neue Themen ---------- */
NEW('fhr-personal',[
 T('fhr-lohnabrechnung','Lohn- und Gehaltsabrechnung','Vom Brutto zum Netto und zu den Personalkosten.',
  ['Netto = Brutto − Lohnsteuer − Soli (nur bei hohen Einkommen) − Kirchensteuer (8 % oder 9 % der Lohnsteuer) − Arbeitnehmeranteile SV.','Sozialversicherung 2026: RV 18,6 %, AV 2,6 %, KV 14,6 % + Zusatzbeitrag (Ø 2,9 %), PV 3,6 %. Jeweils halb Arbeitnehmer, halb Arbeitgeber.','Kinderlose ab 23 zahlen 0,6 % Zuschlag zur PV allein. Die Unfallversicherung zahlt der Arbeitgeber allein.','Personalkosten des Arbeitgebers = Brutto + AG-Anteile SV + Unfallversicherung + Umlagen (U1, U2, Insolvenzgeld).','Die Lohnsteuer hängt von der Steuerklasse ab (I ledig, III/V Verheiratete mit ungleichem Einkommen, IV/IV gleiches Einkommen).'],
  [['In welcher Steuerklasse sind Ledige ohne Kind?','I',['II','III','IV'],'II ist für Alleinerziehende, III/V und IV/IV für Verheiratete, VI für den Zweitjob.'],
   ['Wie hoch ist die Kirchensteuer in Bayern und Baden-Württemberg?','8 % der Lohnsteuer',['9 % der Lohnsteuer','8 % vom Brutto','5,5 % der Lohnsteuer'],'In Bayern und Baden-Württemberg 8 %, in den anderen Ländern 9 %. 5,5 % ist der Solidaritätszuschlag.'],
   ['Was gehört nicht zu den Abzügen des Arbeitnehmers?','Beitrag zur Unfallversicherung',['Lohnsteuer','Rentenversicherung','Pflegeversicherung'],'Die gesetzliche Unfallversicherung (Berufsgenossenschaft) zahlt der Arbeitgeber allein.'],
   ['Wie viel Prozent zahlt der Arbeitnehmer zur Arbeitslosenversicherung?','1,3 %',['2,6 %','1,8 %','9,3 %'],'Gesamtsatz 2,6 %, davon die Hälfte.'],
   ['Was sind Lohnnebenkosten?','Kosten des Arbeitgebers zusätzlich zum Bruttolohn',['die Abzüge des Arbeitnehmers','das Netto','die Steuern des Betriebs'],'Dazu zählen AG-Anteile zur SV, Unfallversicherung, Umlagen, aber auch Urlaubsgeld, Weihnachtsgeld und Weiterbildung.']],'bruttonetto',
  'Stell dir vor, du verdienst 3.000 € brutto. Bevor das Geld auf deinem Konto landet, gehen Steuern und deine Hälfte der Versicherungen (Rente, Arbeitslosigkeit, Krankheit, Pflege) ab, zusammen rund 20 % plus Lohnsteuer. Übrig bleiben ungefähr 2.000 €. Der Betrieb zahlt aber sogar mehr als 3.000 €, denn er legt seine eigene Hälfte der Versicherungen oben drauf.'),
 T('fhr-leistungslohn','Akkord- und Prämienlohn rechnen','Leistungsgerecht bezahlen: Akkordrichtsatz, Minutenfaktor, Leistungsgrad.',
  ['Akkordrichtsatz = Grundlohn (Mindest- bzw. Tariflohn) + Akkordzuschlag (oft 15–25 %).','Minutenfaktor = Akkordrichtsatz : 60.','Zeitakkord: Verdienst = Stückzahl · Vorgabezeit · Minutenfaktor. Stückgeldakkord: Verdienst = Stückzahl · Stückgeld.','Leistungsgrad = Vorgabezeit gesamt : tatsächliche Zeit · 100 %. Über 100 % = schneller als normal.','Prämienlohn: Grundlohn + Prämie für Menge, Qualität, Ersparnis oder Termintreue. Gut, wenn die Leistung nicht nur von der Menge abhängt.'],
  [['Grundlohn 15 €, Zuschlag 20 %. Wie hoch ist der Akkordrichtsatz?','18 €',['15 €','3 €','20 €'],'15 € · 1,2 = 18 € pro Stunde bei Normalleistung.'],
   ['Akkordrichtsatz 18 €/h. Wie hoch ist der Minutenfaktor?','0,30 €',['0,18 €','1,80 €','3,00 €'],'18 € : 60 Minuten = 0,30 € pro Minute.'],
   ['Ein Mitarbeiter braucht für Arbeit mit 480 min Vorgabezeit nur 400 min. Leistungsgrad?','120 %',['83 %','80 %','100 %'],'480 : 400 · 100 = 120 %. Er ist also 20 % schneller als die Normalleistung.'],
   ['Welcher Nachteil hat Akkordlohn?','Hetze, Qualitätsmängel und Unfallgefahr',['kein Leistungsanreiz','schwer zu berechnen für den Lohn','zu wenig Verdienst'],'Wer nach Menge bezahlt wird, arbeitet schnell, nicht unbedingt sorgfältig. Deshalb braucht es Qualitätskontrollen.'],
   ['Wer muss bei der Festlegung von Akkordsätzen mitbestimmen?','der Betriebsrat',['die IHK','die Krankenkasse','niemand'],'§ 87 Abs. 1 Nr. 11 BetrVG: echte Mitbestimmung bei Akkord- und Prämiensätzen.']],'akkord',
  'Beim Akkord wird nicht die Zeit bezahlt, sondern die Arbeit. Für jedes Stück gibt es eine feste Zeit, zum Beispiel 6 Minuten. Diese Zeit bekommst du bezahlt, egal ob du 5 oder 7 Minuten brauchst. Bist du schneller, schaffst du mehr Stücke pro Stunde und verdienst mehr.'),
 T('fhr-personalkennzahlen','Personalkennzahlen','Fluktuation, Krankenquote, Personalkosten und Überstunden auswerten.',
  ['Fluktuationsquote = freiwillige Abgänge : durchschnittlicher Personalbestand · 100.','Krankenquote = Krankheitstage : Soll-Arbeitstage · 100.','Personalkostenquote = Personalkosten : Umsatz (oder Gesamtkosten) · 100.','Pro-Kopf-Umsatz = Umsatz : Anzahl Beschäftigte.','Hohe Fluktuation kostet viel: Suche, Einarbeitung, Wissensverlust. Ursachen: Betriebsklima, Bezahlung, Führung.'],
  [['Wozu dient die Fluktuationsquote?','zeigt, wie viele Mitarbeitende das Unternehmen freiwillig verlassen',['zeigt die Krankheitstage','zeigt die Lohnhöhe','zeigt die Zahl der Azubis'],'Ist sie hoch, stimmt oft etwas mit Arbeitsklima, Führung oder Bezahlung nicht.'],
   ['Umsatz 12 Mio. €, Personalkosten 3 Mio. €. Personalkostenquote?','25 %',['4 %','40 %','30 %'],'3 : 12 · 100 = 25 %.'],
   ['Welche Maßnahme senkt die Krankenquote am ehesten?','betriebliches Gesundheitsmanagement',['mehr Überstunden','Lohnkürzung','Abschaffung der Pausen'],'Ergonomische Arbeitsplätze, Gesundheitskurse, gutes Betriebsklima und das BEM (Eingliederungsmanagement) helfen nachweislich.'],
   ['Was ist das BEM?','Betriebliches Eingliederungsmanagement nach mehr als 6 Wochen Krankheit im Jahr',['eine Abmahnung','ein Gesundheitskurs','eine Versicherung'],'§ 167 SGB IX: Der Arbeitgeber muss Wege suchen, die Arbeitsunfähigkeit zu überwinden und neuer vorzubeugen.']],'fluktuation',
  'Kennzahlen sind wie ein Fieberthermometer für den Betrieb. Gehen viele Leute freiwillig, ist die Fluktuation hoch und irgendwas stimmt nicht. Sind viele oft krank, ist die Krankenquote hoch. Man rechnet immer: Teil durch Ganzes mal 100.'),
 T('fhr-arbeitszeiturlaub','Arbeitszeit und Urlaub','Arbeitszeitgesetz, Pausen, Urlaub nach BUrlG.',
  ['ArbZG: werktäglich höchstens 8 Stunden, verlängerbar auf 10, wenn im Schnitt von 6 Monaten 8 Stunden eingehalten werden.','Pausen: mehr als 6 bis 9 Stunden Arbeit → 30 Minuten, mehr als 9 Stunden → 45 Minuten. Ruhezeit 11 Stunden.','Gesetzlicher Mindesturlaub (BUrlG): 24 Werktage bei 6-Tage-Woche, das sind 20 Arbeitstage bei 5-Tage-Woche.','Voller Urlaubsanspruch erst nach 6 Monaten (Wartezeit). Vorher oder bei Ausscheiden: Teilurlaub 1/12 pro vollem Monat.','Urlaub soll im laufenden Jahr genommen werden, Übertrag nur aus dringenden Gründen bis 31. März.'],
  [['Wie viele Werktage beträgt der gesetzliche Mindesturlaub?','24 Werktage',['20 Werktage','30 Werktage','25 Werktage'],'Werktage sind Montag bis Samstag. Bei einer 5-Tage-Woche entspricht das 20 Arbeitstagen.'],
   ['Wie lang muss die Pause bei 8 Stunden Arbeit mindestens sein?','30 Minuten',['15 Minuten','45 Minuten','60 Minuten'],'Mehr als 6 bis 9 Stunden: 30 Minuten, aufteilbar in Blöcke von mindestens 15 Minuten.'],
   ['Wie lange muss die Ruhezeit zwischen zwei Arbeitstagen sein?','11 Stunden',['8 Stunden','10 Stunden','12 Stunden'],'§ 5 ArbZG. Ausnahmen gibt es z. B. im Krankenhaus oder in der Gastronomie.'],
   ['Wann entsteht der volle Urlaubsanspruch erstmals?','nach 6 Monaten Betriebszugehörigkeit',['sofort','nach der Probezeit von 3 Monaten','nach einem Jahr'],'§ 4 BUrlG: Wartezeit von 6 Monaten.'],
   ['Wie viel Urlaub haben Jugendliche unter 16 mindestens?','30 Werktage',['24 Werktage','25 Werktage','27 Werktage'],'JArbSchG: unter 16 Jahren 30, unter 17 Jahren 27, unter 18 Jahren 25 Werktage.']],'teilurlaub',
  'Das Gesetz schützt dich vor zu viel Arbeit. Normal sind 8 Stunden am Tag, ab 6 Stunden gibt es eine halbe Stunde Pause, und zwischen zwei Schichten musst du 11 Stunden frei haben. Urlaub bekommst du mindestens 4 Wochen im Jahr.'),
 T('fhr-ausbildung','Berufsausbildung (BBiG)','Ausbildungsvertrag, Rechte und Pflichten der Azubis.',
  ['Duales System: Ausbildung im Betrieb und in der Berufsschule.','Probezeit: mindestens 1, höchstens 4 Monate. In der Probezeit fristlos kündbar.','Nach der Probezeit kann der Betrieb nur aus wichtigem Grund kündigen, der Azubi mit 4 Wochen Frist bei Berufsaufgabe oder -wechsel.','Pflichten Azubi: Lernpflicht, Berichtsheft, Berufsschule besuchen. Pflichten Betrieb: ausbilden, freistellen, Vergütung zahlen, Arbeitsmittel kostenlos stellen.','Mindestvergütung 2026 im 1. Ausbildungsjahr: 724 € (steigt jedes Jahr).'],
  [['Wie lange darf die Probezeit in der Ausbildung höchstens sein?','4 Monate',['6 Monate','3 Monate','1 Monat'],'§ 20 BBiG: mindestens 1 Monat, höchstens 4 Monate.'],
   ['Wer überwacht die Ausbildung in Industrie und Handel?','die IHK',['die Arbeitsagentur','die Berufsschule','der Betriebsrat'],'Zuständige Stellen sind die Kammern: IHK, Handwerkskammer usw. Sie führen auch die Prüfungen durch.'],
   ['Was muss der Betrieb dem Azubi kostenlos zur Verfügung stellen?','Ausbildungsmittel wie Werkzeuge und Werkstoffe',['Fahrkarte zur Schule','Mittagessen','Wohnung'],'§ 14 BBiG.'],
   ['Wie endet ein Ausbildungsverhältnis normalerweise?','mit Bestehen der Abschlussprüfung',['mit dem 18. Geburtstag','nach genau 3 Jahren, egal ob Prüfung','durch Kündigung'],'Das Ausbildungsverhältnis endet mit Bekanntgabe des Prüfungsergebnisses, auch wenn das vor Ende der Vertragszeit ist.']],null,
  'In der Ausbildung lernst du an zwei Orten: im Betrieb die Praxis, in der Berufsschule die Theorie. Am Anfang gibt es eine Probezeit, in der beide Seiten ohne Grund aufhören können. Danach bist du gut geschützt.'),
 T('fhr-personalfreisetzung','Personalfreisetzung','Personal abbauen: von weichen Maßnahmen bis zur Kündigung.',
  ['Ohne Abbau des Bestands: Überstunden abbauen, Kurzarbeit, Arbeitszeitkonten, Versetzung, keine Neueinstellung.','Mit Abbau: Aufhebungsvertrag, Vorruhestand, befristete Verträge auslaufen lassen, Kündigung.','Betriebsbedingte Kündigung: Sozialauswahl nach Betriebszugehörigkeit, Alter, Unterhaltspflichten, Schwerbehinderung.','Bei Massenentlassung Anzeige bei der Arbeitsagentur, mit Betriebsrat Interessenausgleich und Sozialplan (Abfindungen).'],
  [['Was ist Kurzarbeit?','vorübergehend weniger Arbeitszeit, die Arbeitsagentur zahlt einen Teil des Lohnausfalls',['Teilzeit auf Dauer','Leiharbeit','Kündigung mit Abfindung'],'Kurzarbeitergeld beträgt 60 % (mit Kind 67 %) des Nettolohnausfalls.'],
   ['Welche Kriterien zählen bei der Sozialauswahl?','Betriebszugehörigkeit, Lebensalter, Unterhaltspflichten, Schwerbehinderung',['Leistung und Sympathie','Gehaltshöhe','Krankentage'],'§ 1 Abs. 3 KSchG. Wer sozial am wenigsten schutzbedürftig ist, wird zuerst gekündigt.'],
   ['Was regelt ein Sozialplan?','Ausgleich wirtschaftlicher Nachteile, z. B. Abfindungen',['die Urlaubsplanung','die Lohnerhöhung','die Ausbildung'],'Er wird zwischen Arbeitgeber und Betriebsrat vereinbart und ist erzwingbar.']],'persbedarf2',
  'Wenn ein Betrieb zu viele Leute hat, wird nicht sofort gekündigt. Erst kommen sanfte Mittel: Überstunden abbauen, Kurzarbeit, Leute versetzen. Erst ganz am Ende steht die Kündigung, und dann muss man sozial auswählen: Wer jung ist und keine Familie hat, trifft es eher als jemand mit Kindern und 20 Jahren im Betrieb.')
]);

/* ---------- weitere Wirtschaftsthemen ---------- */
Q('fhr-prinzip',[
 ['Was besagt das Minimalprinzip?','ein festes Ziel mit möglichst wenig Mitteln erreichen',['mit festen Mitteln möglichst viel erreichen','möglichst wenig produzieren','möglichst billig einkaufen und viel verkaufen'],'Minimal = Mittel minimieren. Beispiel: 100 Teile mit möglichst wenig Material herstellen.'],
 ['Wie berechnet man die Wirtschaftlichkeit?','Ertrag : Aufwand',['Gewinn : Kapital','Menge : Zeit','Umsatz : Mitarbeiter'],'Ist das Ergebnis größer als 1, arbeitet der Betrieb wirtschaftlich. Gewinn : Kapital wäre die Rentabilität, Menge : Zeit die Produktivität.'],
 ['Wie berechnet man die Eigenkapitalrentabilität?','Gewinn : Eigenkapital · 100',['Umsatz : Eigenkapital','Eigenkapital : Gesamtkapital','Gewinn : Umsatz · 100'],'Sie zeigt, wie gut sich das eingesetzte eigene Geld verzinst. Gewinn : Umsatz wäre die Umsatzrentabilität.'],
 ['Was misst die Produktivität?','Ausbringungsmenge : Einsatzmenge (mengenmäßig)',['Ertrag : Aufwand in Euro','Gewinn : Kapital','Kosten : Stück'],'Beispiel: 400 Teile in 8 Stunden = 50 Teile pro Stunde (Arbeitsproduktivität).']]);
Q('fhr-faktoren',[
 ['Welche betrieblichen Produktionsfaktoren gibt es nach Gutenberg?','ausführende Arbeit, Betriebsmittel, Werkstoffe und dispositiver Faktor',['Boden, Arbeit, Kapital','Geld, Menschen, Maschinen','Einkauf, Produktion, Verkauf'],'Boden, Arbeit, Kapital sind die volkswirtschaftlichen Faktoren. Der dispositive Faktor ist die Leitung, die alles plant und lenkt.'],
 ['Was ist der dispositive Faktor?','leitende, planende und organisierende Arbeit (Management)',['Arbeit an der Maschine','Rohstoffe','Gebäude'],'Er kombiniert die anderen Faktoren sinnvoll.']]);
Q('fhr-rf',[
 ['Wie hoch ist das Mindest-Stammkapital einer GmbH?','25.000 €',['1 €','50.000 €','12.500 €'],'Bei Gründung muss mindestens die Hälfte (12.500 €) eingezahlt sein. Die UG (haftungsbeschränkt) ist ab 1 € möglich.'],
 ['Wer haftet bei der OHG?','alle Gesellschafter unbeschränkt, unmittelbar und gesamtschuldnerisch',['nur die Gesellschaft','nur der Komplementär','niemand persönlich'],'Ein Gläubiger kann sich jeden Gesellschafter aussuchen und die ganze Schuld von ihm verlangen.'],
 ['Wer haftet bei der KG nur mit seiner Einlage?','der Kommanditist',['der Komplementär','der Geschäftsführer','alle Gesellschafter'],'Komplementär = Vollhafter und Chef, Kommanditist = Teilhafter und Geldgeber.'],
 ['Welche Organe hat eine AG?','Vorstand, Aufsichtsrat, Hauptversammlung',['Geschäftsführer und Gesellschafterversammlung','Komplementär und Kommanditist','Inhaber'],'Vorstand leitet, Aufsichtsrat kontrolliert, Hauptversammlung der Aktionäre entscheidet Grundsätzliches. Mindestkapital 50.000 €.'],
 ['Was ist ein Vorteil des Einzelunternehmens?','der Inhaber entscheidet allein und schnell',['beschränkte Haftung','viel Kapital','Steuervorteile immer'],'Nachteil: volle persönliche Haftung und begrenztes Kapital.']]);
Q('fhr-kaufvertrag',[
 ['Wodurch kommt ein Kaufvertrag zustande?','durch zwei übereinstimmende Willenserklärungen (Antrag und Annahme)',['durch Bezahlung','durch Lieferung','durch Unterschrift beim Notar'],'Antrag (z. B. Bestellung) + Annahme (z. B. Auftragsbestätigung) = Vertrag. Bezahlung und Lieferung sind dann die Erfüllung.'],
 ['Ist eine Anzeige in der Zeitung ein Angebot im rechtlichen Sinn?','Nein, es ist eine Aufforderung zur Abgabe eines Angebots',['Ja, immer','Nur bei Preisangabe','Nur bei Firmen'],'Schaufenster, Kataloge und Anzeigen richten sich an viele. Erst die Bestellung des Kunden ist der Antrag.'],
 ['Was bedeutet „unfrei“ bei den Lieferbedingungen?','der Käufer trägt die Versandkosten',['der Verkäufer trägt alle Kosten','die Ware ist nicht bezahlt','die Ware ist verzollt'],'Ohne Vereinbarung gilt: Warenschulden sind Holschulden, der Käufer trägt die Versandkosten ab Versandstation.'],
 ['Was bedeutet Eigentumsvorbehalt?','die Ware bleibt bis zur vollständigen Bezahlung Eigentum des Verkäufers',['der Käufer darf nicht weiterverkaufen','der Verkäufer behält die Ware','die Ware wird später geliefert'],'Der Käufer wird Besitzer (darf die Ware nutzen), aber erst mit Bezahlung Eigentümer.']]);
Q('fhr-stoerungen',[
 ['Welche Rechte hat der Käufer bei mangelhafter Lieferung zuerst?','Nacherfüllung: Nachbesserung oder Ersatzlieferung',['sofort Rücktritt','sofort Schadensersatz','Minderung ohne Frist'],'Vorrang hat die Nacherfüllung. Erst wenn sie scheitert, kann man zurücktreten, mindern oder Schadensersatz verlangen.'],
 ['Wann gerät ein Schuldner ohne Mahnung in Verzug?','wenn der Zahltermin kalendermäßig bestimmt ist',['nie','nach einer Woche','wenn er es vergisst'],'Beispiel: „zahlbar bis 15. März“. Bei Geldschulden auch automatisch 30 Tage nach Rechnung.'],
 ['Wie lange gilt die Gewährleistung bei neuen Sachen?','2 Jahre',['6 Monate','1 Jahr','3 Jahre'],'Beim Verbrauchsgüterkauf gilt im ersten Jahr eine Beweislastumkehr: Man vermutet, dass der Mangel schon bei Übergabe da war.'],
 ['Wie lange ist die regelmäßige Verjährungsfrist?','3 Jahre zum Jahresende',['2 Jahre','5 Jahre','30 Jahre'],'Sie beginnt am Ende des Jahres, in dem der Anspruch entstanden ist.']]);
Q('fhr-abc',[
 ['Was kennzeichnet A-Güter?','geringer Mengenanteil, hoher Wertanteil (ca. 80 % des Werts)',['hoher Mengenanteil, geringer Wert','alle Güter gleich','nur Hilfsstoffe'],'Auf A-Güter lohnt sich die meiste Aufmerksamkeit: genaue Planung, Preisverhandlungen, Just in time.'],
 ['Wie beschafft man C-Güter sinnvoll?','vereinfacht, in größeren Mengen, z. B. mit Rahmenvertrag',['Just in time mit genauer Planung','gar nicht','nur bei Bedarf einzeln teuer'],'C-Güter sind viele billige Teile (Schrauben, Büromaterial). Hier lohnt sich Aufwand nicht.']]);
Q('fhr-bestellmenge',[
 ['Welche Kosten sinken mit steigender Bestellmenge?','die bestellfixen Kosten pro Jahr',['die Lagerkosten','der Zins für gebundenes Kapital','die Versicherung'],'Wer selten und viel bestellt, hat wenig Bestellaufwand, aber hohe Lagerkosten. Die optimale Menge liegt dort, wo die Summe minimal ist.'],
 ['Was ist eine Voraussetzung der Andler-Formel?','konstanter Verbrauch und konstante Preise',['schwankender Bedarf','Mengenrabatte','unendliches Lager'],'Die Formel ist ein Modell. In der Praxis gibt es Rabatte und schwankende Mengen.']]);
Q('fhr-bestellverfahren',[
 ['Wie berechnet man den Meldebestand?','Tagesverbrauch · Lieferzeit + Mindestbestand',['Höchstbestand − Mindestbestand','Verbrauch : Lieferzeit','Mindestbestand · 2'],'Wird der Meldebestand erreicht, wird bestellt. Bis die Lieferung kommt, reicht der Vorrat genau, der Mindestbestand bleibt als Puffer.'],
 ['Was ist der Mindestbestand (eiserne Bestand)?','Sicherheitsreserve für Lieferverzögerungen',['der Bestand bei Bestellung','der höchste Bestand','die Bestellmenge'],'Er soll im Normalfall nicht angegriffen werden.']]);
Q('fhr-lagerkennzahlen',[
 ['Wie berechnet man die Umschlagshäufigkeit?','Jahresverbrauch : durchschnittlicher Lagerbestand',['Lagerbestand : Verbrauch','360 : Verbrauch','Bestand · Zinssatz'],'Je höher, desto kürzer liegt die Ware und desto weniger Kapital ist gebunden.'],
 ['Wie berechnet man die durchschnittliche Lagerdauer?','360 : Umschlagshäufigkeit',['Umschlagshäufigkeit : 360','Bestand : 12','Verbrauch · 360'],'Bei Umschlagshäufigkeit 12 liegt die Ware im Schnitt 30 Tage.']]);
Q('fhr-angebotsvergleich',[
 ['In welcher Reihenfolge rechnet man vom Listenpreis zum Bezugspreis?','Listenpreis − Rabatt − Skonto + Bezugskosten',['Listenpreis + Bezugskosten − Rabatt − Skonto','Listenpreis − Skonto − Rabatt','Listenpreis + Skonto'],'Listeneinkaufspreis − Liefererrabatt = Zieleinkaufspreis − Skonto = Bareinkaufspreis + Bezugskosten = Bezugspreis.'],
 ['Welche qualitativen Kriterien zählen beim Angebotsvergleich?','Qualität, Lieferzeit, Zuverlässigkeit, Service',['nur der Preis','nur der Rabatt','Größe des Lieferanten'],'Oft nutzt man eine Nutzwertanalyse: Kriterien gewichten, Punkte vergeben, Summe vergleichen.']]);
Q('fhr-makebuy',[
 ['Wann lohnt sich Eigenfertigung eher?','wenn die Menge über der kritischen Menge liegt',['bei kleinen Mengen','wenn Fremdbezug billiger ist','wenn keine Maschinen da sind'],'Eigenfertigung hat Fixkosten. Erst bei großen Mengen verteilen sie sich so, dass sie günstiger wird.']]);
Q('fhr-mix',[
 ['Welche vier Instrumente bilden den Marketing-Mix?','Produkt-, Preis-, Distributions- und Kommunikationspolitik',['Einkauf, Lager, Produktion, Verkauf','Werbung, Rabatt, Messe, Katalog','Markt, Preis, Kunde, Konkurrenz'],'Die vier P: Product, Price, Place, Promotion.'],
 ['Was ist Penetrationspreispolitik?','niedriger Einführungspreis, später erhöht',['hoher Einführungspreis, später gesenkt','Preis wie die Konkurrenz','Preis nach Kosten'],'Ziel: schnell viele Kunden gewinnen. Das Gegenteil (hoch einsteigen, dann senken) heißt Abschöpfungspreis oder Skimming.'],
 ['Was gehört zur Distributionspolitik?','Absatzwege wie direkter oder indirekter Vertrieb',['Werbung','Preisgestaltung','Produktdesign'],'Direkt: Hersteller verkauft selbst (Onlineshop). Indirekt: über Groß- und Einzelhandel.'],
 ['Was bedeutet AIDA in der Werbung?','Attention, Interest, Desire, Action',['Analyse, Idee, Durchführung, Abschluss','Angebot, Information, Direktwerbung, Aktion','Aufmerksamkeit, Interesse, Dauer, Anzahl'],'Werbung soll Aufmerksamkeit wecken, Interesse erzeugen, den Wunsch auslösen und zum Kauf bewegen.']]);
Q('fhr-plz',[
 ['In welcher Phase des Produktlebenszyklus sind die Gewinne meist am höchsten?','Reife',['Einführung','Rückgang','Entwicklung'],'In der Reifephase ist der Umsatz hoch und die Einführungskosten sind bezahlt. Danach drückt die Konkurrenz.'],
 ['Was ist ein „Star“ in der BCG-Matrix?','hoher Marktanteil in einem stark wachsenden Markt',['hoher Marktanteil, kaum Wachstum','kleiner Anteil, kaum Wachstum','kleiner Anteil, starkes Wachstum'],'Cash Cow = hoher Anteil, wenig Wachstum. Poor Dog = beides gering. Question Mark = kleiner Anteil, hohes Wachstum.']]);
Q('fhr-bilanz',[
 ['Was steht auf der Passivseite der Bilanz?','Eigenkapital und Fremdkapital (Mittelherkunft)',['Anlage- und Umlaufvermögen','Aufwendungen und Erträge','nur Schulden'],'Aktiva = wofür das Geld verwendet wurde, Passiva = woher es kommt. Beide Seiten sind gleich groß.'],
 ['Gehört ein Firmen-Lkw zum Anlage- oder Umlaufvermögen?','Anlagevermögen',['Umlaufvermögen','Eigenkapital','Fremdkapital'],'Anlagevermögen dient dem Betrieb dauerhaft (Gebäude, Maschinen, Fahrzeuge). Umlaufvermögen ist kurzfristig (Vorräte, Forderungen, Bank).'],
 ['Was ist das Inventar?','ausführliches Verzeichnis aller Vermögensteile und Schulden nach Art, Menge und Wert',['die Bilanz','die Gewinn- und Verlustrechnung','eine Liste der Mitarbeiter'],'Die Inventur ist das Zählen, das Inventar das Ergebnis, die Bilanz die kurze Zusammenfassung in Kontenform.']]);
Q('fhr-buchung',[
 ['Wie lautet der Buchungssatz: Kauf von Rohstoffen auf Ziel?','Aufwendungen für Rohstoffe (bzw. Rohstoffe) und Vorsteuer an Verbindlichkeiten',['Verbindlichkeiten an Rohstoffe','Bank an Rohstoffe','Rohstoffe an Bank'],'Auf Ziel heißt: später zahlen. Es entsteht eine Verbindlichkeit (Haben). Die Vorsteuer kann man vom Finanzamt zurückholen (Soll).'],
 ['Was gilt für Aktivkonten?','Zugänge im Soll, Abgänge im Haben',['Zugänge im Haben','Anfangsbestand im Haben','Saldo immer im Soll'],'Bei Passivkonten ist es umgekehrt. Merksatz: Aktiv = Anfangsbestand und Zugänge links.']]);
Q('fhr-abschreibung',[
 ['Warum schreibt man ab?','um den Wertverlust von Anlagen als Aufwand zu erfassen',['um Steuern zu hinterziehen','um Geld zu sparen','weil die Bank es verlangt'],'Eine Maschine verliert jedes Jahr an Wert. Diese Wertminderung ist Aufwand und senkt den Gewinn.'],
 ['Was ist bei der linearen Abschreibung gleich?','der jährliche Abschreibungsbetrag',['der Restwert','der Prozentsatz vom Restbuchwert','nichts'],'Anschaffungskosten : Nutzungsdauer = jährlicher Betrag. Bei der degressiven AfA sinkt der Betrag jedes Jahr.']]);
Q('fhr-kostenarten',[
 ['Sind Fertigungslöhne Einzel- oder Gemeinkosten?','Einzelkosten',['Gemeinkosten','Fixkosten immer','Sondereinzelkosten'],'Einzelkosten kann man einem Produkt direkt zurechnen (Material, Fertigungslohn). Gemeinkosten (Miete, Strom der Halle) nur über Zuschläge.'],
 ['Was sind fixe Kosten?','Kosten, die sich bei Änderung der Menge nicht ändern',['Kosten pro Stück','Materialkosten','Kosten, die mit der Menge steigen'],'Beispiel Miete: egal ob 10 oder 1.000 Stück. Pro Stück sinken die Fixkosten aber mit steigender Menge (Fixkostendegression).']]);
Q('fhr-zuschlag',[
 ['Wie lautet das Kalkulationsschema bis zu den Herstellkosten?','Materialkosten + Fertigungskosten',['Materialkosten + Gewinn','Selbstkosten + Gewinn','Fertigungslöhne + Vertriebskosten'],'Materialeinzel- + Materialgemeinkosten + Fertigungslöhne + Fertigungsgemeinkosten = Herstellkosten. Plus Verwaltung und Vertrieb = Selbstkosten.']]);
Q('fhr-deckungsbeitrag',[
 ['Wie berechnet man den Deckungsbeitrag pro Stück?','Verkaufspreis − variable Kosten pro Stück',['Preis − Fixkosten','Umsatz − Gewinn','Fixkosten : Menge'],'Der DB deckt erst die Fixkosten, danach ist jeder weitere Euro Gewinn.'],
 ['Wann sollte man einen Zusatzauftrag kurzfristig annehmen?','wenn sein Preis über den variablen Kosten liegt und Kapazität frei ist',['nur bei Gewinn auf Vollkostenbasis','nie','wenn er unter den variablen Kosten liegt'],'Die Fixkosten fallen ohnehin an. Jeder positive DB verbessert das Ergebnis.']]);
Q('fhr-markt',[
 ['Was passiert bei steigender Nachfrage und gleichem Angebot?','der Preis steigt',['der Preis sinkt','nichts','das Angebot sinkt'],'Mehr Käufer wollen dasselbe knappe Gut, also sind sie bereit, mehr zu zahlen.'],
 ['Was ist ein Polypol?','viele Anbieter und viele Nachfrager',['ein Anbieter','wenige Anbieter','ein Nachfrager'],'Monopol = ein Anbieter, Oligopol = wenige Anbieter.']]);
Q('fhr-viereck',[
 ['Welche vier Ziele bilden das magische Viereck?','Preisniveaustabilität, hoher Beschäftigungsstand, außenwirtschaftliches Gleichgewicht, stetiges Wachstum',['Gewinn, Umsatz, Kosten, Preis','Umweltschutz, Gerechtigkeit, Bildung, Gesundheit','Steuern, Zinsen, Löhne, Preise'],'Stabilitätsgesetz 1967. „Magisch“, weil man nicht alle Ziele gleichzeitig erreichen kann.'],
 ['Welche Inflationsrate strebt die EZB an?','2 %',['0 %','5 %','1 %'],'Mittelfristig 2 %. Leicht steigende Preise gelten als gesund, Deflation als gefährlich.']]);
Q('aevo-hf1',[
 ['Wer darf ausbilden?','wer persönlich und fachlich geeignet ist',['jeder Arbeitgeber','nur die IHK','nur Meister'],'Fachlich = Berufsabschluss plus berufs- und arbeitspädagogische Eignung (AEVO). Persönlich = keine Verstöße z. B. gegen das JArbSchG.']]);
Q('aevo-hf3',[
 ['Welche Schritte hat die Vier-Stufen-Methode?','vorbereiten, vormachen, nachmachen lassen, üben lassen',['erklären, prüfen, bewerten, loben','planen, durchführen, kontrollieren, verbessern','lesen, schreiben, rechnen, üben'],'Klassische Unterweisungsmethode für praktische Tätigkeiten.'],
 ['Was ist das Ziel der Leittextmethode?','selbstständiges Lernen nach dem Modell der vollständigen Handlung',['Auswendiglernen','Vormachen durch den Ausbilder','Gruppenarbeit ohne Ziel'],'Informieren, planen, entscheiden, ausführen, kontrollieren, bewerten.']]);
Q('mf-fuehrungsstile',[
 ['Was kennzeichnet den kooperativen Führungsstil?','Mitarbeitende werden an Entscheidungen beteiligt',['der Chef entscheidet allein','keiner führt','Strafen stehen im Vordergrund'],'Vorteil: Motivation und gute Ideen. Nachteil: Entscheidungen dauern länger.'],
 ['Was ist Laissez-faire?','die Führungskraft lässt die Gruppe gewähren und greift kaum ein',['streng autoritär','kooperativ mit Zielen','situativ'],'Funktioniert nur bei sehr selbstständigen Teams, sonst entstehen Chaos und Konflikte.']]);
Q('mr-arbeitszeit',[
 ['Wie viele Stunden darf ein Jugendlicher täglich höchstens arbeiten?','8 Stunden',['10 Stunden','6 Stunden','9 Stunden'],'JArbSchG: höchstens 8 Stunden täglich und 40 Stunden pro Woche, 5-Tage-Woche.']]);
Q('mb-investition',[
 ['Was gibt die Amortisationszeit an?','nach wie vielen Jahren das investierte Geld zurückgeflossen ist',['wie lange die Maschine hält','den Gewinn pro Jahr','den Zinssatz'],'Amortisationszeit = Anschaffungskosten : jährlicher Rückfluss (Gewinn + Abschreibung). Je kürzer, desto geringer das Risiko.']]);

/* ---------- Einfach erklärt (Beispiele aus dem Alltag) ---------- */
X('fhr-personalbedarf','Denk an eine Fußballmannschaft: Du brauchst 11 Spieler plus Ersatz für Verletzte (Brutto). Du hast schon 12, aber 2 hören im Sommer auf und 1 kommt aus der Jugend dazu. Also: 13 − 12 + 2 − 1 = 2. Du musst 2 neue suchen (Netto).');
X('fhr-personalbeschaffung','Intern heißt: Du suchst im eigenen Haus, wie ein Trainer, der einen Spieler aus der zweiten Mannschaft hochholt. Billig und bekannt, aber nichts Neues. Extern heißt: Du kaufst von außen, teurer, aber mit frischen Ideen.');
X('fhr-arbeitsvertrag','Der Arbeitsvertrag ist ein Tausch: Du gibst deine Arbeitszeit, der Betrieb gibt Geld. Wer aussteigen will, muss eine Frist einhalten, damit der andere sich darauf einstellen kann. Je länger du dabei bist, desto länger muss der Chef dir vorher Bescheid geben.');
X('fhr-entgelt','Zeitlohn: Du bekommst Geld für jede Stunde, egal wie viel du schaffst. Akkord: Du bekommst Geld für jedes Stück, schnell sein lohnt sich. Prämie: normaler Lohn plus Bonus, wenn du besonders gut warst.');
X('fhr-mitbestimmung','Der Betriebsrat ist wie die Klassensprecher der Belegschaft. Bei manchen Dingen darf er nur zuhören, bei anderen mitreden und bei manchen (z. B. wann die Arbeit anfängt) geht ohne sein Ja gar nichts.');
X('fhr-personalentwicklung','Personalentwicklung heißt: Mitarbeitende besser machen. Mehr Aufgaben derselben Art = Enlargement (breiter). Mehr Verantwortung = Enrichment (höher). Wechseln zwischen Plätzen = Rotation (rundherum).');
X('fhr-abc','Bei deinem Einkauf machen wenige teure Dinge (Fleisch, Kaffee) den Großteil der Rechnung aus, viele billige (Salz, Zahnstocher) kaum etwas. Auf die teuren achtest du genau, das sind A-Güter. Die billigen kaufst du einfach mit, das sind C-Güter.');
X('fhr-bestellmenge','Bestellst du oft kleine Mengen, zahlst du oft Versand. Bestellst du selten riesige Mengen, steht dein Lager voll und das Geld liegt fest. Die optimale Bestellmenge ist der Mittelweg, bei dem beides zusammen am billigsten ist.');
X('fhr-bestellverfahren','Wie beim Klopapier: Du kaufst nicht erst, wenn die letzte Rolle weg ist, sondern wenn noch so viel da ist, wie du brauchst, bis der Einkauf da ist, plus eine Rolle Reserve. Das ist der Meldebestand.');
X('fhr-kostenarten','Fixe Kosten sind wie deine Handy-Flatrate: gleich, egal wie viel du telefonierst. Variable Kosten sind wie Sprit: Je mehr du fährst, desto mehr zahlst du.');
X('fhr-deckungsbeitrag','Du verkaufst Waffeln für 2 €, Teig kostet 0,50 €. Jede Waffel bringt 1,50 € Deckungsbeitrag. Damit bezahlst du erst das Waffeleisen (Fixkosten). Ist das bezahlt, ist jede weitere Waffel Gewinn.');
X('fhr-zuschlag','Ein Tisch braucht Holz für 100 € und 2 Stunden Arbeit. Aber die Werkstatt kostet auch Miete und Strom. Das verteilt man mit Prozent-Zuschlägen auf jedes Produkt, damit am Ende alle Kosten im Preis stecken.');
X('fhr-rf','Bei der GmbH haftet nur das Geld in der Firma, dein Privathaus ist sicher. Bei OHG und Einzelunternehmen haftest du mit allem, was du hast. Bei der KG gibt es beides: einen Chef mit voller Haftung und Geldgeber, die nur ihre Einlage riskieren.');
X('fhr-kaufvertrag','Ein Vertrag braucht zwei, die dasselbe wollen. Einer sagt: „Ich will kaufen“, der andere: „Okay, ich verkaufe.“ Erst dann gilt er. Bezahlen und Liefern ist danach nur noch das Erfüllen.');
X('fhr-bilanz','Die Bilanz ist ein Foto vom Betrieb an einem Tag. Links steht, was der Betrieb hat (Maschinen, Geld). Rechts steht, wem das gehört (Eigentümer oder Bank). Beide Seiten sind immer gleich groß.');
X('fhr-markt','Wenn alle das neue Handy wollen, es aber nur wenige gibt, steigt der Preis. Wenn es überall herumliegt und keiner will es, sinkt der Preis. So treffen sich Angebot und Nachfrage beim Gleichgewichtspreis.');
})();

/* ---------- Mehr Übungen für alle Themen: automatisch aus dem Kernwissen ---------- */
(function(){
const LF = window.LF;
const sh = a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const STOP = new Set('der die das ein eine einer eines einem einen und oder mit von für bei aus nach über unter auch nicht nur wird werden ist sind hat haben kann können man wenn dann sich als wie zum zur im in an auf am bis beim dem den des durch gegen ohne um vor zwischen sehr mehr meist immer etwa oft also dabei damit dazu jede jeder jedes alle beim weil dass sowie bzw z b d h'.split(' '));
const NUMRE = /(\d+(?:[.,]\d+)?)\s*(%|€|mm|cm|m|km|kg|g|t|N|kN|Nm|W|kW|V|A|Ω|Hz|s|min|h|°C|°|Jahre|Monate|Wochen|Tage|Werktage|Stunden|Minuten)?/g;
function blanks(fact){const out=[];
 const nums=[...fact.matchAll(NUMRE)].filter(m=>m[1].length&&!/^[01]$/.test(m[1])&&m[2]);for(const m of nums)out.push({kind:'n',tok:m[0].trim()});
 const eq=fact.match(/^([^:=]{3,40})\s[=:]\s/);if(eq)out.push({kind:'term',tok:eq[1].trim(),start:true});
 const words=(fact.match(/[A-ZÄÖÜ][a-zäöüß]{7,}(?:-[A-ZÄÖÜa-zäöüß]+)?/g)||[]).filter(w=>!STOP.has(w.toLowerCase()));for(const w of words)out.push({kind:'w',tok:w});
 return out}
function build(){
 for(const s of LF.subjects){const pool={n:[],w:[],term:[]};
  for(const t of s.topics)for(const k of t.k)for(const b of blanks(k))pool[b.kind].push(b.tok);
  for(const t of s.topics){const extra=[];
   t.k.forEach((k,ki)=>{const bs=sh(blanks(k));for(const b of bs){const cands=[...new Set(pool[b.kind].filter(x=>x!==b.tok&&!k.includes(x)))];
     if(b.kind==='n'){const m=b.tok.match(/^(\d+(?:[.,]\d+)?)\s*(.*)$/);const v=parseFloat(m[1].replace(',','.'));if(isFinite(v)&&v>1){const u=m[2]?' '+m[2]:'';const fm=x=>(Number.isInteger(v)?Math.round(x):Math.round(x*10)/10).toLocaleString('de-DE')+u;
       for(const x of [v*2,v/2,v*1.5,v+ (v<10?1:10)])cands.push(fm(x))}}
     const wrong=sh([...new Set(cands)].filter(x=>x!==b.tok)).slice(0,3);if(wrong.length<3)continue;
     const gap=k.replace(b.tok,'_____');if(gap===k)continue;
     extra.push(['Lückentext: '+gap,b.tok,wrong,'Aus dem Kernwissen: '+k,'auto']);break}});
   const others=s.topics.filter(o=>o!==t);if(others.length>=2){const offs=others.flatMap(o=>o.k);
    t.k.slice(0,4).forEach(k=>{const wrong=sh(offs).slice(0,3);if(wrong.length===3)extra.push([`Welche Aussage gehört zum Thema „${t.t}“?`,k,wrong,`„${t.t}“: ${t.d} Die anderen Aussagen gehören zu anderen Themen aus ${s.name}.`,'auto'])})}
   t.q.push(...extra)}}}
build();
})();
