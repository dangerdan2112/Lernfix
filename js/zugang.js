/* Lernfix – Zugänge für die GitHub-Pages-Version.
   Neue Zeilen erzeugt die Verwaltung in der App (Menü „Verwaltung“). Zum Sperren eine Zeile löschen.
   Gespeichert ist nur ein Hash (PBKDF2-SHA256), nie das Passwort selbst.
   Ist die Liste leer, ist die App ohne Anmeldung offen. */
window.LF_ACCESS = {accounts: [
  {"u":"daniel","name":"Daniel","salt":"00cc89288307f36cfc","hash":"8ad795d0d7c6699d8cd96a36a5f0ea758665bc883223c9477c384267ebd85d88","it":150000,"admin":true},
]};
