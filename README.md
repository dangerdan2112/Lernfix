# Lernfix

Lern-App von Klasse 1 bis Abitur, für Fachhochschulreife Wirtschaft, Techniker und Meister.

- **Klausur-Planer:** Thema eintippen oder einsprechen, Datum wählen, fertig ist der Lernplan bis zum Prüfungstag mit Übungen und zwei Probeklausuren.
- **136 Themen in 39 Fächern** mit Kernwissen und Quiz, dazu Rechentrainer mit Lösungsweg (z. B. Statik, Festigkeitslehre, Dynamik, Beschaffung, Kostenrechnung, Personal).
- **KI-Tutor** (in der Claude-Version): erklärt Themen, schreibt neue Aufgaben, bewertet Probeklausuren.
- **Verwaltung:** Der Besitzer legt Zugänge mit Benutzername und Passwort an (gespeichert als PBKDF2-Hash).
- **Eigene Unterlagen:** können kurz für einen Plan dazugegeben werden, werden aber nur im Speicher gelesen und nie gespeichert.

Alle Lerninhalte sind eigenständig für Lernfix geschrieben und an den üblichen Themen der Lehr- und Rahmenpläne der Länder orientiert.

## Laufen lassen

Die App ist eine statische Web-App ohne Build-Schritt.

- **Mit allen Funktionen** läuft sie als Claude-Artefakt: https://claude.ai/artifact/1bLTVDGkBkxsEnkdmP5yP5 (KI, Spracheingabe, Zugänge und Speicherstand laufen dort über claude.ai).
- **Lokal:** `index.html` im Browser öffnen. Dann ohne KI und ohne Zugangsschutz; Lernplan, Übungen und Probeklausuren kommen aus dem eingebauten Stoff, der Fortschritt bleibt im Browser.

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Seitengerüst und Anmeldung |
| `css/app.css` | Gestaltung |
| `js/data-schule.js` | Stoff Klasse 1 bis Abitur |
| `js/data-beruf.js` | Stoff FHR Wirtschaft, Techniker, Meister |
| `js/gen.js` | Aufgaben-Generatoren mit Lösungsweg |
| `js/app.js` | App-Logik: Planer, Probeklausuren, Verwaltung |

Neues Thema hinzufügen: in `data-*.js` eine Zeile `T(id, Titel, Beschreibung, [Kernwissen], [[Frage, Antwort, [falsche Optionen]]], Generator)` ergänzen.
