/* Lernfix – Lernstoff FHR Wirtschaft, Techniker und Meister
   Eigenständig für Lernfix geschrieben, orientiert an den üblichen Inhalten der
   Lehrpläne der Länder (Fachschule Technik, Höhere Berufsfachschule / FOS Wirtschaft)
   und an den Rahmenplänen für Meisterprüfungen (AEVO, Industriemeister, Teil III). */
(function(){
const LF = window.LF;
const T = (id,t,d,k,q,g)=>({id,t,d,k,q:q||[],g:g||null});
const S = (id,level,name,topics)=>LF.subjects.push({id,level,name,topics});

LF.levels.push(
 {id:'fhr',name:'Fachhochschulreife Wirtschaft',sub:'BWL, Rechnungswesen, VWL',mono:'FHR',color:'#ff3d7f'},
 {id:'tech',name:'Techniker',sub:'Maschinenbau, Mechanik, Betrieb',mono:'Tech',color:'#ff6a13',extra:['fhr-beschaffung','fhr-personal','fhr-kosten']},
 {id:'meister',name:'Meister',sub:'AEVO, Industrie- und Handwerksmeister',mono:'M',color:'#8b3dff',extra:['tech-statik','tech-festigkeit','fhr-kosten','fhr-recht','fhr-rechtsformen']}
);

/* ---------------- FHR WIRTSCHAFT ---------------- */
S('fhr-grundlagen','fhr','BWL-Grundlagen',[
 T('fhr-prinzip','Ökonomisches Prinzip und Kennzahlen','Wirtschaftlich handeln und messen.',
  ['Maximalprinzip: mit gegebenen Mitteln den größten Nutzen. Minimalprinzip: ein Ziel mit geringstem Einsatz.','Produktivität = Ausbringungsmenge / Einsatzmenge (mengenmäßig).','Wirtschaftlichkeit = Leistungen / Kosten (wertmäßig, > 1 ist gut).','Eigenkapitalrentabilität = Gewinn / Eigenkapital · 100. Gesamtkapitalrentabilität = (Gewinn + Fremdkapitalzinsen) / Gesamtkapital · 100.'],
  [['Gewinn 40.000 €, Eigenkapital 200.000 €. Eigenkapitalrentabilität?','20 %',['5 %','0,2 %','40 %']],['Welche Kennzahl ist wertmäßig?','Wirtschaftlichkeit',['Produktivität','Ausschussquote in Stück','Arbeitsstunden je Stück']]]),
 T('fhr-faktoren','Produktionsfaktoren und Unternehmensziele','Was ein Betrieb einsetzt und anstrebt.',
  ['Betriebliche Faktoren: ausführende Arbeit, Betriebsmittel, Werkstoffe und dispositiver Faktor (Leitung).','Ökonomische Ziele: Gewinn, Umsatz, Marktanteil, Liquidität.','Ökologische und soziale Ziele: Ressourcen schonen, sichere Arbeitsplätze.','Zielbeziehungen: komplementär, konkurrierend, indifferent.'],
  [['Gewinn steigern und Umweltschutz-Investitionen erhöhen sind kurzfristig oft …','konkurrierend',['komplementär','indifferent','identisch']]])
]);
S('fhr-rechtsformen','fhr','Rechtsformen',[
 T('fhr-rf','Rechtsformen im Überblick','Einzelunternehmen, Personen- und Kapitalgesellschaften.',
  ['Einzelunternehmen: ein Inhaber haftet unbeschränkt mit Privatvermögen.','OHG: alle Gesellschafter haften unbeschränkt, unmittelbar und gesamtschuldnerisch. KG: Komplementär voll, Kommanditist nur mit Einlage.','GmbH: Mindeststammkapital 25.000 €, Haftung auf Gesellschaftsvermögen beschränkt. UG (haftungsbeschränkt) ab 1 €.','AG: Mindestgrundkapital 50.000 €, Organe Vorstand, Aufsichtsrat, Hauptversammlung.'],
  [['Wie hoch ist das Mindeststammkapital einer GmbH?','25.000 €',['50.000 €','12.500 €','1 €']],['Wer haftet in der KG nur mit seiner Einlage?','der Kommanditist',['der Komplementär','alle Gesellschafter','niemand']]])
]);
S('fhr-recht','fhr','Wirtschaftsrecht',[
 T('fhr-kaufvertrag','Kaufvertrag','Zustandekommen und Pflichten.',
  ['Vertrag = zwei übereinstimmende Willenserklärungen: Antrag und Annahme.','Verkäufer: Ware mangelfrei übergeben und Eigentum verschaffen. Käufer: zahlen und Ware abnehmen.','Ein Angebot in Katalog oder Schaufenster ist meist nur eine Aufforderung zur Abgabe eines Antrags.','Geschäftsfähigkeit: unter 7 geschäftsunfähig, 7–17 beschränkt geschäftsfähig, ab 18 voll.'],
  [['Wodurch kommt ein Kaufvertrag zustande?','Antrag und Annahme',['nur durch Unterschrift','durch Lieferung','durch Bezahlung']],['Ab welchem Alter ist man voll geschäftsfähig?','18',['16','14','21']]]),
 T('fhr-stoerungen','Störungen des Kaufvertrags','Mangelhafte Lieferung, Lieferverzug, Zahlungsverzug.',
  ['Mangelhafte Lieferung: zuerst Nacherfüllung (Nachbesserung oder Neulieferung), danach Rücktritt, Minderung oder Schadensersatz.','Gewährleistungsfrist für neue bewegliche Sachen: 2 Jahre.','Lieferverzug: Lieferung fällig, schuldhaft nicht geliefert, meist Mahnung nötig (nicht beim Fixkauf).','Zahlungsverzug spätestens 30 Tage nach Fälligkeit und Rechnungszugang.'],
  [['Welches Recht hat der Käufer bei einem Mangel zuerst?','Nacherfüllung',['Rücktritt','Minderung','Schadensersatz statt der Leistung']]])
]);
S('fhr-beschaffung','fhr','Beschaffung und Lager',[
 T('fhr-abc','ABC- und XYZ-Analyse','Materialien nach Wert und Verbrauch einteilen.',
  ['A-Güter: ca. 10–20 % der Menge, aber ca. 70–80 % des Wertes. Genau planen, Preise verhandeln.','C-Güter: große Menge, geringer Wert. Vereinfachte Beschaffung, z. B. Rahmenverträge.','XYZ: X gleichmäßiger, Y schwankender, Z unregelmäßiger Verbrauch.','AX-Güter eignen sich für Just-in-time.'],
  [['Welche Güter machen den größten Wertanteil aus?','A-Güter',['B-Güter','C-Güter','Z-Güter']],['Für welche Kombination eignet sich Just-in-time am besten?','AX',['CZ','BZ','CX']]]),
 T('fhr-bestellmenge','Optimale Bestellmenge','Bestellkosten gegen Lagerhaltungskosten abwägen.',
  ['Viele kleine Bestellungen: hohe Bestellkosten, niedrige Lagerkosten. Wenige große: umgekehrt.','Andler-Formel: x_opt = √(200 · Jahresbedarf · Bestellkosten je Bestellung / (Einstandspreis · Lagerhaltungskostensatz in %)).','Im Optimum sind Bestellkosten und Lagerhaltungskosten gleich hoch.','Grenzen: konstanter Bedarf, keine Mengenrabatte, feste Preise angenommen.'],
  [['Was gilt im Optimum der Andler-Formel?','Bestellkosten = Lagerhaltungskosten',['Bestellkosten = 0','Lagerkosten sind maximal','Bestellmenge = Jahresbedarf']]],'andler'),
 T('fhr-bestellverfahren','Bestellpunkt- und Bestellrhythmusverfahren','Wann wird bestellt?',
  ['Meldebestand = Tagesverbrauch · Beschaffungszeit + Mindestbestand (eiserner Bestand).','Bestellpunktverfahren: bestellen, sobald der Meldebestand erreicht ist.','Bestellrhythmusverfahren: in festen Zeitabständen bestellen.','Höchstbestand begrenzt Lagerkosten und Lagerplatz.'],
  [['Tagesverbrauch 40 Stück, Lieferzeit 5 Tage, Mindestbestand 100. Meldebestand?','300 Stück',['200 Stück','145 Stück','500 Stück']]],'melde'),
 T('fhr-lagerkennzahlen','Lagerkennzahlen','Durchschnittlicher Bestand, Umschlag, Lagerdauer.',
  ['Durchschnittlicher Lagerbestand = (Anfangsbestand + 12 Monatsendbestände) / 13.','Umschlagshäufigkeit = Jahresverbrauch / durchschnittlicher Lagerbestand.','Durchschnittliche Lagerdauer = 360 / Umschlagshäufigkeit.','Lagerzinssatz = Marktzins · Lagerdauer / 360.'],
  [['Umschlagshäufigkeit 12. Durchschnittliche Lagerdauer?','30 Tage',['12 Tage','36 Tage','3 Tage']]],'lager'),
 T('fhr-angebotsvergleich','Angebotsvergleich und Bezugskalkulation','Den günstigsten Lieferer finden.',
  ['Listeneinkaufspreis − Liefererrabatt = Zieleinkaufspreis.','Zieleinkaufspreis − Liefererskonto = Bareinkaufspreis.','Bareinkaufspreis + Bezugskosten = Bezugspreis (Einstandspreis).','Neben dem Preis zählen Qualität, Lieferzeit, Zuverlässigkeit: Nutzwertanalyse mit gewichteten Kriterien.'],
  [['Was kommt zum Bareinkaufspreis hinzu, um den Bezugspreis zu erhalten?','Bezugskosten',['Skonto','Rabatt','Umsatzsteuer']]],'bezug'),
 T('fhr-makebuy','Eigenfertigung oder Fremdbezug','Make-or-buy kostenmäßig und qualitativ entscheiden.',
  ['Kurzfristig mit freier Kapazität: Eigenfertigung lohnt, wenn variable Stückkosten < Fremdbezugspreis.','Kritische Menge: x = Fixkosten / (Fremdbezugspreis − variable Stückkosten).','Qualitative Gründe: Know-how-Schutz, Abhängigkeit, Qualität, Kapazität.','Outsourcing verringert Fixkosten, erhöht Abhängigkeit.'],
  [['Fixkosten 30.000 €, variable Kosten 20 €/Stück, Fremdbezug 35 €/Stück. Ab welcher Menge lohnt Eigenfertigung?','ab 2.000 Stück',['ab 1.500 Stück','ab 857 Stück','ab 3.000 Stück']]],'makebuy')
]);
S('fhr-personal','fhr','Personalwirtschaft',[
 T('fhr-personalbedarf','Personalbedarfsplanung','Wie viele Mitarbeitende werden gebraucht?',
  ['Bruttopersonalbedarf = benötigte Stellen (inkl. Reserve für Urlaub und Krankheit).','Nettopersonalbedarf = Bruttobedarf − aktueller Bestand + Abgänge − feste Zugänge.','Ist das Ergebnis positiv: Personal beschaffen, negativ: Personal anpassen.','Quantitativ (wie viele), qualitativ (welche Qualifikation), zeitlich, örtlich.'],
  [['Bruttobedarf 120, Bestand 110, Abgänge 8, Zugänge 3. Nettobedarf?','15',['5','21','−5']]],'persbed'),
 T('fhr-personalbeschaffung','Personalbeschaffung und Auswahl','Mitarbeitende gewinnen: intern und extern.',
  ['Intern: Versetzung, Beförderung, innerbetriebliche Stellenausschreibung. Vorteil: geringe Kosten, Motivation, bekannte Person.','Extern: Stellenanzeige, Jobbörse, Arbeitsagentur, Social Media, Personalberater. Vorteil: neue Ideen, größere Auswahl.','Employer Branding: das Unternehmen als attraktiven Arbeitgeber zeigen.','Auswahl: Bewerbungsunterlagen sichten, Vorstellungsgespräch, Assessment-Center, Eignungstest. Das AGG verbietet Benachteiligung.'],
  [['Was ist ein Vorteil der internen Personalbeschaffung?','geringe Kosten und Motivation der Belegschaft',['mehr neue Ideen von außen','größere Auswahl','keine Einarbeitung nötig in jedem Fall']],['Welches Gesetz schützt Bewerber vor Diskriminierung?','AGG',['BGB § 622','KSchG','JArbSchG']]]),
 T('fhr-arbeitsvertrag','Arbeitsvertrag und Kündigung','Rechte und Pflichten, Fristen.',
  ['Pflichten AN: Arbeitspflicht, Treuepflicht. Pflichten AG: Vergütung, Fürsorgepflicht, Zeugnis.','Gesetzliche Grundkündigungsfrist: 4 Wochen zum 15. oder zum Monatsende; in der Probezeit 2 Wochen.','Für den Arbeitgeber verlängern sich die Fristen mit der Betriebszugehörigkeit (§ 622 BGB).','Kündigungsschutzgesetz: gilt bei mehr als 10 Beschäftigten und mehr als 6 Monaten Betriebszugehörigkeit. Kündigung muss sozial gerechtfertigt sein (personen-, verhaltens-, betriebsbedingt).'],
  [['Wie lang ist die gesetzliche Kündigungsfrist in der Probezeit?','2 Wochen',['4 Wochen','1 Monat','keine']],['Welche Form braucht eine Kündigung?','Schriftform',['mündlich reicht','E-Mail','SMS']]]),
 T('fhr-entgelt','Entgelt und Lohnformen','Zeitlohn, Akkord, Prämie, Brutto und Netto.',
  ['Zeitlohn: Bezahlung nach Arbeitszeit, gut bei Qualitätsarbeit.','Akkordlohn: nach Leistung. Stückakkord = Stückzahl · Akkordsatz; Akkordrichtsatz = Mindestlohn + Akkordzuschlag.','Prämienlohn: Grundlohn plus Prämie für Qualität, Ersparnis oder Menge.','Netto = Brutto − Lohnsteuer (ggf. Soli, Kirchensteuer) − Arbeitnehmeranteile zur Sozialversicherung (Renten-, Arbeitslosen-, Kranken-, Pflegeversicherung).'],
  [['Welche Versicherung zahlt der Arbeitgeber allein?','gesetzliche Unfallversicherung',['Rentenversicherung','Krankenversicherung','Pflegeversicherung']]]),
 T('fhr-mitbestimmung','Mitbestimmung und Betriebsrat','Betriebsverfassungsgesetz im Überblick.',
  ['Ein Betriebsrat kann ab 5 ständigen wahlberechtigten Arbeitnehmern gewählt werden.','Abstufung: Information, Beratung, Mitwirkung (Anhörung, Widerspruch), echte Mitbestimmung.','Echte Mitbestimmung (§ 87 BetrVG) z. B. bei Arbeitszeitlage, Urlaubsplan, Überwachungstechnik.','Vor jeder Kündigung muss der Betriebsrat angehört werden, sonst ist sie unwirksam.'],
  [['Ab wie vielen Arbeitnehmern kann ein Betriebsrat gewählt werden?','5',['10','20','50']]]),
 T('fhr-personalentwicklung','Personalentwicklung und Beurteilung','Mitarbeitende fördern und bewerten.',
  ['Maßnahmen: Weiterbildung, Job-Rotation, Job-Enlargement (mehr gleichartige Aufgaben), Job-Enrichment (mehr Verantwortung).','Mitarbeitergespräch mit Zielvereinbarung nach SMART: spezifisch, messbar, attraktiv, realistisch, terminiert.','Beurteilungsfehler: Halo-Effekt, Mildeeffekt, Nikolaus-Effekt (nur letzte Wochen zählen).','Arbeitszeugnis: einfach (Art und Dauer) oder qualifiziert (auch Leistung und Verhalten).'],
  [['Was bedeutet Job-Enrichment?','mehr Verantwortung und Entscheidungsspielraum',['mehr gleichartige Aufgaben','regelmäßiger Arbeitsplatzwechsel','weniger Arbeit']]])
]);
S('fhr-absatz','fhr','Absatz und Marketing',[
 T('fhr-mix','Marketing-Mix','Produkt, Preis, Kommunikation, Distribution.',
  ['Produktpolitik: Sortiment, Qualität, Marke, Verpackung, Service.','Preispolitik: Hochpreis, Niedrigpreis, Penetration (niedrig einsteigen), Skimming (hoch einsteigen), Rabatte.','Kommunikationspolitik: Werbung, Verkaufsförderung, Öffentlichkeitsarbeit, Social Media.','Distributionspolitik: direkter oder indirekter Absatzweg.'],
  [['Welche Preisstrategie startet hoch und senkt dann?','Skimming',['Penetration','Preisdifferenzierung','Dumping']]]),
 T('fhr-plz','Produktlebenszyklus und Portfolio','Phasen eines Produkts und BCG-Matrix.',
  ['Phasen: Einführung, Wachstum, Reife, Sättigung, Rückgang.','BCG-Matrix nach Marktwachstum und relativem Marktanteil.','Stars (hohes Wachstum, hoher Anteil), Cash Cows (niedriges Wachstum, hoher Anteil), Question Marks, Poor Dogs.','Cash Cows finanzieren Question Marks.'],
  [['Wie heißt ein Produkt mit hohem Marktanteil in einem gesättigten Markt?','Cash Cow',['Star','Question Mark','Poor Dog']]])
]);
S('fhr-rewe','fhr','Buchführung',[
 T('fhr-bilanz','Inventar und Bilanz','Vermögen und Kapital gegenüberstellen.',
  ['Aktiva (Mittelverwendung): Anlagevermögen und Umlaufvermögen.','Passiva (Mittelherkunft): Eigenkapital und Fremdkapital.','Summe Aktiva = Summe Passiva.','Bilanzveränderungen: Aktivtausch, Passivtausch, Aktiv-Passiv-Mehrung, Aktiv-Passiv-Minderung.'],
  [['Wir kaufen eine Maschine auf Ziel. Welche Bilanzveränderung?','Aktiv-Passiv-Mehrung',['Aktivtausch','Passivtausch','Aktiv-Passiv-Minderung']]]),
 T('fhr-buchung','Buchungssätze','Soll an Haben auf Bestands- und Erfolgskonten.',
  ['Buchungssatz: Soll an Haben. Aktivkonten nehmen im Soll zu, Passivkonten im Haben.','Aufwandskonten im Soll, Ertragskonten im Haben.','Beispiel: Barverkauf von Waren: Kasse an Umsatzerlöse und Umsatzsteuer.','Erfolgskonten werden über die GuV abgeschlossen, der Saldo geht ins Eigenkapital.'],
  [['Wir begleichen eine Lieferantenrechnung per Bank. Buchungssatz?','Verbindlichkeiten a. LL an Bank',['Bank an Verbindlichkeiten a. LL','Aufwand an Bank','Forderungen an Bank']]]),
 T('fhr-abschreibung','Abschreibung','Wertverlust von Anlagegütern buchen.',
  ['Lineare AfA: Anschaffungskosten / Nutzungsdauer = gleicher Betrag pro Jahr.','Anschaffungskosten = Preis − Preisminderungen + Anschaffungsnebenkosten (ohne Vorsteuer).','Im Anschaffungsjahr zeitanteilig (monatsgenau).','Buchung: Abschreibungen auf Sachanlagen an Maschinen.'],
  [['Maschine 60.000 €, Nutzungsdauer 8 Jahre. Lineare AfA pro Jahr?','7.500 €',['8.000 €','6.000 €','4.800 €']]],'afa')
]);
S('fhr-kosten','fhr','Kosten- und Leistungsrechnung',[
 T('fhr-kostenarten','Kostenarten, -stellen, -träger','Aufbau der KLR.',
  ['Kostenartenrechnung: Welche Kosten? (Material, Personal, Abschreibung …)','Kostenstellenrechnung: Wo? Verteilung der Gemeinkosten im BAB.','Kostenträgerrechnung: Wofür? Kalkulation der Produkte.','Einzelkosten direkt zurechenbar, Gemeinkosten über Zuschläge.'],
  [['Welche Frage beantwortet die Kostenstellenrechnung?','Wo sind die Kosten entstanden?',['Welche Kosten?','Wofür?','Wann?']]]),
 T('fhr-zuschlag','Zuschlagskalkulation','Selbstkosten und Angebotspreis berechnen.',
  ['MEK + MGK = Materialkosten; FEK + FGK = Fertigungskosten.','Materialkosten + Fertigungskosten = Herstellkosten.','Herstellkosten + Verwaltungs- und Vertriebsgemeinkosten = Selbstkosten.','Selbstkosten + Gewinn = Barverkaufspreis, dann Skonto, Provision, Rabatt im Hundert aufschlagen.'],
  [['Wozu gehören die Fertigungsgemeinkosten?','zu den Fertigungskosten',['zu den Materialkosten','zum Gewinn','zu den Vertriebskosten']]],'zuschlag'),
 T('fhr-deckungsbeitrag','Deckungsbeitrag und Break-even','Teilkostenrechnung.',
  ['Stückdeckungsbeitrag db = Preis − variable Stückkosten.','Gewinn = Gesamtdeckungsbeitrag − Fixkosten.','Break-even-Menge = Fixkosten / db.','Kurzfristige Preisuntergrenze = variable Stückkosten; langfristige = Selbstkosten.'],
  [['Preis 50 €, variable Kosten 30 €, Fixkosten 40.000 €. Break-even?','2.000 Stück',['800 Stück','1.333 Stück','4.000 Stück']]],'breakeven')
]);
S('fhr-vwl','fhr','Volkswirtschaft',[
 T('fhr-markt','Markt und Preisbildung','Angebot, Nachfrage, Gleichgewicht.',
  ['Steigt der Preis, sinkt die Nachfrage und steigt das Angebot.','Gleichgewichtspreis: angebotene Menge = nachgefragte Menge.','Über dem Gleichgewicht: Angebotsüberhang, darunter Nachfrageüberhang.','Marktformen: Polypol, Oligopol, Monopol.'],
  [['Was entsteht bei einem Preis über dem Gleichgewichtspreis?','Angebotsüberhang',['Nachfrageüberhang','Gleichgewicht','Monopol']]]),
 T('fhr-viereck','Wirtschaftspolitik','Magisches Viereck, Konjunktur, Geldpolitik.',
  ['Magisches Viereck: stabiles Preisniveau, hoher Beschäftigungsstand, außenwirtschaftliches Gleichgewicht, stetiges und angemessenes Wachstum.','Konjunkturphasen: Aufschwung, Boom, Abschwung, Tiefstand.','Die EZB strebt mittelfristig eine Inflationsrate von 2 % an.','Höhere Leitzinsen bremsen Kredite und Inflation.'],
  [['Welches Ziel gehört zum magischen Viereck?','stabiles Preisniveau',['gerechte Einkommensverteilung','Umweltschutz','hoher Gewinn']]])
]);

/* ---------------- TECHNIKER ---------------- */
S('tech-statik','tech','Technische Mechanik: Statik',[
 T('tm-kraft','Kräfte zerlegen und zusammensetzen','Zentrales Kräftesystem rechnerisch und zeichnerisch.',
  ['Eine Kraft ist bestimmt durch Betrag, Richtung und Angriffspunkt; auf ihrer Wirkungslinie ist sie verschiebbar.','Zerlegen: F_x = F · cos α, F_y = F · sin α (α zur x-Achse).','Resultierende: F_R = √((ΣF_x)² + (ΣF_y)²), Richtung tan α_R = ΣF_y / ΣF_x.','Zeichnerisch: Krafteck mit maßstäblichen Pfeilen, Kräfte aneinanderhängen.'],
  [['F = 500 N unter 30° zur x-Achse. Wie groß ist F_x?','≈ 433 N',['250 N','500 N','≈ 289 N']],['Zwei Kräfte von 300 N und 400 N stehen senkrecht. Resultierende?','500 N',['700 N','100 N','350 N']]],'kraft'),
 T('tm-moment','Moment und Momentensatz','Drehwirkung von Kräften.',
  ['Moment M = F · l, l ist der senkrechte Abstand der Wirkungslinie zum Drehpunkt (Hebelarm).','Vorzeichen festlegen, z. B. linksdrehend positiv.','Momentensatz: Das Moment der Resultierenden ist gleich der Summe der Einzelmomente.','Kräftepaar: zwei gleich große, entgegengesetzte, parallele Kräfte erzeugen ein reines Moment M = F · a.'],
  [['Eine Kraft von 200 N wirkt an einem 0,5 m langen Hebel senkrecht. Moment?','100 Nm',['400 Nm','200 Nm','0,4 Nm']]],'hebel'),
 T('tm-auflager','Gleichgewicht und Auflagerkräfte','Lager, Freischneiden und Gleichgewichtsbedingungen.',
  ['Freischneiden: Lager durch ihre Reaktionskräfte ersetzen.','Loslager: 1 Reaktion (senkrecht zur Gleitbahn). Festlager: 2 Reaktionen. Feste Einspannung: 3 (zwei Kräfte und ein Moment).','Gleichgewicht in der Ebene: ΣF_x = 0, ΣF_y = 0, ΣM = 0.','Einfeldträger mit Einzellast F: F_A = F · b / l, F_B = F · a / l, M_max = F · a · b / l unter der Last.'],
  [['Wie viele Reaktionen hat eine feste Einspannung in der Ebene?','3',['1','2','4']],['Träger l = 4 m, F = 8 kN mittig. Auflagerkraft F_A?','4 kN',['8 kN','2 kN','16 kN']]],'balken'),
 T('tm-fachwerk','Fachwerke','Stabkräfte mit Knotenpunkt- und Ritterschnittverfahren.',
  ['Ideale Fachwerke: gelenkige Knoten, Lasten nur in den Knoten, Stäbe nur auf Zug oder Druck.','Statisch bestimmt, wenn s = 2k − 3 (s Stäbe, k Knoten).','Knotenpunktverfahren: an jedem Knoten ΣF_x = 0 und ΣF_y = 0, mit Knoten mit höchstens 2 Unbekannten beginnen.','Ritterschnitt: höchstens 3 Stäbe schneiden, Momentengleichgewicht um Schnittpunkte zweier Stäbe.'],
  [['Ein Fachwerk hat 7 Knoten. Wie viele Stäbe braucht es für statische Bestimmtheit?','11',['14','10','12']],['Welche Kräfte treten in idealen Fachwerkstäben auf?','nur Zug- oder Druckkräfte',['Biegemomente','Torsionsmomente','Querkräfte']]]),
 T('tm-schwerpunkt','Schwerpunkt','Flächen- und Linienschwerpunkte berechnen.',
  ['Zusammengesetzte Flächen in Teilflächen mit bekannten Schwerpunkten zerlegen.','x_S = Σ(A_i · x_i) / ΣA_i, y_S = Σ(A_i · y_i) / ΣA_i.','Ausschnitte als negative Flächen einsetzen.','Schwerpunkt Dreieck: auf einem Drittel der Höhe von der Grundseite.'],
  [['Wo liegt der Schwerpunkt eines Dreiecks über der Grundseite?','bei h/3',['bei h/2','bei 2h/3','bei h/4']]],'schwerpunkt'),
 T('tm-reibung','Reibung','Haft- und Gleitreibung, schiefe Ebene, Seilreibung.',
  ['Reibkraft F_R = μ · F_N. Haftreibungszahl μ₀ ist größer als Gleitreibungszahl μ.','Schiefe Ebene: Hangabtrieb F_H = F_G · sin α, Normalkraft F_N = F_G · cos α.','Selbsthemmung, wenn tan α ≤ μ₀.','Seilreibung (Eytelwein): F₁ = F₂ · e^(μ·α), α im Bogenmaß.'],
  [['Wann gleitet ein Körper auf der schiefen Ebene nicht von selbst?','wenn tan α ≤ μ₀',['wenn sin α > μ₀','immer','wenn μ = 0']]],'reibung')
]);
S('tech-festigkeit','tech','Technische Mechanik: Festigkeitslehre',[
 T('fl-zug','Zug, Druck und Hookesches Gesetz','Spannung, Dehnung, zulässige Spannung.',
  ['Normalspannung σ = F / A in N/mm².','Dehnung ε = Δl / l₀. Hooke: σ = E · ε, Stahl E ≈ 210.000 N/mm², Aluminium ≈ 70.000 N/mm².','Längenänderung Δl = F · l₀ / (E · A).','Zulässige Spannung σ_zul = R_e / S (S Sicherheit, z. B. 1,5 bis 3).'],
  [['Rundstab d = 20 mm, F = 31,4 kN. Spannung?','≈ 100 N/mm²',['≈ 25 N/mm²','≈ 1570 N/mm²','≈ 50 N/mm²']],['Wie groß ist der E-Modul von Stahl ungefähr?','210.000 N/mm²',['70.000 N/mm²','21.000 N/mm²','2.100 N/mm²']]],'zug'),
 T('fl-abscher','Abscherung und Flächenpressung','Bolzen, Niete, Passfedern.',
  ['Scherspannung τ_a = F / (n · A), n = Anzahl der Scherflächen (zweischnittig n = 2).','Flächenpressung p = F / A_proj, bei Bolzen A_proj = d · s.','Zulässige Scherspannung ungefähr 0,6 bis 0,8 · σ_zul (werkstoffabhängig).','Lochen und Scheren: F = A · τ_aB (Scherfestigkeit).'],
  [['Ein Bolzen ist zweischnittig belastet. Wie viele Scherflächen zählen?','2',['1','4','0,5']]]),
 T('fl-biegung','Biegung','Biegespannung, Flächenmoment, Widerstandsmoment.',
  ['Biegespannung σ_b = M_b / W.','Rechteck: I = b·h³/12, W = b·h²/6. Vollkreis: I = π·d⁴/64, W = π·d³/32.','Steinerscher Satz: I = I_s + A · a².','Hochkant stehende Rechteckprofile sind viel biegesteifer, weil h quadratisch (W) bzw. kubisch (I) eingeht.'],
  [['Widerstandsmoment eines Rechtecks b = 20 mm, h = 60 mm (hochkant)?','12.000 mm³',['4.000 mm³','36.000 mm³','360.000 mm³']]],'biegung'),
 T('fl-torsion','Torsion','Verdrehung von Wellen.',
  ['Torsionsspannung τ_t = M_t / W_p.','Vollwelle: W_p = π · d³ / 16. Hohlwelle: W_p = π · (D⁴ − d⁴) / (16 · D).','Drehmoment aus Leistung: M = P / ω = P / (2 · π · n), praktisch M[Nm] = 9550 · P[kW] / n[1/min].','Erforderlicher Durchmesser: d = ∛(16 · M_t / (π · τ_zul)).'],
  [['Motor 15 kW bei 1450 1/min. Drehmoment ungefähr?','≈ 99 Nm',['≈ 21 Nm','≈ 990 Nm','≈ 9,9 Nm']]],'torsion'),
 T('fl-knickung','Knickung','Euler und Tetmajer.',
  ['Knicklänge s_k nach Eulerfall: einseitig eingespannt 2l, beidseitig gelenkig l, eingespannt-gelenkig ≈ 0,7l, beidseitig eingespannt 0,5l.','Euler: F_K = π² · E · I_min / s_k².','Schlankheitsgrad λ = s_k / i, Trägheitsradius i = √(I / A).','Euler gilt nur im elastischen Bereich (bei S235 etwa λ ≥ 104), darunter Tetmajer.'],
  [['Welche Knicklänge hat ein beidseitig gelenkig gelagerter Stab der Länge l?','l',['2l','0,5l','0,7l']]],'euler'),
 T('fl-zusammengesetzt','Zusammengesetzte Beanspruchung','Vergleichsspannung und Dauerfestigkeit.',
  ['Biegung und Torsion zugleich, z. B. in Getriebewellen.','Vergleichsspannung nach Gestaltänderungsenergiehypothese: σ_v = √(σ_b² + 3 · (α₀ · τ_t)²).','Wechselnde Belastung führt zu Dauerbruch; Kerben erhöhen die Spannung (Kerbwirkungszahl β_k).','Abhilfe: Rundungen, Entlastungskerben, gute Oberfläche.'],
  [['Welche Hypothese nutzt man meist für zähe Stähle?','Gestaltänderungsenergiehypothese',['Normalspannungshypothese','Hertzsche Pressung','Euler-Hypothese']]])
]);
S('tech-dynamik','tech','Technische Mechanik: Dynamik',[
 T('dy-kinematik','Kinematik','Geradlinige und kreisförmige Bewegung.',
  ['Gleichmäßig beschleunigt: v = v₀ + a·t, s = v₀·t + ½·a·t², v² = v₀² + 2·a·s.','Freier Fall: a = g ≈ 9,81 m/s².','Kreisbewegung: v = ω · r, ω = 2 · π · n (n in 1/s).','Im v-t-Diagramm ist die Fläche unter der Kurve der Weg.'],
  [['Ein Wagen beschleunigt aus dem Stand 4 s mit 2,5 m/s². Endgeschwindigkeit?','10 m/s',['6,5 m/s','20 m/s','1,6 m/s']]],'kinematik'),
 T('dy-kinetik','Kinetik','Kraft, Masse, Beschleunigung, Rotation.',
  ['Grundgesetz F = m · a. Prinzip von d’Alembert: Trägheitskraft −m·a einführen und Gleichgewicht ansetzen.','Rotation: M = J · α, J Massenträgheitsmoment (Vollzylinder J = ½ · m · r²).','Fliehkraft F_z = m · ω² · r = m · v² / r.','Impuls p = m · v, Kraftstoß F · Δt = Δp.'],
  [['Welche Kraft beschleunigt 1200 kg mit 1,5 m/s²?','1.800 N',['800 N','12.000 N','180 N']]]),
 T('dy-energie','Arbeit, Energie, Leistung','Energiesatz und Wirkungsgrad.',
  ['Arbeit W = F · s (Kraft in Wegrichtung). Hubarbeit W = m · g · h.','Energie: potentiell m·g·h, kinetisch ½·m·v², Rotation ½·J·ω².','Leistung P = W / t = F · v = M · ω.','Gesamtwirkungsgrad η = η₁ · η₂ · η₃ …'],
  [['Ein Kran hebt 500 kg in 10 s um 6 m. Leistung (ohne Verluste)?','≈ 2,94 kW',['≈ 0,3 kW','≈ 29,4 kW','3 kW genau']],['Drei Getriebestufen mit je η = 0,95. Gesamtwirkungsgrad?','≈ 0,857',['0,95','0,85 genau','2,85']]],'leistung')
]);
S('tech-werkstoff','tech','Werkstofftechnik',[
 T('wt-stahl','Eisen-Kohlenstoff und Stahlbezeichnungen','Stahl, Gusseisen, Kurznamen.',
  ['Stahl: Kohlenstoffgehalt bis etwa 2,06 %; darüber Gusseisen.','S235JR: Baustahl mit Mindeststreckgrenze 235 N/mm². E335: Maschinenbaustahl.','C45: unlegierter Vergütungsstahl mit 0,45 % C. 42CrMo4: 0,42 % C, ca. 1 % Cr (4 : 4), etwas Mo.','X5CrNi18-10: hochlegiert, 0,05 % C, 18 % Cr, 10 % Ni (nichtrostend).'],
  [['Was bedeutet die 235 in S235JR?','Mindeststreckgrenze 235 N/mm²',['Zugfestigkeit 235 N/mm²','0,235 % Kohlenstoff','Härte 235 HB']],['Wie viel Kohlenstoff hat C45?','0,45 %',['45 %','4,5 %','0,045 %']]]),
 T('wt-waerme','Wärmebehandlung','Glühen, Härten, Anlassen, Vergüten.',
  ['Härten: austenitisieren, schnell abschrecken, es entsteht hartes, sprödes Martensit.','Anlassen: erneutes Erwärmen nach dem Härten, baut Spannungen ab, erhöht Zähigkeit.','Vergüten = Härten + Anlassen bei hoher Temperatur: hohe Festigkeit und gute Zähigkeit.','Normalglühen: feines, gleichmäßiges Gefüge. Spannungsarmglühen: Eigenspannungen abbauen.'],
  [['Woraus besteht das Vergüten?','Härten und Anlassen bei hoher Temperatur',['nur Abschrecken','Normalglühen und Härten','Einsatzhärten']]]),
 T('wt-pruefung','Werkstoffprüfung','Zugversuch und Härteprüfung.',
  ['Zugversuch liefert Streckgrenze R_e (bzw. R_p0,2), Zugfestigkeit R_m, Bruchdehnung A.','Brinell (HBW): Hartmetallkugel, für weichere Werkstoffe.','Vickers (HV): Diamantpyramide, für alle Härtebereiche und dünne Schichten.','Rockwell (HRC): Diamantkegel, schnell, Eindringtiefe wird gemessen.'],
  [['Welcher Kennwert gibt die maximale Spannung im Zugversuch an?','Zugfestigkeit R_m',['Streckgrenze R_e','Bruchdehnung A','E-Modul']]])
]);
S('tech-fertigung','tech','Fertigungstechnik',[
 T('ft-din8580','Hauptgruppen der Fertigung','Einteilung nach DIN 8580.',
  ['1 Urformen (Gießen, Sintern), 2 Umformen (Schmieden, Biegen, Tiefziehen), 3 Trennen (Drehen, Fräsen, Bohren, Schleifen).','4 Fügen (Schweißen, Schrauben, Kleben), 5 Beschichten (Lackieren, Galvanisieren), 6 Stoffeigenschaft ändern (Härten, Glühen).','Urformen schafft den Zusammenhalt, Trennen vermindert ihn.','Die Wahl hängt von Stückzahl, Werkstoff, Genauigkeit und Kosten ab.'],
  [['Zu welcher Hauptgruppe gehört Gießen?','Urformen',['Umformen','Trennen','Fügen']],['Zu welcher Hauptgruppe gehört Härten?','Stoffeigenschaft ändern',['Beschichten','Urformen','Umformen']]]),
 T('ft-spanen','Spanende Fertigung','Schnittgeschwindigkeit, Drehzahl, Vorschub.',
  ['Schnittgeschwindigkeit v_c = π · d · n (d in m, n in 1/min → m/min).','Drehzahl n = v_c / (π · d).','Vorschubgeschwindigkeit v_f = f · n (Drehen) bzw. f_z · z · n (Fräsen).','Hauptnutzungszeit t_h = L / v_f.'],
  [['Welche Drehzahl braucht man für d = 50 mm und v_c = 157 m/min?','≈ 1000 1/min',['≈ 100 1/min','≈ 3140 1/min','≈ 500 1/min']]],'schnitt'),
 T('ft-giessen','Gießverfahren im Überblick','Formen, Verfahren und Gussfehler.',
  ['Verlorene Formen: Sandguss (große Teile, kleine Stückzahl), Feinguss (Wachsausschmelzverfahren, sehr genau).','Dauerformen: Kokillenguss, Druckguss (große Stückzahlen, dünnwandig, meist Al, Zn, Mg).','Schwindung beim Abkühlen: Modell wird mit Schwindmaß größer gefertigt.','Typische Fehler: Lunker, Gasblasen, Kaltlauf, Risse. Abhilfe durch Speiser und gute Entlüftung.'],
  [['Welches Verfahren eignet sich für große Stückzahlen dünnwandiger Al-Teile?','Druckguss',['Sandguss','Feinguss von Hand','Schmieden']]]),
 T('ft-fuegen','Fügen und Schweißen','Verfahren und Eignung.',
  ['Schmelzschweißen: Lichtbogenhandschweißen (E), MIG/MAG, WIG, Gasschmelzschweißen.','MAG (aktives Gas, z. B. CO₂-Gemisch) für Stahl, MIG (inertes Gas, Argon) für Aluminium.','WIG: sehr saubere Nähte, auch dünne Bleche und hochlegierte Stähle.','Lösbare Verbindungen: Schrauben, Stifte. Unlösbare: Schweißen, Nieten, Kleben.'],
  [['Welches Schutzgasverfahren nutzt man typisch für Aluminium?','MIG',['MAG','Autogen','Unterpulver']]])
]);
S('tech-me','tech','Maschinenelemente',[
 T('me-schrauben','Schrauben','Festigkeitsklassen und Vorspannung.',
  ['Festigkeitsklasse 8.8: R_m = 8 · 100 = 800 N/mm², R_e = 8 · 8 · 10 = 640 N/mm².','Spannungsquerschnitt A_s aus Tabelle (M10: 58 mm², M12: 84,3 mm²).','Schrauben werden vorgespannt, damit die Fuge unter Betriebskraft geschlossen bleibt.','Sicherungen: formschlüssig (Splint), kraftschlüssig, stoffschlüssig (Klebstoff).'],
  [['Welche Streckgrenze hat eine Schraube der Klasse 10.9?','900 N/mm²',['1000 N/mm²','109 N/mm²','90 N/mm²']]]),
 T('me-passungen','Toleranzen und Passungen','ISO-Passungssystem.',
  ['Einheitsbohrung: Bohrung H (unteres Abmaß 0), Welle variiert.','Spielpassung (z. B. H7/f7), Übergangspassung (z. B. H7/k6), Übermaßpassung (z. B. H7/s6).','Höchstspiel = Höchstmaß Bohrung − Mindestmaß Welle.','Grundtoleranzgrad IT: kleinere Zahl = engere Toleranz.'],
  [['Welche Passung ist H7/s6?','Übermaßpassung',['Spielpassung','Übergangspassung','keine Passung']]]),
 T('me-getriebe','Zahnräder und Übersetzungen','Übersetzung, Modul, Drehmoment.',
  ['Übersetzung i = n₁ / n₂ = z₂ / z₁ = M₂ / (M₁ · η).','Teilkreisdurchmesser d = m · z (m Modul).','Achsabstand a = m · (z₁ + z₂) / 2.','Mehrstufig: i_ges = i₁ · i₂ · …'],
  [['z₁ = 20, z₂ = 60, n₁ = 1500 1/min. n₂?','500 1/min',['4500 1/min','750 1/min','300 1/min']]],'getriebe'),
 T('me-lager','Lager und Verbindungen','Wälzlager, Gleitlager, Welle-Nabe.',
  ['Wälzlager: geringe Anlaufreibung, genormt. Gleitlager: dämpfend, unempfindlich bei Stößen.','Fest-Los-Lagerung: ein Lager nimmt axiale Kräfte auf, das andere gleicht Wärmedehnung aus.','Welle-Nabe: formschlüssig (Passfeder, Profilwelle), kraftschlüssig (Pressverband, Klemmverbindung).','Passfeder auf Flächenpressung nachrechnen.'],
  [['Wozu dient das Loslager?','Ausgleich von Längenänderungen',['axiale Kräfte aufnehmen','Drehmoment übertragen','Dichten']]])
]);
S('tech-elektro','tech','Elektrotechnik',[
 T('et-grundlagen','Gleichstromtechnik','Ohm, Leistung, Leitungswiderstand.',
  ['U = R · I, P = U · I = I² · R.','Leitungswiderstand R = ρ · l / A (Kupfer ρ ≈ 0,0178 Ω·mm²/m).','Reihen- und Parallelschaltung wie gewohnt.','Elektrische Arbeit W = P · t (kWh).'],
  [['Ein Gerät mit 2 kW läuft 3 h. Arbeit?','6 kWh',['0,67 kWh','5 kWh','6 kW']]],'ohm'),
 T('et-drehstrom','Wechsel- und Drehstrom','Leistung, Stern und Dreieck.',
  ['Netz in Deutschland: 230 V / 400 V, 50 Hz.','Drehstromleistung P = √3 · U · I · cos φ.','Stern: U_Strang = U / √3. Dreieck: U_Strang = U.','Stern-Dreieck-Anlauf senkt den Anlaufstrom auf etwa ein Drittel.'],
  [['Wirkleistung bei 400 V, 10 A, cos φ = 0,85 (Drehstrom)?','≈ 5,9 kW',['3,4 kW','≈ 6,9 kW','4 kW']]]),
 T('et-schutz','Schutzmaßnahmen','Sicherheit in elektrischen Anlagen.',
  ['Fünf Sicherheitsregeln: freischalten, gegen Wiedereinschalten sichern, Spannungsfreiheit feststellen, erden und kurzschließen, benachbarte Teile abdecken.','RCD (FI-Schutzschalter) löst bei Fehlerstrom aus, z. B. 30 mA für Personenschutz.','Schutzklassen: I (Schutzleiter), II (Schutzisolierung), III (Schutzkleinspannung).','Arbeiten nur durch Elektrofachkräfte oder unterwiesene Personen.'],
  [['Was ist die erste der fünf Sicherheitsregeln?','Freischalten',['Erden','Abdecken','Spannung prüfen']]])
]);
S('tech-qm','tech','Qualitätsmanagement',[
 T('qm-grundlagen','QM-Grundlagen und Werkzeuge','PDCA, ISO 9001, Q7.',
  ['PDCA-Zyklus: Plan, Do, Check, Act als kontinuierliche Verbesserung.','ISO 9001 beschreibt Anforderungen an ein QM-System (prozessorientiert).','Q7-Werkzeuge: Fehlersammelliste, Histogramm, Regelkarte, Pareto-Diagramm, Ishikawa-Diagramm, Korrelationsdiagramm, Flussdiagramm.','Ishikawa sortiert Ursachen nach 5M: Mensch, Maschine, Material, Methode, Mitwelt.'],
  [['Wofür steht das C im PDCA-Zyklus?','Check',['Control','Change','Correct']]]),
 T('qm-fmea','FMEA und Prozessfähigkeit','Fehler vorbeugen, Prozesse bewerten.',
  ['FMEA: mögliche Fehler, Folgen und Ursachen systematisch bewerten.','Risikoprioritätszahl RPZ = Auftreten · Bedeutung · Entdeckung (je 1 bis 10).','Prozessfähigkeit c_p = (OGW − UGW) / (6 · σ); c_pk berücksichtigt die Lage des Mittelwerts.','Üblich gefordert: c_pk ≥ 1,33.'],
  [['A = 4, B = 7, E = 5. Wie hoch ist die RPZ?','140',['16','28','35']]],'rpz')
]);
S('tech-zeichnen','tech','Technisches Zeichnen und CAD',[
 T('tz-grundlagen','Zeichnungsgrundlagen','Ansichten, Bemaßung, Toleranzen.',
  ['Projektionsmethode 1 (Europa): Draufsicht unter der Vorderansicht, Seitenansicht von links rechts daneben.','Maße in mm ohne Einheit, Maßzahl über der Maßlinie, lesbar von unten oder rechts.','Oberflächenangabe mit Ra in µm.','Form- und Lagetoleranzen: z. B. Ebenheit, Rundheit, Parallelität, Rechtwinkligkeit, Lauf.'],
  [['Wo liegt bei Projektionsmethode 1 die Draufsicht?','unter der Vorderansicht',['über der Vorderansicht','links daneben','rechts daneben']]]),
 T('tz-cad','CAD-Methoden','Skizze, Features, Baugruppe.',
  ['Parametrisch: Skizze mit Bemaßungen und Bedingungen, daraus Volumenkörper (Extrusion, Rotation).','Bedingungen: horizontal, parallel, tangential, gleich, fixiert. Voll bestimmte Skizzen sind stabil.','Baugruppen über Abhängigkeiten (Passungen) zusammensetzen.','Aus dem 3D-Modell werden Zeichnungen abgeleitet, Änderungen wirken assoziativ.'],
  [['Was bedeutet „voll bestimmte Skizze“?','Alle Freiheitsgrade sind durch Maße und Bedingungen festgelegt.',['Die Skizze ist farbig.','Sie hat keine Maße.','Sie ist schon extrudiert.']]])
]);

/* ---------------- MEISTER ---------------- */
S('m-aevo','meister','AEVO (Ausbildung der Ausbilder)',[
 T('aevo-hf1','HF 1: Ausbildungsvoraussetzungen prüfen','Gründe für Ausbildung, Eignung, rechtlicher Rahmen.',
  ['Gründe für Ausbildung: Fachkräftesicherung, geringere Einarbeitungskosten, Image, gesellschaftliche Verantwortung.','Duales System: Lernorte Betrieb und Berufsschule. Grundlage: Berufsbildungsgesetz (BBiG), Handwerksordnung (HwO).','Ausbildungsordnung legt Berufsbild, Dauer, Ausbildungsrahmenplan und Prüfungsanforderungen fest.','Eignung: persönliche Eignung (Betrieb) und fachliche Eignung (Ausbilder, berufs- und arbeitspädagogisch nach AEVO); die zuständige Stelle (IHK/HWK) überwacht.'],
  [['Welche Lernorte gehören zum dualen System?','Betrieb und Berufsschule',['Schule und Universität','Betrieb und Kammer','Berufsschule und Volkshochschule']],['Was legt die Ausbildungsordnung fest?','Berufsbild, Dauer, Rahmenplan, Prüfungsanforderungen',['das Gehalt','den Urlaub des Ausbilders','die Schulnoten']]]),
 T('aevo-hf2','HF 2: Ausbildung vorbereiten und einstellen','Betrieblicher Ausbildungsplan, Auswahl, Vertrag.',
  ['Betrieblicher Ausbildungsplan: sachliche und zeitliche Gliederung aus dem Ausbildungsrahmenplan.','Auswahlverfahren: Bewerbungsunterlagen, Einstellungstest, Vorstellungsgespräch, Praktikum.','Ausbildungsvertrag vor Beginn schriftlich niederlegen und bei der zuständigen Stelle eintragen lassen. Probezeit 1 bis 4 Monate.','Bei Minderjährigen: Erstuntersuchung nach JArbSchG vor Beginn (nicht älter als 14 Monate).'],
  [['Wie lang darf die Probezeit in der Ausbildung sein?','1 bis 4 Monate',['bis 6 Monate','genau 3 Monate','2 Wochen']],['Wer unterschreibt bei Minderjährigen den Ausbildungsvertrag zusätzlich?','die gesetzlichen Vertreter',['die Berufsschule','die Agentur für Arbeit','niemand']]]),
 T('aevo-hf3','HF 3: Ausbildung durchführen','Lernen fördern, Methoden, Beurteilung.',
  ['Vier-Stufen-Methode: vorbereiten, vormachen und erklären, nachmachen lassen, üben.','Handlungsorientierte Methoden: Leittextmethode, Projektmethode, Lernauftrag. Vollständige Handlung: informieren, planen, entscheiden, ausführen, kontrollieren, bewerten.','Lernziele: kognitiv (Wissen), affektiv (Einstellung), psychomotorisch (Fertigkeiten).','Feedback zeitnah, konkret und wertschätzend. Ausbildungsnachweis regelmäßig kontrollieren.'],
  [['Welche Stufe kommt bei der Vier-Stufen-Methode nach „vormachen“?','nachmachen lassen',['üben','vorbereiten','prüfen']],['Welcher Lernzielbereich betrifft Einstellungen und Werte?','affektiv',['kognitiv','psychomotorisch','motorisch']]]),
 T('aevo-hf4','HF 4: Ausbildung abschließen','Prüfung, Zeugnis, Fortbildung.',
  ['Anmeldung zur Abschluss- bzw. Gesellenprüfung bei der zuständigen Stelle; Freistellung am Prüfungstag.','Verkürzung auf Antrag bei guten Leistungen oder Vorbildung; Verlängerung auf Antrag, wenn das Ziel sonst nicht erreichbar ist.','Ausbildung endet mit Bestehen der Prüfung (Bekanntgabe des Ergebnisses), spätestens mit Ablauf der Ausbildungszeit.','Der Betrieb muss ein Zeugnis ausstellen; auf Verlangen ein qualifiziertes.'],
  [['Wann endet das Ausbildungsverhältnis bei bestandener Prüfung?','mit Bekanntgabe des Prüfungsergebnisses',['am Ende des Kalenderjahres','mit dem Zeugnis der Berufsschule','immer erst am Vertragsende']]])
]);
S('m-recht','meister','Rechtsbewusstes Handeln',[
 T('mr-arbeitszeit','Arbeitszeit und Arbeitsschutz','ArbZG, JArbSchG, Mutterschutz.',
  ['ArbZG: werktäglich höchstens 8 h, bis 10 h, wenn im Durchschnitt von 6 Monaten oder 24 Wochen 8 h nicht überschritten werden.','Pausen: mehr als 6 h → 30 min, mehr als 9 h → 45 min. Ruhezeit mindestens 11 h.','JArbSchG: Jugendliche höchstens 8 h täglich und 40 h pro Woche, 5-Tage-Woche.','Arbeitgeber muss Gefährdungsbeurteilungen erstellen und Beschäftigte unterweisen (ArbSchG).'],
  [['Wie lang muss die Pause bei 8 h Arbeit mindestens sein?','30 Minuten',['15 Minuten','45 Minuten','60 Minuten']],['Wie lang ist die Mindestruhezeit nach Arbeitsende?','11 Stunden',['8 Stunden','10 Stunden','12 Stunden']]]),
 T('mr-betrvg','Betriebsverfassung und Kündigungsschutz','Rechte des Betriebsrats, Kündigung.',
  ['Mitbestimmung in sozialen Angelegenheiten nach § 87 BetrVG (z. B. Arbeitszeit, Überwachung, Entlohnungsgrundsätze).','Anhörung des Betriebsrats vor jeder Kündigung.','Besonderer Kündigungsschutz: Schwangere, Schwerbehinderte (Zustimmung Integrationsamt), Betriebsratsmitglieder, Auszubildende nach der Probezeit.','Abmahnung vor verhaltensbedingter Kündigung: Fehlverhalten benennen, Konsequenzen androhen.'],
  [['Was muss vor einer verhaltensbedingten Kündigung in der Regel erfolgen?','eine Abmahnung',['eine Versetzung','eine Gehaltserhöhung','nichts']]]),
 T('mr-umwelt','Umwelt- und Produkthaftung','Verantwortung im Betrieb.',
  ['Kreislaufwirtschaft: vermeiden vor verwerten vor beseitigen.','Gefahrstoffe: Sicherheitsdatenblatt, Betriebsanweisung, Unterweisung.','Produkthaftungsgesetz: Hersteller haftet verschuldensunabhängig für Schäden durch fehlerhafte Produkte.','Betriebsbeauftragte z. B. für Abfall, Immissionsschutz, Gewässerschutz.'],
  [['Welche Rangfolge gilt in der Kreislaufwirtschaft?','vermeiden, verwerten, beseitigen',['beseitigen, verwerten, vermeiden','verwerten, vermeiden, beseitigen','nur beseitigen']]])
]);
S('m-bwl','meister','Betriebswirtschaftliches Handeln',[
 T('mb-organisation','Aufbau- und Ablauforganisation','Organigramme und Prozesse.',
  ['Aufbauorganisation: Stellen, Abteilungen, Instanzen. Formen: Einlinien-, Mehrlinien-, Stablinien-, Matrixorganisation.','Ablauforganisation: zeitliche und räumliche Abfolge der Arbeit.','Leitungsspanne = Anzahl der direkt unterstellten Mitarbeitenden.','Prozessorientierung: Abläufe kundenorientiert über Abteilungsgrenzen gestalten.'],
  [['Welche Organisation hat eine klare Weisungslinie zu genau einem Vorgesetzten?','Einlinienorganisation',['Mehrlinienorganisation','Matrixorganisation','Spartenorganisation ohne Leitung']]]),
 T('mb-investition','Investitionsrechnung','Kostenvergleich und Amortisation.',
  ['Kostenvergleich: Gesamtkosten pro Periode oder pro Stück der Alternativen vergleichen.','Amortisationszeit = Anschaffungskosten / jährlicher Rückfluss (Gewinn + Abschreibung).','Rentabilität = durchschnittlicher Gewinn / durchschnittlich gebundenes Kapital · 100.','Kalkulatorische Zinsen auf das durchschnittlich gebundene Kapital (Anschaffungswert / 2).'],
  [['Anschaffung 80.000 €, jährlicher Rückfluss 20.000 €. Amortisationszeit?','4 Jahre',['2 Jahre','5 Jahre','8 Jahre']]],'amort'),
 T('mb-maschinenstundensatz','Maschinenstundensatz','Maschinenkosten verursachungsgerecht verrechnen.',
  ['Maschinenabhängige Kosten: kalkulatorische Abschreibung, kalkulatorische Zinsen, Raumkosten, Energiekosten, Instandhaltung.','Maschinenstundensatz = maschinenabhängige Kosten pro Jahr / Maschinenlaufzeit pro Jahr.','Restfertigungsgemeinkosten werden weiter als Zuschlag auf die Fertigungslöhne verrechnet.','Genauer als ein pauschaler FGK-Zuschlag bei hohem Maschinenanteil.'],
  [['Maschinenkosten 96.000 € pro Jahr, Laufzeit 1.600 h. Maschinenstundensatz?','60 €/h',['16 €/h','96 €/h','6 €/h']]])
]);
S('m-fuehrung','meister','Zusammenarbeit und Führung',[
 T('mf-fuehrungsstile','Führungsstile und Motivation','Führen nach Situation und Mensch.',
  ['Führungsstile: autoritär, kooperativ, laissez-faire. Situatives Führen passt den Stil an Reifegrad und Aufgabe an.','Maslow: Grundbedürfnisse, Sicherheit, soziale Bedürfnisse, Wertschätzung, Selbstverwirklichung.','Herzberg: Hygienefaktoren (Lohn, Arbeitsbedingungen) verhindern Unzufriedenheit, Motivatoren (Anerkennung, Verantwortung) schaffen Zufriedenheit.','Delegation: Aufgabe, Kompetenz und Verantwortung gemeinsam übertragen.'],
  [['Was ist nach Herzberg ein Motivator?','Anerkennung',['Gehalt','Beleuchtung','Firmenwagen']],['Was gehört bei Delegation zusammen?','Aufgabe, Kompetenz, Verantwortung',['nur die Aufgabe','Aufgabe und Kontrolle','Verantwortung ohne Kompetenz']]]),
 T('mf-kommunikation','Kommunikation und Konflikte','Gesprächsführung im Betrieb.',
  ['Vier-Seiten-Modell (Schulz von Thun): Sachinhalt, Selbstoffenbarung, Beziehung, Appell.','Aktives Zuhören: paraphrasieren, nachfragen, Gefühle spiegeln.','Ich-Botschaften statt Du-Vorwürfe.','Konfliktgespräch: vorbereiten, Sachverhalt klären, Sichtweisen hören, Lösungen vereinbaren, nachhalten.'],
  [['Welche Seite gehört NICHT zum Vier-Seiten-Modell?','Motivation',['Appell','Beziehung','Selbstoffenbarung']]]),
 T('mf-gruppen','Gruppen und Teams','Teamentwicklung und Rollen.',
  ['Phasen nach Tuckman: Forming, Storming, Norming, Performing (und Adjourning).','Formelle Gruppen sind organisatorisch festgelegt, informelle entstehen von selbst.','Gruppennormen und Rollen beeinflussen die Leistung.','Probleme: Gruppendenken, Mobbing, Außenseiter. Die Führungskraft greift früh ein.'],
  [['In welcher Phase entstehen typischerweise Konflikte?','Storming',['Forming','Norming','Performing']]])
]);
S('m-technik','meister','Technik und Organisation (Industriemeister)',[
 T('mt-instandhaltung','Instandhaltung','Wartung, Inspektion, Instandsetzung, Verbesserung.',
  ['Instandhaltung nach DIN 31051: Wartung, Inspektion, Instandsetzung, Verbesserung.','Strategien: ausfallbedingt, vorbeugend (zeit- oder intervallbezogen), zustandsorientiert, vorausschauend.','TPM (Total Productive Maintenance): Bedienende übernehmen einfache Wartung, Ziel Null Ausfälle.','Kennzahl Verfügbarkeit = Laufzeit / (Laufzeit + Ausfallzeit).'],
  [['Welche vier Grundmaßnahmen nennt DIN 31051?','Wartung, Inspektion, Instandsetzung, Verbesserung',['Planen, Bauen, Testen, Liefern','Reinigen, Ölen, Prüfen, Melden','Einkauf, Lager, Montage, Versand']]]),
 T('mt-refa','Zeitwirtschaft nach REFA','Auftragszeit und Vorgabezeiten.',
  ['Auftragszeit T = Rüstzeit t_r + Ausführungszeit t_a.','Ausführungszeit t_a = m · t_e (m Menge, t_e Zeit je Einheit).','t_e = Grundzeit t_g + Erholungszeit t_er + Verteilzeit t_v.','Verteilzeiten oft als Prozentzuschlag auf die Grundzeit.'],
  [['Rüstzeit 30 min, Zeit je Einheit 2 min, 50 Stück. Auftragszeit?','130 min',['100 min','80 min','32 min']]],'refa'),
 T('mt-pps','Produktionsplanung und -steuerung','Termine, Kapazität, Netzplan.',
  ['Durchlaufzeit = Rüstzeiten + Bearbeitungszeiten + Liege- und Transportzeiten.','Kapazitätsauslastung = Belastung / Kapazität · 100.','Netzplan: frühester und spätester Anfang, Puffer; kritischer Pfad hat Puffer 0.','Kanban: Pull-Prinzip, Karten steuern den Nachschub.'],
  [['Welche Vorgänge liegen auf dem kritischen Pfad?','Vorgänge ohne Puffer',['Vorgänge mit großem Puffer','die kürzesten Vorgänge','alle Vorgänge']]]),
 T('mt-arbeitsschutz','Arbeits-, Umwelt- und Gesundheitsschutz','Gefährdungen beurteilen und Maßnahmen wählen.',
  ['STOP-Prinzip: Substitution, technische, organisatorische, persönliche Schutzmaßnahmen (in dieser Rangfolge).','Gefährdungsbeurteilung: Gefährdungen ermitteln, bewerten, Maßnahmen festlegen, umsetzen, Wirksamkeit prüfen, dokumentieren.','Unterweisungen vor Aufnahme der Tätigkeit und mindestens jährlich, bei Jugendlichen halbjährlich.','Fachkraft für Arbeitssicherheit und Betriebsarzt beraten den Arbeitgeber.'],
  [['Welche Maßnahme hat nach dem STOP-Prinzip Vorrang?','Substitution',['persönliche Schutzausrüstung','Unterweisung','Warnschild']]]),
 T('mt-physik','Naturwissenschaftliche Grundlagen','Wärme, Druck, Hydraulik.',
  ['Wärmeausdehnung Δl = α · l₀ · Δϑ (Stahl α ≈ 12 · 10⁻⁶ 1/K).','Druck p = F / A, 1 bar = 10 N/cm² = 0,1 N/mm².','Hydraulische Presse: F₁ / A₁ = F₂ / A₂.','Wärmemenge Q = m · c · Δϑ (Wasser c ≈ 4,19 kJ/(kg·K)).'],
  [['Ein Stahlstab 2 m wird um 50 K erwärmt. Längenänderung?','≈ 1,2 mm',['≈ 0,12 mm','≈ 12 mm','≈ 0,6 mm']]],'waerme')
]);
S('m-teil3','meister','Wirtschaft und Recht (Handwerksmeister Teil III)',[
 T('m3-gruendung','Existenzgründung und Businessplan','Vom Plan zum eigenen Betrieb.',
  ['Businessplan: Geschäftsidee, Markt und Wettbewerb, Marketing, Organisation, Finanzplan.','Gründungsschritte: Eintragung in die Handwerksrolle, Gewerbeanmeldung, Finanzamt, Berufsgenossenschaft, Versicherungen.','Standortfaktoren: Kunden, Konkurrenz, Verkehrsanbindung, Kosten, Fachkräfte.','Rechtsform beeinflusst Haftung, Steuern, Kapitalbedarf und Image.'],
  [['Was gehört in jeden Businessplan?','ein Finanzplan',['die Schulnoten des Gründers','ein Firmenlogo','ein Arbeitsvertrag']]]),
 T('m3-finanzierung','Finanzierung und Liquidität','Kapital beschaffen und zahlungsfähig bleiben.',
  ['Eigenfinanzierung (Einlagen, Gewinne) und Fremdfinanzierung (Kredit, Lieferantenkredit, Leasing).','Lieferantenkredit ist meist teuer: Skonto ausnutzen lohnt sich fast immer.','Liquidität 2. Grades = (flüssige Mittel + kurzfristige Forderungen) / kurzfristige Verbindlichkeiten · 100, Ziel ≥ 100 %.','Goldene Bilanzregel: langfristiges Vermögen langfristig finanzieren.'],
  [['Was besagt die goldene Bilanzregel?','Langfristiges Vermögen soll langfristig finanziert sein.',['Eigenkapital muss 50 % sein.','Kredite sind verboten.','Gewinn ist immer zu entnehmen.']]],'zins')
]);
})();
