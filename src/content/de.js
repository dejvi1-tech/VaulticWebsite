/**
 * Deutsche Website-Texte.
 *
 * Gleiche Struktur wie `en.js` — Schlüssel müssen zwischen beiden Dateien
 * identisch bleiben, sonst schlägt der Build fehl.
 *
 * Terminologie folgt der deutschen App-Store-Beschreibung
 * (`marketing/app-store/de-DE/description.txt`), damit Listing und Website
 * dieselben Begriffe verwenden: Tresor, verschlüsselt, Geräteübertragung,
 * privater Browser, Wiederherstellungsphrase.
 *
 * Dieselbe Regel wie im Englischen: keine Aussage, die die App nicht erfüllt.
 * Keine Notizfunktion, kein Schein-Tresor, keine automatische Cloud-Synchro-
 * nisation — diese drei gibt es in der App nicht.
 */

export const ui = {
  nav: {
    features: "Funktionen",
    security: "Sicherheit",
    pricing: "Preise",
    faq: "FAQ",
    support: "Hilfe",
    download: "Laden",
    menu: "Menü",
    primary: "Hauptnavigation",
    language: "Sprache",
  },
  footer: {
    product: "Produkt",
    help: "Hilfe",
    legal: "Rechtliches",
    blurb:
      "Ein privater Foto- und Dateitresor für iPhone und iPad. Auf deinem Gerät verschlüsselt — ohne Vaultic-Server, der ihn speichert.",
    rights: "Alle Rechte vorbehalten.",
    disclaimer:
      "Nicht mit Apple Inc. verbunden. Apple, das Apple-Logo, iPhone, Face ID und Touch ID sind Marken von Apple Inc. Die kostenlose Version zeigt ein Banner von Google Mobile Ads; dein Tresor wird nie für Werbung verwendet.",
    privacy: "Datenschutz",
    terms: "Nutzungsbedingungen",
    support: "Hilfe & FAQ",
    contact: "Kontakt",
    appStore: "App-Store-Eintrag",
    imprint: "Impressum",
  },
  trustHeading: "Warum Menschen Vaultic vertrauen",
  onThisPage: "Auf dieser Seite",
  skip: "Zum Inhalt springen",
  lastUpdated: "Zuletzt aktualisiert",
  free: "Gratis",
  pro: "Pro",
  included: "Enthalten",
  notIncluded: "Nicht enthalten",
};

export const meta = {
  home: {
    title: "Fotos verstecken – Fototresor für iPhone & iPad | Vaultic",
    description:
      "Fotos, Bilder, Videos und PDFs auf iPhone und iPad in einem verschlüsselten Fototresor verstecken. AES-256-GCM auf dem Gerät, Face ID oder PIN, kein Konto.",
  },
  privacy: {
    title: "Datenschutzerklärung — Vaultic",
    description:
      "Kein von Vaultic betriebener Tresor-Server, kein Konto, kein eigenes Analyse-SDK — und eine vollständige Liste aller Netzwerkwege der App.",
  },
  support: {
    title: "Hilfe & FAQ — Vaultic",
    description:
      "Antworten zu PIN, Wiederherstellungsschlüssel, verschlüsseltem iCloud-Backup, Geräteübertragung und Werbung in der kostenlosen Version.",
  },
  terms: {
    title: "Nutzungsbedingungen — Vaultic",
    description:
      "Die Bedingungen für die Vaultic-App und für diese Website: Apples Standardlizenz, Abonnements und die Grenzen dessen, was die App wiederherstellen kann.",
  },
  imprint: {
    title: "Impressum — Vaultic",
    description: "Anbieterkennzeichnung nach §5 DDG.",
  },
  notFound: {
    title: "Seite nicht gefunden — Vaultic",
    description: "Diese Seite gibt es nicht. Vaultic ist ein privater Foto- und Dateitresor für iPhone und iPad.",
  },
};

/* ── 404 ───────────────────────────────────────────────────────────────────── */

export const notFound = {
  code: "404",
  title: "Diese Seite gibt es nicht.",
  lead:
    "Der Link ist vielleicht veraltet oder die Adresse enthält einen Tippfehler. Alles Folgende funktioniert weiterhin.",
  links: [
    { label: "Startseite", route: "/" },
    { label: "Hilfe & FAQ", route: "/support" },
    { label: "Datenschutz", route: "/privacy" },
    { label: "Nutzungsbedingungen", route: "/terms" },
  ],
};

/* ── Hero ──────────────────────────────────────────────────────────────────── */

export const hero = {
  eyebrow: "Privater Fototresor für iPhone & iPad",
  title: "Deine Fotos,\nsicher auf deinem Gerät.",
  lead:
    "Vaultic verschlüsselt Fotos, Videos und PDFs mit AES-256-GCM, bevor irgendetwas gespeichert wird. Entsperrt wird mit Face ID oder PIN. Kein Konto — und kein Vaultic-Server, der deine Dateien hält.",
  primaryCta: "Im App Store laden",
  secondaryCta: "So funktioniert es",
  chips: ["AES-256-GCM", "Face ID oder PIN", "Kein Konto", "Kostenlos starten"],
  deviceAlt:
    "Sperrbildschirm von Vaultic auf einem iPhone mit dem Hinweis „Vault sealed · enter PIN“ über einem sechsstelligen Ziffernfeld",
  floaters: [
    { icon: "lock", label: "Tresor versiegelt", note: "Sperrt beim Verlassen" },
    { icon: "check", label: "SHA-256 geprüft", note: "Vor dem Löschen" },
  ],
};

/* ── Vertrauen ─────────────────────────────────────────────────────────────── */

export const pillars = [
  {
    icon: "shield",
    title: "Auf deinem Gerät verschlüsselt",
    body:
      "Fotos, Videos, PDFs, Dateinamen und Miniaturen werden mit AES-256-GCM versiegelt, bevor sie gespeichert werden.",
  },
  {
    icon: "key",
    title: "Deine PIN hält den Schlüssel",
    body:
      "Der Hauptschlüssel wird von deiner PIN umschlossen und liegt im iOS-Schlüsselbund — nur für dieses Gerät.",
  },
  {
    icon: "globe",
    title: "Kein Konto, kein Tresor-Server",
    body:
      "Keine Anmeldung. Wir betreiben kein Backend, das deinen Tresor speichert, und liefern kein eigenes Analyse-SDK aus.",
  },
];

/* ── Funktionen ────────────────────────────────────────────────────────────── */

export const features = {
  eyebrow: "Funktionen",
  title: "Ein Tresor, keine zweite Galerie.",
  lead: "Solange Vaultic gesperrt ist, bleiben deine Inhalte verschlüsselt.",
  items: [
    {
      icon: "lock",
      title: "AES-256-GCM-Verschlüsselung",
      body:
        "Apples CryptoKit übernimmt die Arbeit. Jede Datei erhält ihren eigenen Zufallswert, und eine falsche PIN scheitert schlicht an der Authentifizierung.",
    },
    {
      icon: "faceid",
      title: "Face ID, Touch ID oder PIN",
      body:
        "Die Auto-Sperre schließt den Tresor, sobald du die App verlässt. Nach zehn falschen PIN-Eingaben wird der Schlüssel endgültig gelöscht.",
    },
    {
      icon: "check",
      title: "Geprüfte Importe",
      body:
        "Jeder Import wird geschrieben, zurückgelesen und per SHA-256 geprüft, bevor Vaultic anbietet, das Original zu löschen. „In beiden behalten“ ist voreingestellt.",
    },
    {
      icon: "live",
      title: "Live Photos bleiben lebendig",
      body:
        "Standbild, Bewegung und Ton werden als ein verschlüsseltes Objekt gespeichert und kehren als echtes Live Photo in die Fotos-App zurück.",
    },
    {
      icon: "album",
      title: "Alben, Suche, Dokumente",
      body:
        "Alben, Favoriten, Suche nach Dateinamen und ein PDF-Reader im selben Tresor. Zwei Alben gratis, unbegrenzt mit Pro.",
    },
    {
      icon: "cloud",
      title: "Backup und Gerätewechsel",
      body:
        "Pro sichert ein passwortversiegeltes Archiv in deine eigene iCloud oder überträgt den Tresor über dein lokales Netzwerk auf ein neues Gerät.",
    },
  ],
};

/* ── So funktioniert es ────────────────────────────────────────────────────── */

export const how = {
  eyebrow: "So funktioniert es",
  title: "Drei Schritte. Kein Konto.",
  steps: [
    {
      title: "PIN festlegen",
      body:
        "Vier oder sechs Ziffern, auf Wunsch mit Face ID. Deine PIN leitet den Schlüssel ab und verlässt das Gerät nie — wir können sie weder sehen noch zurücksetzen.",
    },
    {
      title: "Dateien hinzufügen",
      body:
        "Aus Fotos oder Dateien importieren oder per Teilen-Menü senden. Jede Datei wird verschlüsselt, bevor sie gespeichert wird.",
    },
    {
      title: "Originale löschen",
      body:
        "Vaultic prüft zuerst die verschlüsselte Kopie per Hash und bietet erst dann an, die Originale aus deiner Mediathek zu entfernen.",
    },
  ],
};

/* ── Gratis und Pro ────────────────────────────────────────────────────────── */

export const pricing = {
  eyebrow: "Gratis und Pro",
  title: "Die kostenlose Version ist ein echter Tresor.",
  lead:
    "Unbegrenzt Fotos, Videos und Dokumente, vollständige Verschlüsselung und Face ID, ohne etwas zu bezahlen. Pro ergänzt Backup, Übertragung und die Einstellungen für Fortgeschrittene — und entfernt die Werbung.",
  rows: [
    { label: "Fotos, Videos und PDFs", free: "Unbegrenzt", pro: "Unbegrenzt" },
    { label: "AES-256-GCM, Face ID oder PIN", free: true, pro: true },
    {
      label: "Geprüfte Importe, Tresor-Zustand, Wiederherstellungsschlüssel",
      free: true,
      pro: true,
    },
    { label: "Privater Browser und verschlüsselter Export", free: true, pro: true },
    { label: "Alben", free: "2", pro: "Unbegrenzt + PIN je Album" },
    { label: "Maximale Dokumentgröße", free: "500 MB", pro: "2 GB" },
    { label: "Verschlüsseltes iCloud-Backup", free: false, pro: "Letzte 10 Versionen" },
    { label: "Übertragung auf ein anderes Gerät", free: false, pro: true },
    { label: "Eigene Auto-Sperre und Panik-Geste", free: false, pro: true },
    { label: "Werbung", free: "Ein Banner", pro: "Keine" },
  ],
  note:
    "Pro gibt es als Monats- oder Jahresabo oder als einmaligen Lifetime-Kauf. Die Preise stehen im App Store, die Abrechnung übernimmt Apple. Das Wiederherstellen eines Backups bleibt dauerhaft kostenlos, auch nach einer Kündigung.",
  cta: "Kostenlos im App Store laden",
};

/* ── Sicherheit und Netzwerk ───────────────────────────────────────────────── */

export const security = {
  eyebrow: "Sicherheit & Netzwerk",
  title: "Der Mechanismus, vollständig.",
  lead:
    "Die Kryptografie stammt von Apple — CryptoKit und CommonCrypto. Nichts davon verlangt, uns zu vertrauen.",
  items: [
    "**AES-256-GCM pro Datei**, jeweils mit eigenem zufälligem 96-Bit-Nonce, gespeichert als `nonce[12] || ciphertext || tag[16]`.",
    "**PBKDF2-HMAC-SHA256 mit 200.000 Iterationen** leitet den Schlüssel ab, der deinen Hauptschlüssel umschließt.",
    "**Der Hauptschlüssel wird nie im Klartext gespeichert** und existiert nur im Arbeitsspeicher, solange der Tresor offen ist.",
    "**Schlüsselbund, nur dieses Gerät** — keine Synchronisation mit dem iCloud-Schlüsselbund, keine Wiederherstellung auf einem anderen Gerät.",
    "**Zehn falsche PINs löschen den Schlüssel.** Der Zähler übersteht Neustarts.",
    "**Eine Datenschutz-Überlagerung** verdeckt die Oberfläche im App-Umschalter.",
  ],
  code: [
    { comment: "Format jedes verschlüsselten Blobs auf der Festplatte" },
    { line: "nonce[12] || ciphertext || tag[16]" },
    { blank: true },
    { comment: "Ableitung des Hauptschlüssels" },
    { line: "salt          ← SecRandomCopyBytes(16)" },
    { line: "wrapping_key  ← PBKDF2(PIN, salt, 200_000)" },
    { line: "wrapped       ← AES-GCM.seal(master_key, wrapping_key)" },
    { blank: true },
    { comment: "Ablage im Schlüsselbund" },
    { line: "kSecAttrAccessible:  WhenUnlockedThisDeviceOnly" },
    { line: "kSecAttrSynchronizable: false" },
  ],

  networkTitle: "Jeder Weg aus der App heraus",
  networkLead:
    "Vaultic ist keine reine Offline-App, und wir behaupten das auch nicht. Die App nutzt das Netzwerk an fünf Stellen — drei davon nur auf deine Anforderung, zwei von selbst.",
  networkColumns: ["Weg", "Wann", "Wohin"],
  network: [
    {
      path: "Privater Browser",
      when: "Beim Surfen",
      where: "Direkt zu den Seiten, die du aufrufst",
    },
    {
      path: "Käufe & Pro-Status",
      when: "Automatisch, beim Start",
      where: "Apple und RevenueCat",
    },
    { path: "Werbung", when: "Nur kostenlose Version", where: "Google Mobile Ads" },
    {
      path: "Verschlüsseltes iCloud-Backup",
      when: "Pro, wenn du es aktivierst",
      where: "Deine eigene iCloud Drive",
    },
    {
      path: "Geräteübertragung",
      when: "Pro, wenn du sie startest",
      where: "Ein gekoppeltes Gerät, nur lokales Netz",
    },
  ],
  networkAfter:
    "Dein Tresor wird auf dem Gerät verschlüsselt, bevor einer dieser Wege ihn berühren kann. Nichts aus deinem Tresor wird an eine Werbeanfrage angehängt oder an RevenueCat gesendet. Ein Skript im Build bricht diesen ab, sobald eine allgemeine Netzwerk-API oder ein bekanntes Analyse-SDK im Quellcode auftaucht.",
  browserAlt:
    "Der private Browser von Vaultic mit dem Hinweis, dass Browserdaten nicht gespeichert werden und Websites sowie Netzanbieter die Aktivität weiterhin sehen können",

  limitsTitle: "Was Vaultic nicht behauptet",
  limits: [
    "**Der private Browser ist keine Anonymität.** Er bewahrt keine Cookies, keinen Cache und keinen Verlauf auf — die besuchten Seiten, dein Anbieter und dein Netz sehen deinen Datenverkehr trotzdem.",
    "**Ein alternatives Symbol versteckt die App nicht.** Vaultic erscheint weiterhin unter eigenem Namen in den Einstellungen und in der Suche.",
    "**Wir können deinen Tresor nicht wiederherstellen.** Es gibt kein Konto und keine Kopie bei uns — schreibe deine Wiederherstellungsphrase auf.",
  ],
};

/* ── FAQ ───────────────────────────────────────────────────────────────────── */

export const faq = {
  eyebrow: "FAQ",
  title: "Fragen, die sich lohnen.",
  lead: "Mehr Antworten auf der [Hilfeseite](/de/support).",
  items: [
    {
      q: "Brauche ich ein Konto?",
      a: [
        "Nein. Keine Registrierung, keine E-Mail, kein Passwort. Du legst beim ersten Start eine PIN fest — das ist die gesamte Einrichtung.",
        "Die Folge ist wichtig: Weil es kein Konto gibt, können wir nichts zurücksetzen, wenn du deine PIN vergisst.",
      ],
    },
    {
      q: "Was, wenn ich meine PIN vergesse?",
      a: [
        "Wenn du die optionale 24-Wort-Wiederherstellungsphrase eingerichtet hast, tippe auf dem Sperrbildschirm auf **„PIN vergessen?“** und vergib direkt eine neue.",
        "Ohne diese Phrase gibt es keinen Weg zurück. Der Tresor ist so gebaut, dass nur der PIN-Inhaber entschlüsseln kann — das gilt auch für uns.",
      ],
    },
    {
      q: "Werden meine Fotos automatisch in die iCloud geladen?",
      a: [
        "Nein. Die Tresordateien liegen in „Application Support“, das iCloud nicht automatisch sichert, und die Datenbank der App ist von CloudKit ausgenommen.",
        "Pro ergänzt ein optionales verschlüsseltes Backup: Das Archiv wird auf deinem Gerät versiegelt und in deine eigene iCloud Drive geladen — Apple hält nur Geheimtext.",
      ],
    },
    {
      q: "Zeigt die kostenlose Version Werbung?",
      a: [
        "Ja, ein Banner von Google Mobile Ads, nur im Tresor und in den Dokumenten, nie über dem Sperrbildschirm. Pro und Lifetime entfernen es und starten das Werbe-SDK gar nicht erst.",
        "Jede Werbeanfrage ist leer: keine Schlagwörter, kein Targeting und keine von uns gelieferte Kennung. Deine Fotos, Dokumente, Albumnamen und dein Surfverhalten gehen nie an Google.",
      ],
    },
    {
      q: "Kann ich meinen Tresor auf ein neues Gerät übertragen?",
      a: [
        "Ja, auf zwei Wegen, beide mit Pro. Die Geräteübertragung sendet den verschlüsselten Tresor über dein lokales Netzwerk, nachdem beide Geräte einen sechsstelligen Code bestätigt haben — oder du stellst ein verschlüsseltes iCloud-Backup wieder her. Das Wiederherstellen bleibt dauerhaft kostenlos, auch wenn Pro abgelaufen ist.",
      ],
    },
    {
      q: "Welche Dateien kann Vaultic speichern?",
      a: [
        "Fotos, Videos und PDF-Dokumente. Live Photos behalten Bewegung und Ton.",
        "Vaultic hat keine Notizfunktion und keinen Schein-Tresor und synchronisiert den Tresor nicht zwischen Geräten.",
      ],
    },
  ],
};

/* ── Abschluss ─────────────────────────────────────────────────────────────── */

export const cta = {
  title: "Private Fotos gehören\nan einen privaten Ort.",
  lead: "Kostenlos laden — ein vollständiger Tresor, bevor du irgendetwas bezahlst.",
  note:
    "Erfordert iPhone oder iPad. Kostenlos mit In-App-Käufen. Die kostenlose Version zeigt ein Werbebanner; Vaultic Pro entfernt es.",
  secondary: "Datenschutzerklärung lesen",
};
