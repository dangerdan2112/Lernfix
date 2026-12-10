/* Lernfix – Lernstoff Schule (Klasse 1 bis Abitur)
   Alle Texte sind eigenständig für Lernfix geschrieben (Allgemeinwissen der Fächer,
   orientiert an den üblichen Themen der Bildungs- und Lehrpläne der Länder).
   Format: T(id, Titel, Kurzbeschreibung, [Kernwissen], [[Frage, Antwort, [falsche Optionen]]], Generator) */
(function(){
const LF = window.LF = window.LF || {levels:[],subjects:[]};
const T = (id,t,d,k,q,g)=>({id,t,d,k,q:q||[],g:g||null});
const S = (id,level,name,topics)=>LF.subjects.push({id,level,name,topics});

LF.levels.push(
 {id:'grund',name:'Grundschule',sub:'Klasse 1–4',mono:'1–4',color:'#f5a300'},
 {id:'sek1',name:'Mittelstufe',sub:'Klasse 5–10',mono:'5–10',color:'#1fae6a'},
 {id:'abi',name:'Oberstufe & Abitur',sub:'Klasse 11–13',mono:'Abi',color:'#2f6bff'}
);

/* ---------------- GRUNDSCHULE ---------------- */
S('gs-mathe','grund','Mathematik',[
 T('gs-plus','Plus und Minus bis 100','Addieren und Subtrahieren im Zahlenraum bis 100.',
  ['Erst die Zehner, dann die Einer: 34 + 25 = 30 + 20 + 4 + 5 = 59.','Über den Zehner springen: 38 + 5 = 38 + 2 + 3 = 43.','Minus ist die Umkehrung von Plus: Probe 59 − 25 = 34.','Tauschaufgabe: 7 + 5 = 5 + 7. Bei Minus darf man nicht tauschen.'],
  [['Was ist 47 + 36?','83',['73','81','84']],['Was ist 92 − 57?','35',['45','25','39']],['Welche Aufgabe ist die Umkehraufgabe zu 18 + 7 = 25?','25 − 7 = 18',['7 + 18 = 25','25 + 7 = 32','18 − 7 = 11']]],'plusminus'),
 T('gs-1x1','Das kleine Einmaleins','Malnehmen und Teilen bis 10 · 10.',
  ['Malnehmen ist wiederholtes Plus: 4 · 3 = 3 + 3 + 3 + 3.','Kernaufgaben merken: 1·, 2·, 5·, 10·. Daraus ableiten: 6 · 7 = 5 · 7 + 7.','Teilen ist die Umkehrung: 42 : 6 = 7, weil 6 · 7 = 42.','Bei Teilen kann ein Rest bleiben: 23 : 5 = 4 Rest 3.'],
  [['Was ist 7 · 8?','56',['54','48','64']],['Was ist 63 : 9?','7',['6','8','9']],['Was ist 29 : 4?','7 Rest 1',['6 Rest 5','7 Rest 2','8']]],'einmaleins'),
 T('gs-schriftlich','Schriftliches Rechnen','Schriftlich addieren, subtrahieren, multiplizieren und dividieren.',
  ['Stellengerecht untereinander schreiben: Einer unter Einer, Zehner unter Zehner.','Übertrag klein notieren und in der nächsten Stelle mitrechnen.','Schriftlich multiplizieren: mit jeder Ziffer einzeln malnehmen, eine Stelle nach rechts versetzt, dann addieren.','Überschlag vorher: 398 · 21 ≈ 400 · 20 = 8000.'],
  [['Was ist 456 + 378?','834',['724','824','844']],['Was ist 703 − 268?','435',['445','535','465']],['Was ist 125 · 12?','1500',['1250','1400','1520']]],'schriftlich'),
 T('gs-groessen','Größen: Geld, Längen, Zeit, Gewicht','Einheiten kennen und umrechnen.',
  ['1 € = 100 ct. 1 m = 100 cm, 1 cm = 10 mm, 1 km = 1000 m.','1 kg = 1000 g, 1 t = 1000 kg.','1 h = 60 min, 1 min = 60 s, 1 Tag = 24 h.','Beim Umrechnen in eine kleinere Einheit wird die Zahl größer.'],
  [['Wie viele Zentimeter sind 3 m 45 cm?','345 cm',['3450 cm','34,5 cm','3045 cm']],['Wie viele Minuten sind 2 h 15 min?','135 min',['215 min','125 min','150 min']],['Wie viel Gramm sind 2,5 kg?','2500 g',['250 g','25 g','2050 g']]]),
 T('gs-geometrie','Formen und Flächen','Ebene Figuren, Körper, Umfang und Fläche.',
  ['Quadrat: 4 gleich lange Seiten, 4 rechte Winkel. Rechteck: gegenüberliegende Seiten gleich lang.','Umfang Rechteck = 2 · (Länge + Breite).','Fläche Rechteck = Länge · Breite, angegeben in cm² oder m².','Körper: Würfel (6 Quadrate), Quader, Kugel, Zylinder, Kegel, Pyramide.'],
  [['Wie groß ist der Umfang eines Rechtecks mit 6 cm und 4 cm?','20 cm',['24 cm','10 cm','24 cm²']],['Wie groß ist die Fläche eines Rechtecks mit 6 cm und 4 cm?','24 cm²',['20 cm²','10 cm²','24 cm']],['Wie viele Flächen hat ein Würfel?','6',['4','8','12']]]),
 T('gs-sachaufgaben','Sachaufgaben lösen','Textaufgaben in Schritten lösen.',
  ['1. Lesen und verstehen: Was ist gegeben, was ist gesucht?','2. Rechnung aufschreiben, 3. rechnen, 4. Antwortsatz schreiben.','Signalwörter: zusammen (plus), weniger (minus), je/jeder (mal), verteilen (geteilt).','Immer prüfen: Ist das Ergebnis sinnvoll?'],
  [['Lea hat 24 Murmeln und verteilt sie gerecht an 4 Kinder. Wie viele bekommt jedes?','6',['4','8','20']],['Ein Heft kostet 1,20 €. Was kosten 5 Hefte?','6,00 €',['5,20 €','6,20 €','12,00 €']]])
]);
S('gs-deutsch','grund','Deutsch',[
 T('gs-wortarten','Wortarten','Nomen, Verben, Adjektive und Artikel unterscheiden.',
  ['Nomen (Namenwörter) schreibt man groß: der Hund, die Freude.','Verben (Tunwörter) sagen, was jemand tut: laufen, lesen.','Adjektive (Wiewörter) beschreiben, wie etwas ist: groß, schnell. Steigerung: schnell, schneller, am schnellsten.','Artikel: der, die, das (bestimmt) und ein, eine (unbestimmt).'],
  [['Welches Wort ist ein Nomen?','Freundschaft',['freundlich','befreunden','schnell']],['Welches Wort ist ein Adjektiv?','leise',['Leise','flüstern','Ruhe']],['Wie lautet die Steigerung von „gut“?','gut, besser, am besten',['gut, guter, am gutesten','gut, besser, am bestesten','gut, mehr gut, am meisten gut']]]),
 T('gs-rechtschreibung','Rechtschreibung','Wichtige Regeln für sicheres Schreiben.',
  ['Verlängern hilft: Hund (Hunde), also d am Ende.','Ableiten hilft: Bäume kommt von Baum, darum äu.','Nach kurzem Vokal oft doppelter Mitlaut: Sonne, Ball, Kamm.','ie ist der häufigste lange i-Laut: Biene, spielen.'],
  [['Wie schreibt man richtig?','Wald',['Walt','Wahlt','Wallt']],['Warum schreibt man „Räder“ mit ä?','Es kommt von Rad.',['Weil es lang klingt.','Weil es ein Verb ist.','Das ist eine Ausnahme.']]]),
 T('gs-satzarten','Satzarten und Satzglieder','Aussage-, Frage- und Ausrufesatz; Subjekt und Prädikat.',
  ['Aussagesatz endet mit Punkt, Fragesatz mit Fragezeichen, Ausrufesatz mit Ausrufezeichen.','Das Subjekt antwortet auf „Wer oder was?“.','Das Prädikat ist das Verb im Satz: Was tut jemand?','Umstellprobe: Satzglieder lassen sich verschieben.'],
  [['Was ist das Subjekt in „Der Hund bellt laut.“?','Der Hund',['bellt','laut','Hund bellt']],['Welches Zeichen steht am Ende einer Frage?','?',['.','!',':']]])
]);
S('gs-sach','grund','Sachunterricht',[
 T('gs-pflanzen','Pflanzen und Tiere','Aufbau einer Pflanze und Tiergruppen.',
  ['Teile einer Pflanze: Wurzel, Stängel, Blatt, Blüte, Frucht mit Samen.','Pflanzen brauchen Licht, Wasser, Luft und Nährstoffe.','Säugetiere säugen ihre Jungen, Vögel legen Eier und haben Federn.','Insekten haben 6 Beine und 3 Körperteile.'],
  [['Wie viele Beine hat ein Insekt?','6',['8','4','10']],['Was nimmt die Pflanze mit der Wurzel auf?','Wasser und Nährstoffe',['Licht','Sauerstoff aus der Luft','Zucker']]]),
 T('gs-wetter','Wetter und Wasser','Wasserkreislauf, Temperatur und Wetter.',
  ['Wasser verdunstet, steigt auf, kühlt ab, bildet Wolken und fällt als Niederschlag.','Wasser gefriert bei 0 °C und siedet bei 100 °C (auf Meereshöhe).','Thermometer messen die Temperatur in Grad Celsius.','Aggregatzustände: fest (Eis), flüssig (Wasser), gasförmig (Dampf).'],
  [['Bei wie viel Grad gefriert Wasser?','0 °C',['100 °C','−10 °C','4 °C']],['Wie heißt der gasförmige Zustand von Wasser?','Wasserdampf',['Eis','Nebel aus Staub','Regen']]]),
 T('gs-verkehr','Verkehr und Sicherheit','Sicher zu Fuß und mit dem Fahrrad.',
  ['Zum verkehrssicheren Fahrrad gehören Bremsen, Klingel, Licht und Reflektoren.','Rot heißt stehen, Grün heißt gehen, vorher trotzdem schauen.','Beim Abbiegen Handzeichen geben und Schulterblick.','Einen Helm tragen schützt den Kopf.'],
  [['Was macht man vor dem Linksabbiegen mit dem Rad?','Schulterblick und Handzeichen',['Klingeln und schnell fahren','Absteigen','Nichts']]])
]);

/* ---------------- MITTELSTUFE ---------------- */
S('s1-mathe','sek1','Mathematik',[
 T('s1-brueche','Brüche und Dezimalzahlen','Rechnen mit Brüchen, Kürzen, Erweitern.',
  ['Erweitern und Kürzen: Zähler und Nenner mit derselben Zahl malnehmen oder teilen.','Addieren: erst gleichnamig machen (gemeinsamer Nenner), dann Zähler addieren.','Multiplizieren: Zähler mal Zähler, Nenner mal Nenner.','Dividieren: mit dem Kehrwert malnehmen. 3/4 : 1/2 = 3/4 · 2/1 = 3/2.'],
  [['Was ist 1/3 + 1/4?','7/12',['2/7','1/7','5/12']],['Was ist 2/3 · 3/5?','2/5',['6/8','5/8','3/5']],['Wie lautet 0,75 als Bruch?','3/4',['7/5','75/10','3/5']]],'bruch'),
 T('s1-prozent','Prozent- und Zinsrechnung','Grundwert, Prozentwert, Prozentsatz und Zinsen.',
  ['Prozentwert W = G · p / 100.','Grundwert G = W · 100 / p; Prozentsatz p = W / G · 100.','Zinsen für Tage: Z = K · p · t / (100 · 360) (kaufmännisch).','Erhöhung um 19 %: neuer Wert = G · 1,19.'],
  [['Wie viel sind 15 % von 240 €?','36 €',['24 €','15 €','40 €']],['Ein Preis steigt von 80 € auf 100 €. Um wie viel Prozent?','25 %',['20 %','80 %','125 %']]],'prozent'),
 T('s1-gleichungen','Lineare Gleichungen','Gleichungen umformen und lösen.',
  ['Auf beiden Seiten dasselbe tun: addieren, subtrahieren, multiplizieren, dividieren (nicht durch 0).','Ziel: x allein auf eine Seite bringen.','Probe: Lösung in die Ausgangsgleichung einsetzen.','Klammern zuerst auflösen: 3(x + 2) = 3x + 6.'],
  [['Löse 3x + 5 = 20.','x = 5',['x = 25/3','x = 15','x = 4']],['Löse 2(x − 1) = 10.','x = 6',['x = 5','x = 4,5','x = 11']]],'lingl'),
 T('s1-funktionen','Lineare Funktionen','Steigung, y-Achsenabschnitt und Geraden.',
  ['Form: f(x) = m·x + b. m ist die Steigung, b der Schnittpunkt mit der y-Achse.','Steigung aus zwei Punkten: m = (y₂ − y₁) / (x₂ − x₁).','Nullstelle: f(x) = 0 setzen, also x = −b/m.','Parallele Geraden haben dieselbe Steigung.'],
  [['Welche Steigung hat f(x) = −2x + 3?','−2',['3','2','−3']],['Wo schneidet f(x) = 2x − 4 die x-Achse?','bei x = 2',['bei x = −4','bei x = 4','bei x = −2']]]),
 T('s1-quadratisch','Quadratische Gleichungen','Parabeln und die pq-Formel.',
  ['Normalform: x² + px + q = 0.','pq-Formel: x = −p/2 ± √((p/2)² − q).','Diskriminante D = (p/2)² − q: D > 0 zwei, D = 0 eine, D < 0 keine reelle Lösung.','Scheitelpunktform: f(x) = a(x − d)² + e, Scheitel S(d|e).'],
  [['Löse x² − 5x + 6 = 0.','x = 2 und x = 3',['x = −2 und x = −3','x = 1 und x = 6','keine Lösung']],['Wie viele Lösungen hat x² + 4 = 0?','keine reelle',['eine','zwei','unendlich viele']]],'pq'),
 T('s1-pythagoras','Satz des Pythagoras','Seiten im rechtwinkligen Dreieck berechnen.',
  ['a² + b² = c², c ist die Hypotenuse gegenüber dem rechten Winkel.','Kathete berechnen: a = √(c² − b²).','Gilt nur im rechtwinkligen Dreieck.','Raumdiagonale im Quader: d = √(a² + b² + c²).'],
  [['Katheten 6 cm und 8 cm. Wie lang ist die Hypotenuse?','10 cm',['14 cm','12 cm','9 cm']],['Welche Seite ist die Hypotenuse?','die längste, gegenüber dem rechten Winkel',['die kürzeste','jede Seite am rechten Winkel','die Grundseite']]],'pyth'),
 T('s1-trigo','Trigonometrie','Sinus, Kosinus und Tangens im rechtwinkligen Dreieck.',
  ['sin α = Gegenkathete / Hypotenuse.','cos α = Ankathete / Hypotenuse.','tan α = Gegenkathete / Ankathete.','Winkel aus Verhältnis: α = sin⁻¹(…) mit dem Taschenrechner im Grad-Modus.'],
  [['Wie lautet cos α?','Ankathete / Hypotenuse',['Gegenkathete / Hypotenuse','Gegenkathete / Ankathete','Hypotenuse / Ankathete']],['Wie groß ist sin 30°?','0,5',['0,866','1','0,707']]],'trigo'),
 T('s1-koerper','Flächen und Körper','Kreis, Prisma, Zylinder, Kegel, Kugel.',
  ['Kreis: A = π·r², U = 2·π·r.','Zylinder: V = π·r²·h, Mantel M = 2·π·r·h.','Kegel und Pyramide: V = 1/3 · G · h.','Kugel: V = 4/3 · π · r³, O = 4·π·r².'],
  [['Volumen eines Zylinders mit r = 2 cm und h = 10 cm?','≈ 125,7 cm³',['≈ 62,8 cm³','40 cm³','≈ 251,3 cm³']],['Wie viel Volumen hat ein Kegel im Vergleich zum Zylinder mit gleicher Grundfläche und Höhe?','ein Drittel',['die Hälfte','gleich viel','zwei Drittel']]]),
 T('s1-stochastik','Wahrscheinlichkeit','Zufallsexperimente und Baumdiagramme.',
  ['Laplace: P(E) = günstige Ergebnisse / mögliche Ergebnisse.','Pfadregel: entlang eines Pfades multiplizieren.','Summenregel: Wahrscheinlichkeiten passender Pfade addieren.','Gegenereignis: P(nicht E) = 1 − P(E).'],
  [['Wie groß ist die Wahrscheinlichkeit, mit einem Würfel eine gerade Zahl zu würfeln?','1/2',['1/3','1/6','2/3']],['Zweimal Münze werfen: P(zweimal Kopf)?','1/4',['1/2','1/3','1/8']]])
]);
S('s1-deutsch','sek1','Deutsch',[
 T('s1-eroerterung','Argumentieren und Erörtern','These, Argument, Beispiel und der Aufbau einer Erörterung.',
  ['Ein Argument besteht aus These, Begründung und Beispiel.','Lineare Erörterung: eine Frage, Argumente steigernd geordnet.','Dialektische Erörterung: Pro und Kontra abwägen, eigenes Fazit.','Einleitung führt zum Thema hin, Schluss zieht eine begründete Bilanz.'],
  [['Woraus besteht ein vollständiges Argument?','These, Begründung, Beispiel',['Einleitung, Hauptteil, Schluss','Frage und Antwort','Zitat und Quelle']],['Was kennzeichnet die dialektische Erörterung?','Pro- und Kontra-Argumente werden abgewogen.',['Nur eine Seite wird dargestellt.','Sie hat keinen Schluss.','Sie ist eine Inhaltsangabe.']]]),
 T('s1-inhaltsangabe','Inhaltsangabe','Texte sachlich und knapp zusammenfassen.',
  ['Einleitungssatz: Textart, Titel, Autor, Erscheinungsjahr, Thema.','Zeitform: Präsens (bei Vorzeitigkeit Perfekt).','Keine wörtliche Rede, keine eigene Meinung, keine Spannung.','Eigene Worte, chronologisch und auf das Wesentliche beschränkt.'],
  [['In welcher Zeitform schreibt man eine Inhaltsangabe?','Präsens',['Präteritum','Futur','Plusquamperfekt']]]),
 T('s1-grammatik','Satzbau und Kommasetzung','Haupt- und Nebensätze, Kommaregeln.',
  ['Nebensätze werden durch Komma vom Hauptsatz getrennt: Ich komme, wenn ich Zeit habe.','Vor „dass“ steht ein Komma, wenn es einen Nebensatz einleitet.','Aufzählungen werden durch Kommas getrennt, nicht vor „und“/„oder“.','Relativsätze (der, die, das, welcher) werden eingeschlossen.'],
  [['Wo fehlt ein Komma: „Ich weiß dass du kommst.“','vor „dass“',['nach „Ich“','nach „du“','nirgends']]]),
 T('s1-lyrik','Gedichte analysieren','Strophen, Reim, Metrum und Stilmittel.',
  ['Reimschemata: Paarreim (aabb), Kreuzreim (abab), umarmender Reim (abba).','Metrum: Jambus (xX), Trochäus (Xx), Daktylus (Xxx), Anapäst (xxX).','Stilmittel: Metapher, Vergleich (wie), Personifikation, Alliteration, Anapher.','Lyrisches Ich ist der Sprecher im Gedicht, nicht der Autor.'],
  [['Welches Reimschema ist ein Kreuzreim?','abab',['aabb','abba','aaaa']],['„Die Sonne lacht“ ist eine …','Personifikation',['Alliteration','Anapher','Vergleich']]])
]);
S('s1-englisch','sek1','Englisch',[
 T('s1-tenses','Tenses (Zeitformen)','Simple und progressive Formen sicher bilden.',
  ['Simple present: Gewohnheiten, Fakten. he/she/it: -s (She plays).','Present progressive: gerade jetzt (I am reading).','Simple past: abgeschlossen in der Vergangenheit, Signalwort yesterday, ago.','Present perfect: Ergebnis zählt jetzt, Signalwörter already, ever, never, since, for.'],
  [['„She ___ to school every day.“','goes',['go','is going','went']],['„I have lived here ___ 2015.“','since',['for','ago','from']],['Simple past von „buy“?','bought',['buyed','brought','buys']]]),
 T('s1-ifclauses','If-clauses','Bedingungssätze Typ I, II und III.',
  ['Typ I: If + simple present, will + Infinitiv (real möglich).','Typ II: If + simple past, would + Infinitiv (unwahrscheinlich).','Typ III: If + past perfect, would have + past participle (Vergangenheit, nicht mehr änderbar).','Im if-Satz steht nie will oder would.'],
  [['„If I ___ rich, I would travel.“','were',['am','will be','had been']],['Welcher Typ: „If it rains, we will stay home.“','Typ I',['Typ II','Typ III','kein if-clause']]]),
 T('s1-passive','Passive voice','Das Passiv in verschiedenen Zeiten.',
  ['Bildung: Form von be + past participle.','The car is repaired. / The car was repaired.','Der Handelnde folgt mit by: The book was written by …','Present perfect passive: has/have been + past participle.'],
  [['Passiv von „They built the bridge in 1990.“','The bridge was built in 1990.',['The bridge is built in 1990.','The bridge has build in 1990.','The bridge was build in 1990.']]])
]);
S('s1-physik','sek1','Physik',[
 T('s1-bewegung','Bewegung und Geschwindigkeit','Weg, Zeit, Geschwindigkeit.',
  ['v = s / t. Einheiten: m/s oder km/h. 1 m/s = 3,6 km/h.','Gleichförmige Bewegung: konstante Geschwindigkeit.','Beschleunigung a = Δv / Δt in m/s².','Im s-t-Diagramm ist die Steigung die Geschwindigkeit.'],
  [['Wie viel km/h sind 10 m/s?','36 km/h',['3,6 km/h','100 km/h','27,8 km/h']],['Ein Auto fährt 150 km in 2 h. Wie schnell im Durchschnitt?','75 km/h',['300 km/h','150 km/h','70 km/h']]],'kinematik'),
 T('s1-kraft','Kraft, Masse und Gewicht','Newton, Gewichtskraft und Hooke.',
  ['Kraft F in Newton (N). Gewichtskraft F_G = m · g, g ≈ 9,81 N/kg.','Masse (kg) ist überall gleich, Gewichtskraft hängt vom Ort ab.','Hookesches Gesetz bei Federn: F = D · s.','Wechselwirkung: Kraft und Gegenkraft sind gleich groß und entgegengesetzt.'],
  [['Welche Gewichtskraft hat eine Masse von 5 kg auf der Erde?','≈ 49 N',['5 N','≈ 0,5 N','≈ 490 N']]]),
 T('s1-strom','Elektrischer Stromkreis','Spannung, Stromstärke, Widerstand.',
  ['Ohmsches Gesetz: U = R · I.','Reihenschaltung: I überall gleich, R_ges = R₁ + R₂.','Parallelschaltung: U überall gleich, 1/R_ges = 1/R₁ + 1/R₂.','Leistung P = U · I in Watt.'],
  [['Welche Stromstärke fließt bei 12 V durch 4 Ω?','3 A',['48 A','0,33 A','16 A']],['Zwei 10-Ω-Widerstände parallel ergeben …','5 Ω',['20 Ω','10 Ω','0,2 Ω']]],'ohm'),
 T('s1-energie','Energie und Leistung','Energieformen, Energieerhaltung, Wirkungsgrad.',
  ['Lageenergie E = m · g · h, Bewegungsenergie E = ½ · m · v².','Energie geht nicht verloren, sie wird umgewandelt.','Leistung P = E / t (W = J/s).','Wirkungsgrad η = Nutzen / Aufwand, immer kleiner als 1.'],
  [['Ein Motor nimmt 1000 J auf und gibt 800 J nutzbar ab. Wirkungsgrad?','80 %',['20 %','125 %','8 %']]])
]);
S('s1-chemie','sek1','Chemie',[
 T('s1-atom','Atombau und Periodensystem','Protonen, Neutronen, Elektronen und das PSE.',
  ['Kern: Protonen (positiv) und Neutronen (neutral); Hülle: Elektronen (negativ).','Ordnungszahl = Anzahl der Protonen.','Hauptgruppe = Zahl der Außenelektronen, Periode = Zahl der Schalen.','Edelgase haben volle Außenschale und reagieren kaum.'],
  [['Was gibt die Ordnungszahl an?','Anzahl der Protonen',['Anzahl der Neutronen','Masse des Atoms','Anzahl der Schalen']]]),
 T('s1-reaktionen','Chemische Reaktionen','Reaktionsgleichungen und Massenerhaltung.',
  ['Bei einer Reaktion entstehen neue Stoffe mit neuen Eigenschaften.','Masse bleibt erhalten: Atome werden nur umgruppiert.','Gleichungen ausgleichen: 2 H₂ + O₂ → 2 H₂O.','Exotherm gibt Energie ab, endotherm nimmt Energie auf.'],
  [['Wie lautet die ausgeglichene Gleichung der Knallgasreaktion?','2 H₂ + O₂ → 2 H₂O',['H₂ + O₂ → H₂O','H + O → HO','2 H + O₂ → H₂O']]]),
 T('s1-saeuren','Säuren und Basen','pH-Wert und Neutralisation.',
  ['pH < 7 sauer, pH = 7 neutral, pH > 7 basisch (alkalisch).','Säuren geben H⁺-Ionen ab, Laugen enthalten OH⁻-Ionen.','Neutralisation: Säure + Lauge → Salz + Wasser.','Universalindikator zeigt den pH-Wert durch Farbe.'],
  [['Welchen pH-Wert hat eine neutrale Lösung?','7',['0','14','1']]])
]);
S('s1-bio','sek1','Biologie',[
 T('s1-zelle','Die Zelle','Aufbau von Tier- und Pflanzenzellen.',
  ['Alle Zellen: Zellmembran, Zellplasma, Zellkern (bei Eukaryoten), Mitochondrien.','Nur Pflanzenzellen: Zellwand, Chloroplasten, große Vakuole.','Mitochondrien liefern Energie durch Zellatmung.','Im Zellkern liegt die Erbinformation (DNA).'],
  [['Welche Bestandteile hat nur die Pflanzenzelle?','Zellwand, Chloroplasten, Vakuole',['Zellkern und Membran','Mitochondrien','Ribosomen']]]),
 T('s1-fotosynthese','Fotosynthese und Zellatmung','Wie Pflanzen Energie speichern.',
  ['Fotosynthese: 6 CO₂ + 6 H₂O + Licht → C₆H₁₂O₆ + 6 O₂.','Ort: Chloroplasten mit Chlorophyll.','Zellatmung ist die Umkehrung und setzt Energie frei.','Pflanzen sind Produzenten in der Nahrungskette.'],
  [['Welches Gas entsteht bei der Fotosynthese?','Sauerstoff',['Kohlendioxid','Stickstoff','Wasserstoff']]]),
 T('s1-genetik','Vererbung','Mendel, Gene und Allele.',
  ['Ein Gen liegt in verschiedenen Varianten vor: Allele.','Dominant setzt sich durch, rezessiv nur wenn doppelt vorhanden.','1. Mendelsche Regel: Uniformitätsregel bei reinerbigen Eltern.','Genotyp = Erbanlagen, Phänotyp = Erscheinungsbild.'],
  [['Kreuzung Aa × Aa: Welcher Anteil zeigt das rezessive Merkmal?','1/4',['1/2','3/4','0']]])
]);

/* ---------------- OBERSTUFE / ABITUR ---------------- */
S('abi-mathe','abi','Mathematik',[
 T('abi-ableitung','Ableitungen','Ableitungsregeln und ihre Bedeutung.',
  ['Potenzregel: (xⁿ)′ = n·xⁿ⁻¹. Faktor- und Summenregel gelten.','Produktregel: (u·v)′ = u′v + uv′. Kettenregel: (u(v(x)))′ = u′(v(x))·v′(x).','(eˣ)′ = eˣ, (ln x)′ = 1/x, (sin x)′ = cos x, (cos x)′ = −sin x.','f′(x₀) ist die Steigung der Tangente an der Stelle x₀.'],
  [['Ableitung von f(x) = 3x⁴ − 2x?','12x³ − 2',['12x³ − 2x','3x³ − 2','12x⁴ − 2']],['Ableitung von f(x) = e^(2x)?','2e^(2x)',['e^(2x)','2xe^(2x)','e^(2x)/2']]],'ableitung'),
 T('abi-kurven','Kurvendiskussion','Extrem-, Wende- und Nullstellen untersuchen.',
  ['Notwendig für Extremum: f′(x) = 0. Hinreichend: f″(x) < 0 Hochpunkt, f″(x) > 0 Tiefpunkt.','Wendepunkt: f″(x) = 0 und f‴(x) ≠ 0.','Symmetrie: nur gerade Exponenten → achsensymmetrisch zur y-Achse; nur ungerade → punktsymmetrisch zum Ursprung.','Verhalten im Unendlichen bestimmt der Term mit dem höchsten Exponenten.'],
  [['Hat f(x) = x² − 4x bei x = 2 einen Hoch- oder Tiefpunkt?','Tiefpunkt',['Hochpunkt','Wendepunkt','Sattelpunkt']],['f(x) = x⁴ − x² ist symmetrisch …','zur y-Achse',['zum Ursprung','gar nicht','zur x-Achse']]]),
 T('abi-integral','Integralrechnung','Stammfunktionen und Flächen.',
  ['Stammfunktion von xⁿ: xⁿ⁺¹/(n+1) (n ≠ −1).','Hauptsatz: ∫ₐᵇ f(x) dx = F(b) − F(a).','Fläche unter der x-Achse zählt negativ: Nullstellen beachten und Beträge addieren.','Fläche zwischen zwei Graphen: ∫ (f − g) dx zwischen den Schnittstellen.'],
  [['Berechne ∫₀² 3x² dx.','8',['12','6','4']],['Stammfunktion von f(x) = 1/x (x > 0)?','ln x',['−1/x²','x⁰','eˣ']]],'integral'),
 T('abi-exp','Exponentialfunktionen','Wachstum, Zerfall und die e-Funktion.',
  ['f(t) = a · bᵗ; b > 1 Wachstum, 0 < b < 1 Zerfall.','Mit e: f(t) = a · e^(k·t), k = ln b.','Verdopplungszeit T₂ = ln 2 / k, Halbwertszeit T½ = ln 2 / |k|.','eˣ ist überall positiv und gleich ihrer Ableitung.'],
  [['Ein Bestand wächst jährlich um 5 %. Wachstumsfaktor?','1,05',['0,05','5','0,95']]]),
 T('abi-vektoren','Vektoren und Analytische Geometrie','Geraden, Ebenen, Skalarprodukt.',
  ['Gerade: g: x⃗ = p⃗ + r·u⃗. Ebene: E: x⃗ = p⃗ + r·u⃗ + s·v⃗ oder n⃗·(x⃗ − p⃗) = 0.','Skalarprodukt a⃗·b⃗ = a₁b₁ + a₂b₂ + a₃b₃; = 0 bedeutet orthogonal.','Betrag |a⃗| = √(a₁² + a₂² + a₃²).','Winkel: cos φ = a⃗·b⃗ / (|a⃗|·|b⃗|).'],
  [['Sind (1|2|3) und (3|0|−1) orthogonal?','ja, Skalarprodukt = 0',['nein','nur in 2D','kann man nicht sagen']]],'vektor'),
 T('abi-stochastik','Binomialverteilung','Bernoulli-Ketten, Erwartungswert, Hypothesentests.',
  ['P(X = k) = (n über k) · pᵏ · (1 − p)ⁿ⁻ᵏ.','Erwartungswert μ = n·p, Standardabweichung σ = √(n·p·(1 − p)).','Voraussetzung: nur zwei Ausgänge, p bleibt gleich, Versuche unabhängig.','Hypothesentest: Fehler 1. Art = H₀ wird verworfen, obwohl sie stimmt.'],
  [['Erwartungswert bei n = 50 und p = 0,2?','10',['5','20','2,5']]],'binom'),
 T('abi-matrizen','Matrizen und Gleichungssysteme','LGS lösen mit dem Gauß-Verfahren.',
  ['Gauß: Stufenform erzeugen, dann von unten einsetzen.','Ein LGS hat keine, genau eine oder unendlich viele Lösungen.','Matrizenmultiplikation: Zeile mal Spalte.','Übergangsmatrizen beschreiben Prozesse in Schritten.'],
  [['Welche Lösungsmengen kann ein LGS haben?','keine, eine oder unendlich viele',['immer genau eine','genau zwei','nur ganzzahlige']]])
]);
S('abi-physik','abi','Physik',[
 T('abi-mechanik','Mechanik','Newtonsche Gesetze, Impuls, Kreisbewegung.',
  ['F = m · a (2. Newtonsches Gesetz).','Impuls p = m · v; im abgeschlossenen System bleibt er erhalten.','Kreisbewegung: Zentripetalkraft F = m · v² / r.','Waagerechter Wurf: x = v₀·t, y = ½·g·t².'],
  [['Welche Kraft beschleunigt 2 kg mit 3 m/s²?','6 N',['1,5 N','5 N','0,67 N']]]),
 T('abi-felder','Elektrische und magnetische Felder','Kondensator, Lorentzkraft, Induktion.',
  ['Kondensator: Q = C · U; Feldstärke im Plattenkondensator E = U / d.','Lorentzkraft F = q · v · B (v senkrecht zu B).','Induktion: U_ind = −n · dΦ/dt (Lenzsche Regel: wirkt der Ursache entgegen).','Coulombkraft F = 1/(4πε₀) · Q₁Q₂ / r².'],
  [['Was besagt die Lenzsche Regel?','Der Induktionsstrom wirkt seiner Ursache entgegen.',['Strom fließt immer im Uhrzeigersinn.','Ladung bleibt erhalten.','Spannung ist proportional zum Strom.']]]),
 T('abi-quanten','Quantenphysik und Atome','Photoeffekt, Welle-Teilchen, Energieniveaus.',
  ['Photonenenergie E = h · f.','Photoeffekt: E_kin = h·f − W_A; Elektronen lösen sich erst ab der Grenzfrequenz.','De-Broglie-Wellenlänge λ = h / p.','Atome senden Licht beim Übergang zwischen Energieniveaus aus: ΔE = h·f.'],
  [['Wovon hängt beim Photoeffekt die Energie der Elektronen ab?','von der Frequenz des Lichts',['von der Helligkeit','von der Bestrahlungsdauer','von der Temperatur']]])
]);
S('abi-chemie','abi','Chemie',[
 T('abi-gleichgewicht','Chemisches Gleichgewicht','Massenwirkungsgesetz und Le Chatelier.',
  ['Im Gleichgewicht laufen Hin- und Rückreaktion gleich schnell.','MWG: K = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ).','Le Chatelier: Das System weicht einem Zwang aus.','Katalysatoren beschleunigen beide Richtungen, verschieben das Gleichgewicht nicht.'],
  [['Was bewirkt ein Katalysator beim Gleichgewicht?','Es stellt sich schneller ein, die Lage bleibt gleich.',['Mehr Produkt entsteht.','Die Reaktion stoppt.','K wird größer.']]]),
 T('abi-organik','Organische Chemie','Stoffklassen und Reaktionen.',
  ['Alkane (Einfachbindungen), Alkene (Doppelbindung), Alkine (Dreifachbindung).','Funktionelle Gruppen: Hydroxy (Alkohole), Carbonyl (Aldehyde, Ketone), Carboxy (Carbonsäuren).','Ester entstehen aus Alkohol und Carbonsäure (Veresterung).','Reaktionstypen: Substitution, Addition, Eliminierung.'],
  [['Welche funktionelle Gruppe haben Alkohole?','Hydroxygruppe (−OH)',['Carboxygruppe','Aminogruppe','Carbonylgruppe']]])
]);
S('abi-deutsch','abi','Deutsch',[
 T('abi-epochen','Literaturepochen','Von Aufklärung bis Gegenwart.',
  ['Aufklärung (ca. 1720–1800): Vernunft, Toleranz, Lessing „Nathan der Weise“.','Sturm und Drang / Klassik: Gefühl und Genie, dann Harmonie und Humanität (Goethe, Schiller).','Romantik: Sehnsucht, Natur, Fantasie. Realismus und Naturalismus: genaue Wirklichkeitsdarstellung.','Expressionismus (ca. 1910–1925): Großstadt, Ich-Zerfall, Krieg.'],
  [['Welche Epoche stellt die Vernunft in den Mittelpunkt?','Aufklärung',['Romantik','Expressionismus','Sturm und Drang']]]),
 T('abi-analyse','Textanalyse und Interpretation','Sachtexte und literarische Texte untersuchen.',
  ['Einleitung mit Textsorte, Autor, Titel, Jahr und Kernaussage.','Hauptteil: Inhalt, Aufbau, sprachliche Mittel und ihre Wirkung belegen (Zitat mit Zeilenangabe).','Bei Sachtexten: Argumentationsstruktur und Intention herausarbeiten.','Schluss: Deutung zusammenfassen und bewerten.'],
  [['Was gehört zu jedem Beleg?','Zitat mit Zeilenangabe',['eigene Meinung','Biografie des Autors','Inhaltsangabe']]])
]);
S('abi-englisch','abi','Englisch',[
 T('abi-essay','Writing a comment / essay','Struktur und Sprache für Klausuren.',
  ['Introduction: hook, topic, thesis.','Body: one argument per paragraph with topic sentence, evidence, example.','Conclusion: sum up, give your opinion, no new arguments.','Linking words: however, moreover, therefore, on the one hand … on the other hand.'],
  [['Where do you state your thesis?','in the introduction',['in the conclusion only','nowhere','in every paragraph']]]),
 T('abi-mediation','Mediation','Inhalte sinngemäß in die andere Sprache übertragen.',
  ['Keine Wort-für-Wort-Übersetzung, sondern Sinn und Zweck übertragen.','Nur die für die Aufgabe relevanten Informationen auswählen.','Adressaten und Textsorte beachten (E-Mail, Artikel, Rede).','Kulturelle Begriffe erklären statt übersetzen.'],
  [['Was ist bei der Mediation entscheidend?','sinngemäße Übertragung der relevanten Inhalte',['wörtliche Übersetzung','eigene Meinung ergänzen','alles übertragen']]])
]);
S('abi-gesch','abi','Geschichte & Politik',[
 T('abi-weimar','Weimarer Republik','1918 bis 1933: Demokratie in der Krise.',
  ['Novemberrevolution 1918, Ausrufung der Republik am 9. November 1918.','Belastungen: Versailler Vertrag, Inflation 1923, Weltwirtschaftskrise ab 1929.','Artikel 48 (Notverordnungen) schwächte das Parlament.','30. Januar 1933: Hitler wird Reichskanzler.'],
  [['Welcher Artikel erlaubte Notverordnungen des Reichspräsidenten?','Artikel 48',['Artikel 1','Artikel 20','Artikel 231']]]),
 T('abi-gg','Grundgesetz und politisches System','Verfassungsorgane und Prinzipien.',
  ['Art. 20 GG: Demokratie, Rechtsstaat, Sozialstaat, Bundesstaat, Republik.','Gewaltenteilung: Legislative (Bundestag, Bundesrat), Exekutive (Bundesregierung), Judikative (Gerichte).','Der Bundeskanzler wird vom Bundestag gewählt.','Art. 79 Abs. 3 (Ewigkeitsklausel) schützt Art. 1 und 20.'],
  [['Wer wählt den Bundeskanzler?','der Bundestag',['das Volk direkt','der Bundesrat','der Bundespräsident allein']]])
]);
})();
