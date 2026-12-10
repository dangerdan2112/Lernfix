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

- **Als installierbare App (GitHub Pages):** Repo → Settings → Pages → Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)`. Danach ist Lernfix unter `https://dangerdan2112.github.io/Lernfix/` erreichbar. Auf dem Handy: Link öffnen, anmelden, dann im Browser-Menü „Zum Startbildschirm hinzufügen“ (iPhone: Teilen-Symbol in Safari). Die App funktioniert danach auch offline.
- **Zugänge für die Pages-Version:** In der App unter „Verwaltung“ einmal GitHub verbinden (Fine-grained Token, nur Repo Lernfix, Contents: Read and write; bleibt nur auf dem Gerät des Verwalters). Dann speichert „Link erstellen“ den Zugang als `zugaenge/<name>.json`, und die Person meldet sich überall nur mit Benutzername und Passwort an. Zusätzlich gibt es signierte Einladungslinks (ECDSA P-256, Schlüssel verschlüsselt mit dem Verwalter-Passwort in `js/zugang.js`). Sperren legt `zugaenge/gesperrt/<name>.json` an, Löschen entfernt den Zugang. Kurze Passwörter sind in einem öffentlichen Repo leicht zu erraten.
- **Mit KI:** Die Claude-Version unter https://claude.ai/artifact/1bLTVDGkBkxsEnkdmP5yP5 hat zusätzlich KI-Tutor, KI-Probeklausuren und Uploads (Empfänger brauchen ein claude.ai-Konto).
- **Lokal:** `index.html` im Browser öffnen.

Nach Änderungen an Dateien in `sw.js` die `VERSION` erhöhen, damit installierte Apps das Update laden.

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Seitengerüst und Anmeldung |
| `css/app.css` | Gestaltung |
| `js/data-schule.js` | Stoff Klasse 1 bis Abitur |
| `js/data-beruf.js` | Stoff FHR Wirtschaft, Techniker, Meister |
| `js/gen.js` | Aufgaben-Generatoren mit Lösungsweg |
| `js/app.js` | App-Logik: Planer, Probeklausuren, Verwaltung |
| `js/zugang.js` | Zugänge der Pages-Version (Hashes) |
| `manifest.webmanifest`, `sw.js`, `icons/` | Installierbare App und Offline-Modus |

Neues Thema hinzufügen: in `data-*.js` eine Zeile `T(id, Titel, Beschreibung, [Kernwissen], [[Frage, Antwort, [falsche Optionen]]], Generator)` ergänzen.
