/* Lernfix – Zugänge für die GitHub-Pages-Version.
   Gäste kommen über signierte Einladungslinks aus der Verwaltung rein, ohne Eintrag hier.
   pub prüft die Signatur; den Signierschlüssel (sk) kann nur der Verwalter mit seinem Passwort entschlüsseln.
   Gespeichert ist nur ein Hash (PBKDF2-SHA256), nie ein Passwort. */
window.LF_ACCESS = {
 pub: {"kty":"EC","crv":"P-256","x":"QnkkGn4HnM2UfeOQ10rTPr8k_LbBiXkR_XXIHTIydNQ","y":"NEORA77q-IzdXqJ4tGfB0CgEQDqybc2ysJM-ItIJqFA"},
 accounts: [
  {"u":"daniel","name":"Daniel","salt":"00cc89288307f36cfc","hash":"8ad795d0d7c6699d8cd96a36a5f0ea758665bc883223c9477c384267ebd85d88","it":150000,"admin":true,"ks":"6e7a0eaecd3c68e737","iv":"8qXLNjGMROHMxCQx","sk":"c957OpyKjjIK8MJoLhgF4lzczpcMG0TVsBkVlmPuuDRMjtwCR5ptxgE8jY3gf+W08tRxoZK94xkhZ5+Qp2hYT1jGt/bOzxEugdumbYMXgysTVWHAIAtRTtsfniu3Roq0HPoTs/7+Ax6vH0LZyfrdNxBnJ5SWvaufIBux4QXb5li9Db17GObgq9zKGASyxJbY1WuW2sCuZXJ7xA=="},
]};
