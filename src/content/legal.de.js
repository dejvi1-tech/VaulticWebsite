/**
 * Datenschutz, Nutzungsbedingungen und Hilfe-FAQ — Deutsch.
 *
 * Inhaltsgleich mit `legal.en.js`. Der Datenschutztext nennt alle fünf
 * Netzwerkwege der App, einschließlich der beiden, die ohne Zutun laufen
 * (Kauf- und Berechtigungsprüfung über Apple und RevenueCat sowie Werbung in
 * der kostenlosen Version).
 */
import { site } from "../site.config.js";

export const privacy = {
  eyebrow: "Rechtliches",
  title: "Datenschutzerklärung",
  lead:
    "Kein von Vaultic betriebener Tresor-Server, kein Konto, kein eigenes Analyse-SDK — und eine vollständige Liste dessen, was das Netzwerk doch erreicht.",
  blocks: [
    {
      id: "summary",
      h2: "Kurzfassung",
      p: [
        "Es gibt **keinen von Vaultic betriebenen Tresor-Server**. Wir betreiben kein Backend, das deinen Tresor empfängt, speichert oder verarbeitet, und es gibt kein Konto. Wir erhalten und speichern keine personenbezogenen Daten, und Vaultic enthält kein eigenes SDK für Analyse, Telemetrie oder Absturzberichte. Deine Tresordateien werden auf deinem Gerät verschlüsselt und **nie für Werbung verwendet**.",
        "Die kostenlose Version zeigt ein Werbebanner von Google Mobile Ads (AdMob). Vaultic Pro und Lifetime entfernen die Werbung.",
        "Vaultic ist **keine** reine Offline-App, und wir stellen sie auch nicht so dar. Die App erreicht das Netzwerk an fünf Stellen: drei auf deine Anforderung, zwei von selbst.",
      ],
    },
    {
      id: "collect",
      h2: "Was wir erheben",
      p: [
        "**Wir selbst erheben nichts.** Wir haben keinen Server und erhalten deshalb keine personenbezogenen Daten, keine Nutzungsdaten, keine Analysen, keine Absturzberichte und keine Kennungen aus der App.",
        "Zwei Dritte erhalten unmittelbar Informationen — keiner davon sind wir:",
      ],
      ul: [
        "**RevenueCat** — teilt Vaultic mit, ob Pro aktiv ist, und liefert die Tarife und Preise für die Kaufseite. RevenueCat erhält eine zufällige Kennung, die es für diese Installation erzeugt, sowie deine Kaufhistorie von Apple. Niemals deine PIN, deine Dateinamen oder Inhalte aus deinem Tresor.",
        "**Google Mobile Ads** (nur kostenlose Version) — erhebt Geräte-, Netzwerk- und werbebezogene Informationen unmittelbar für Google, um Anzeigen auszuliefern und zu messen. Niemals Inhalte aus deinem Tresor.",
      ],
      after: [
        "Wenn du in den iOS-Einstellungen „Mit App-Entwicklern teilen“ aktiviert hast, kann iOS aggregierte Leistungs- und Absturzdiagnosen an Apples Entwicklerwerkzeuge übermitteln. Das ist ein Mechanismus von Apple, den du selbst steuerst; er enthält nie Tresorinhalte, Dateinamen oder Schlüssel, und Vaultic ist an der Übermittlung nicht beteiligt.",
      ],
    },
    {
      id: "network",
      h2: "Wann Vaultic das Netzwerk nutzt",
      p: ["Drei Wege startest du selbst:"],
      ul: [
        "**Privater Browser.** Lädt die Seiten, die du aufrufst, direkt von diesen Websites — wie jeder Browser. Vaultic verwendet eine nicht persistente Sitzung: Cookies, Cache und Verlauf dieser Sitzung bleiben nach ihrem Ende nicht in Vaultic erhalten, und eine eingebaute Regelliste blockiert gängige Tracker von Dritten. Das verringert die Spuren *innerhalb von Vaultic*. Es macht dich nicht anonym gegenüber den besuchten Websites, deinem Internetanbieter, deinem Netzbetreiber oder anderen auf dem Übertragungsweg.",
        "**Verschlüsseltes iCloud-Backup** (optional, Pro). Dein Tresor wird als AES-256-GCM-verschlüsseltes Archiv exportiert und in *deine eigene* iCloud Drive geladen. Apples Server halten ausschließlich undurchsichtigen Geheimtext; der Entschlüsselungsschlüssel verlässt dein Gerät nie. Standardmäßig aus.",
        "**Geräteübertragung** (optional, Pro). Sendet eine verschlüsselte Kopie direkt an ein Gerät, mit dem du dich koppelst — ausschließlich über dein lokales Netzwerk. Beide Geräte bestätigen zuvor einen Einmalcode. Es führt kein Weg über das Internet oder einen Server.",
      ],
      after: ["Zwei Wege laufen ohne dein Zutun:"],
    },
    {
      id: "automatic",
      h2: "Die beiden automatischen Wege",
      ul: [
        "**Käufe und Pro-Status.** Abgewickelt über Apples StoreKit und RevenueCat. Bei jedem Start und bei jeder Rückkehr in den Vordergrund fragt Vaultic bei RevenueCat ab, was du besitzt. Vaultic sieht deine Zahlungsdaten nie — die bleiben bei Apple.",
        "**Werbung** (nur kostenlose Version). Ein Banner von Google Mobile Ads samt zugehörigem Einwilligungsdialog. Vaultic Pro und Lifetime starten das Werbe-SDK überhaupt nicht.",
      ],
      after: [
        "Ein Skript in der Build-Phase bricht den Build ab, sobald eine allgemeine Netzwerk-API (URLSession, CFNetwork und Ähnliches) oder ein bekanntes SDK für Analyse, Telemetrie oder Absturzberichte irgendwo im Quellcode auftaucht. Dasselbe Skript beschränkt jeden der oben genannten Wege — Werbung eingeschlossen — auf genau den Codeteil, der dafür zuständig ist, verbietet die Werbekennung in unserem gesamten eigenen Code und weist jedes Targeting-Feld zurück.",
      ],
    },
    {
      id: "advertising",
      h2: "Werbung",
      p: [
        "Die kostenlose Version zeigt ein Banner von **Google AdMob**, ausschließlich im Tresor und in den Dokumenten, nie über dem Sperrbildschirm. Google kann Geräte-, Netzwerk- und werbebezogene Informationen erheben und verarbeiten, um Anzeigen auszuliefern und zu messen — nach eigenen Richtlinien, siehe [Datenschutzerklärung von Google](https://policies.google.com/privacy) und [wie Google Daten aus Apps verwendet, die seine Dienste nutzen](https://policies.google.com/technologies/partner-sites).",
        "**Dein Tresor wird nie für Werbung verwendet.** Jede Werbeanfrage von Vaultic ist leer: keine Schlagwörter, keine Inhalts-URL, kein eigenes Targeting und keine von uns gelieferte Kennung. Nichts davon geht an Google:",
      ],
      ul: [
        "Fotos, Videos und Dokumente aus dem Tresor",
        "Albumnamen",
        "Deine PIN",
        "Dein Wiederherstellungsschlüssel und andere Wiederherstellungsdaten",
        "URLs aus dem privaten Browser",
      ],
      after: [
        "Wo du es erlaubst, kann Werbung personalisiert sein. Wo nicht, liefert Google eine andere zulässige Anzeigenform aus. Wie du gefragt wirst, hängt von deinem Standort ab:",
      ],
    },
    {
      id: "choices",
      h2: "Deine Werbeeinstellungen",
      ul: [
        "**Europäischer Wirtschaftsraum, Vereinigtes Königreich und Schweiz.** Googles User Messaging Platform — Googles zertifizierte Consent-Management-Plattform — zeigt Googles eigene Einwilligungsmeldung, bevor überhaupt eine Anzeige angefragt wird. Du kannst sie jederzeit über **Einstellungen → Datenschutz-Optionen** in der App erneut öffnen.",
        "**Vereinigte Staaten.** Wo einzelstaatliche Datenschutzgesetze gelten, zeigt dieselbe Google-Meldung die dortigen Wahlmöglichkeiten, einschließlich der Entscheidung über Verkauf oder Weitergabe personenbezogener Daten zu Werbezwecken.",
        "**App Tracking Transparency (iOS).** Eine personalisierte Anzeige gilt nach Apples Regeln als Tracking, deshalb zeigt die kostenlose Version Apples Tracking-Abfrage. Eine Ablehnung kostet dich nichts: Google fragt Anzeigen dann ohne die Werbekennung deines Geräts an, die Vaultics eigener Code ohnehin nie ausliest. Ändern kannst du das unter iOS **Einstellungen → Datenschutz & Sicherheit → Tracking**.",
      ],
      after: [
        "Vaultic Pro und Lifetime fragen nie eine Anzeige an und sehen daher weder die Einwilligungsmeldung noch Apples Tracking-Abfrage.",
      ],
    },
    {
      id: "where",
      h2: "Wo deine Daten liegen",
      p: [
        "Alle verschlüsselten Dateien, Metadaten und Schlüssel liegen ausschließlich auf deinem Gerät:",
      ],
      ul: [
        "Verschlüsselte Blobs: `Library/Application Support/vault-real/blobs/`",
        "Verschlüsselte Metadaten: `Library/Application Support/vault-real/vault.sqlite`",
        "Hauptschlüssel (umschlossen): iOS-Schlüsselbund unter `kSecAttrAccessibleWhenUnlockedThisDeviceOnly`",
      ],
      after: [
        "Dieses Schlüsselbund-Attribut verhindert die Synchronisation und Sicherung über den iCloud-Schlüsselbund und die Wiederherstellung auf einem anderen Gerät. Jede Datei wird mit `NSFileProtectionComplete` geschrieben, sodass iOS sie bei gesperrtem Gerät unlesbar hält.",
        "Vaultic synchronisiert deinen Tresor nicht automatisch mit iCloud: Die lokale Datenbank ist ausdrücklich von iCloud ausgenommen (`cloudKitDatabase: .none`), und die Tresordateien liegen in „Application Support“, das nicht automatisch in iCloud gesichert wird. Lokale Backups über iTunes oder den Finder können die verschlüsselten Blobs enthalten; der Hauptschlüssel bleibt im Schlüsselbund, der von unverschlüsselten Gerätesicherungen ausgenommen ist — ohne ihn sind die Blobs wertlos.",
        "**Zwei Geheimnisse, zwei verschiedene Ablagen.** Der Hauptschlüssel bleibt gerätegebunden und verlässt dieses Gerät nie. Das **Backup-Passwort** — das es nur gibt, wenn du das verschlüsselte iCloud-Backup aktivierst — liegt getrennt davon in deinem **iCloud-Schlüsselbund**, der synchronisiert wird. So lässt sich dasselbe Backup auch auf deinen anderen Apple-Geräten wiederherstellen. Im Archiv selbst steht das Passwort nie, wer also nur die Backup-Datei hat, kann sie nicht öffnen.",
      ],
    },
    {
      id: "crypto",
      h2: "Kryptografie und SDKs von Dritten",
      p: [
        "Der kryptografische Kern nutzt ausschließlich Frameworks von Apple (CryptoKit, CommonCrypto): AES-GCM mit 256 Bit, Schlüsselableitung per PBKDF2-HMAC-SHA256 mit 200.000 Iterationen und Integritätsprüfung per SHA-256. Es wird keine eigene Verschlüsselung implementiert.",
        "Vaultic liefert drei SDKs von Dritten aus und keine weiteren:",
      ],
      ul: [
        "**RevenueCat** — Käufe und Berechtigungen, in jeder Version.",
        "**Google Mobile Ads SDK** (AdMob) — das Banner, nur in der kostenlosen Version.",
        "**Google User Messaging Platform** — die Einwilligungs- und Datenschutzmeldungen, nur in der kostenlosen Version.",
      ],
      after: [
        "Es gibt keine Anzeigenvermittlung und kein weiteres Werbenetzwerk. Darüber hinaus enthält Vaultic keine Analysebibliotheken und keine Attributions-Frameworks, und wir schalten die Absturzberichterstattung des Werbe-SDK ab.",
      ],
    },
    {
      id: "website",
      h2: "Diese Website",
      p: [
        "Alles bisher Genannte betrifft die App. Dieser Abschnitt betrifft die Website, die du gerade liest — das ist etwas anderes.",
        "Die Seiten laden **keine Skripte, Schriften, Stylesheets, eingebetteten Medien, Tag-Manager oder Analysedienste von Dritten** und setzen **keine Cookies**. Es wird nichts im lokalen Speicher abgelegt, und es gibt keinen Service Worker. Jede Anfrage einer Seite geht an die eigene Domain dieser Website; geprüft, indem jede Seite mit leerem Cache geladen und jede ausgelöste Anfrage aufgezeichnet wurde.",
        `Was die Website nicht vermeiden kann, ist die Anfrage selbst. Gehostet wird sie von **${site.host.name}** (${site.host.company}, ${site.host.country.de}); wie jeder Webhost erhalten dessen Server die IP-Adresse, die angeforderte URL, den User-Agent des Browsers und den Zeitpunkt jeder Anfrage, um die Seite auszuliefern. Diese Verarbeitung liegt bei ${site.host.name} und erfolgt nach [dessen eigener Datenschutzerklärung](${site.host.privacyUrl}). Die Server stehen in den USA, es handelt sich also um eine Datenübermittlung in ein Drittland.`,
        "Links, die von der Website wegführen — App Store, Apples Lizenz, Googles Richtlinien — bringen dich zu diesen Unternehmen, die dich dann wie jeden Besucher sehen. Die Website übermittelt dabei einen `strict-origin-when-cross-origin`-Referrer: Sie erfahren, dass du von dieser Domain kommst, aber nicht von welcher Seite. E-Mail-Links öffnen dein eigenes Mailprogramm; übertragen wird erst etwas, wenn du die Nachricht sendest.",
      ],
    },
    {
      id: "rights",
      h2: "Deine Rechte",
      p: [
        "Datenschutzgesetze wie die DSGVO geben dir Rechte auf Auskunft, Berichtigung, Datenübertragbarkeit und Löschung der über dich gespeicherten personenbezogenen Daten. Wir speichern keine: Es gibt kein Konto, keinen Server und keinen Datensatz über dich. Das Löschen der App entfernt deinen Tresor vom Gerät, und **Einstellungen → Tresor löschen** entfernt zusätzlich die Schlüsselbund-Einträge.",
        "Für Daten, die Apple, RevenueCat oder Google infolge von Käufen oder Werbung speichern, handeln diese Unternehmen nach ihren eigenen Richtlinien; ihre eigenen Werkzeuge sind der Weg, diese Rechte auszuüben.",
        "Vaultic enthält einen Browser mit uneingeschränktem Zugang zum Web und ist im App Store entsprechend eingestuft. Die App richtet sich nicht an Kinder, und wir erheben wissentlich keine personenbezogenen Daten von Kindern.",
      ],
    },
    {
      id: "contact",
      h2: "Änderungen und Kontakt",
      p: [
        "Wenn sich diese Erklärung ändert, erscheint die aktualisierte Fassung unter dieser Adresse mit neuem Datum. Wir werden deinen Datenschutz nicht rückwirkend verschlechtern.",
        `Fragen? Siehe unsere [Hilfeseite](/de/support) oder schreib an [${site.supportEmail}](mailto:${site.supportEmail}).`,
      ],
    },
  ],
};

export const terms = {
  eyebrow: "Rechtliches",
  title: "Nutzungsbedingungen",
  lead:
    "Kurz, weil das meiste an einer App-Store-App Apples Standardlizenz regelt und nicht wir.",
  blocks: [
    {
      id: "licence",
      h2: "Die Lizenz",
      p: [
        `Vaultic wird dir lizenziert, nicht verkauft. Die Lizenz ist [Apples Standard-Endbenutzer-Lizenzvertrag](${site.appleEulaUrl}), den Vaultic unverändert verwendet. Mit dem Laden der App aus dem App Store akzeptierst du ihn.`,
        "Diese Bedingungen gelten ergänzend dazu und regeln das, was Vaultic betrifft. Bei Widersprüchen hat Apples Lizenz für die App selbst Vorrang.",
      ],
    },
    {
      id: "use",
      h2: "Nutzung der App",
      p: ["Du nutzt Vaultic rechtmäßig. Insbesondere wirst du nicht:"],
      ul: [
        "Material speichern oder verbreiten, das an deinem Aufenthaltsort rechtswidrig ist.",
        "Den privaten Browser nutzen, um auf Material zuzugreifen, das an deinem Aufenthaltsort rechtswidrig ist.",
        "Versuchen, die Sicherheitsmechanismen der App zu umgehen, um auf den Tresor einer anderen Person zuzugreifen.",
      ],
      after: [
        "Vaultic ist ein Werkzeug, um eigene Dateien auf dem eigenen Gerät privat zu halten. Was du hineinlegst, liegt in deiner Verantwortung.",
      ],
    },
    {
      id: "recovery",
      h2: "Was wir nicht für dich tun können",
      p: [
        "**Wir können deinen Tresor nicht wiederherstellen, deine PIN nicht zurücksetzen und deine Dateien nicht entschlüsseln.** Es gibt kein Konto, keinen Server und keine Kopie deiner Daten bei uns, und die Verschlüsselung ist so gebaut, dass nur deine PIN — oder die optionale 24-Wort-Phrase — den Schlüssel freigibt.",
      ],
      ul: [
        "Zehn aufeinanderfolgende Fehleingaben der PIN löschen den Hauptschlüssel endgültig. Das ist Absicht und lässt sich weder von uns noch von dir rückgängig machen.",
        "Wenn du deine PIN vergisst und nie eine Wiederherstellungsphrase eingerichtet hast, kann niemand den Tresor wieder öffnen.",
        "Wenn du das Passwort für ein verschlüsseltes Backup oder einen Export verlierst, kann niemand dieses Archiv wieder öffnen.",
      ],
      after: [
        "Bewahre Wiederherstellungsphrase und Backup-Passwort sicher und getrennt vom Gerät auf.",
      ],
    },
    {
      id: "subscriptions",
      h2: "Käufe und Abonnements",
      p: [
        "Vaultic ist kostenlos. Vaultic Pro gibt es als sich automatisch verlängerndes Monats- oder Jahresabo oder als einmaligen Lifetime-Kauf. Die aktuellen Preise stehen im App Store und auf der Kaufseite in der App.",
        "Alle Käufe wickelt Apple ab. Abonnements verlängern sich automatisch, sofern sie nicht mindestens 24 Stunden vor Ende der laufenden Periode gekündigt werden; verwaltet werden sie unter **iOS-Einstellungen → [dein Name] → Abonnements**. Wir können ein Abonnement weder kündigen noch ändern noch erstatten — das übernimmt vollständig Apple.",
        "Das Wiederherstellen eines verschlüsselten Backups bleibt dauerhaft kostenlos, auch nach Ablauf oder Kündigung eines Abonnements.",
      ],
    },
    {
      id: "warranty",
      h2: "Gewährleistung und Haftung",
      p: [
        "Vaultic wird „wie besehen“ bereitgestellt, ohne Gewährleistungen, die über das hinausgehen, was nach dem für dich geltenden Recht nicht ausgeschlossen werden kann. Wir sichern nicht zu, dass die App unterbrechungs- oder fehlerfrei läuft.",
        "Soweit gesetzlich zulässig, haften wir nicht für mittelbare Schäden, Folgeschäden oder Datenverlust. Vaultic prüft jeden Import per Hash und führt wöchentlich eine Integritätsprüfung im Hintergrund aus, aber **keine App ersetzt ein Backup, das du selbst kontrollierst**.",
        "Nichts in diesen Bedingungen beschränkt die Haftung für Arglist, für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit oder für anderes, was gesetzlich nicht beschränkt werden darf.",
      ],
    },
    {
      id: "site",
      h2: "Dritte und diese Website",
      p: [
        "Vaultic nutzt Apples App Store und RevenueCat für Käufe sowie — in der kostenlosen Version — Google Mobile Ads mit Googles Einwilligungsplattform. Auch Websites, die du im privaten Browser öffnest, sind Dritte. Für jeden gelten eigene Bedingungen und Datenschutzerklärungen. Was wer erhält, steht in unserer [Datenschutzerklärung](/de/privacy).",
        "Diese Website ist rein informativ. Sie setzt keine Cookies, führt keine Analyse aus und lädt keine Skripte, Schriften oder eingebetteten Medien von Dritten — was der Hoster erhält, steht unter [Diese Website](/de/privacy#website) in der Datenschutzerklärung. Apple, das Apple-Logo, iPhone, iPad, Face ID und Touch ID sind Marken von Apple Inc. Vaultic ist weder mit Apple Inc. noch mit Google LLC verbunden und wird von diesen weder unterstützt noch gesponsert.",
      ],
    },
    {
      id: "contact",
      h2: "Änderungen und Kontakt",
      p: [
        "Diese Bedingungen können sich mit der App ändern. Es gilt stets die Fassung unter dieser Adresse mit dem oben genannten Datum. Wenn du Vaultic nach einer Änderung weiter nutzt, akzeptierst du die aktualisierten Bedingungen.",
        `Fragen? Schreib an [${site.supportEmail}](mailto:${site.supportEmail}).`,
      ],
    },
  ],
};

export const support = {
  eyebrow: "Hilfe",
  title: "Hilfe",
  lead:
    "Klare Antworten zu PIN, Wiederherstellung, Backup, Übertragung und Werbung. Wenn hier etwas fehlt, schreib uns — es antwortet ein Mensch.",
  contact: {
    title: "Noch Fragen?",
    body:
      "Wir können nichts in deinem Tresor lesen, wiederherstellen oder zurücksetzen — es gibt kein Konto und keinen Server, der ihn hält. Bei allem anderen helfen wir gern.",
  },
  cta: "Vaultic im App Store laden",
  groups: [
    {
      title: "Zugang & Wiederherstellung",
      items: [
        {
          q: "Ich habe meine PIN vergessen. Komme ich wieder hinein?",
          a: [
            "Wenn du zuvor einen **Wiederherstellungsschlüssel** eingerichtet hast: ja. Tippe auf dem Sperrbildschirm auf **„PIN vergessen?“**, gib deine 24-Wort-Phrase ein und vergib anschließend sofort eine neue PIN.",
            "Wenn nicht, gibt es keinen Weg zurück — das ist so gewollt. Der Tresor ist so gebaut, dass nur der PIN-Inhaber entschlüsseln kann, und das schließt uns ein. Dann hilft nur, die App zu löschen und neu zu beginnen.",
          ],
        },
        {
          q: "Wo wird mein Wiederherstellungsschlüssel gespeichert?",
          a: [
            "Nirgends bei uns. Die 24-Wort-Phrase wird dir genau einmal gezeigt — schreib sie auf und bewahre sie sicher auf. Eine mit dieser Phrase umschlossene Kopie des Hauptschlüssels liegt ausschließlich im iOS-Schlüsselbund deines Geräts. Bei der Einrichtung musst du vier zufällige Wörter erneut eintippen, damit du das Aufschreiben nicht überspringst.",
          ],
        },
        {
          q: "Was passiert nach zehn falschen PIN-Eingaben?",
          a: [
            "Die Schlüsselbund-Einträge werden gelöscht und der Tresor ist weg. Der Zähler übersteht Neustarts und wird nur durch ein erfolgreiches Entsperren zurückgesetzt. Es gibt keine Umgehung, weder bei dir noch bei uns. Wenn du eine Wiederherstellungsphrase hast, nutze **„PIN vergessen?“**, bevor der Zähler hochläuft.",
          ],
        },
        {
          q: "Was passiert, wenn ich die App lösche?",
          a: [
            "Alle verschlüsselten Dateien und Metadaten werden mit der App gelöscht. Sichere sie vorher, wenn du sie behalten willst.",
            "Einträge im iOS-Schlüsselbund überstehen das Löschen standardmäßig — das ist Verhalten von iOS, nicht von Vaultic. Um sie ausdrücklich zu entfernen, installiere die App erneut und nutze **Einstellungen → Tresor löschen**.",
          ],
        },
      ],
    },
    {
      title: "Backup & Gerätewechsel",
      items: [
        {
          q: "Wird mein Tresor in iCloud gesichert?",
          a: [
            "Standardmäßig **nein**. Die Tresordateien liegen in „Application Support“, das iCloud nicht automatisch sichert, und die App synchronisiert von sich aus nichts.",
            "Mit **Vaultic Pro** kannst du ein optionales verschlüsseltes iCloud-Drive-Backup aktivieren. Das Archiv wird vor dem Hochladen auf deinem Gerät mit AES-256-GCM verschlüsselt — Apple erhält nur undurchsichtigen Geheimtext, und der Schlüssel verlässt dein Gerät nie. Vaultic bewahrt die letzten 10 Versionen auf.",
          ],
        },
        {
          q: "Wie funktioniert die Geräteübertragung?",
          a: [
            "Sie überträgt deinen gesamten Tresor direkt über dein lokales WLAN auf ein anderes iPhone oder iPad. Keine Cloud, kein Kabel, kein Konto. Beide Geräte müssen im selben Netz sein und bestätigen vor der Übertragung einen sechsstelligen Einmalcode.",
            "Übertragen wird dasselbe passwortversiegelte Archiv wie beim Export, die Daten sind also schon vor dem Verlassen des Quellgeräts verschlüsselt. Es ist eine Pro-Funktion.",
          ],
        },
        {
          q: "Ich habe Pro gekündigt. Komme ich noch an meine Backups?",
          a: [
            "Ja — immer. Das Wiederherstellen bleibt dauerhaft kostenlos, auch nach einer Kündigung. Du kannst jedes Backup, das du während des Abos erstellt hast, jederzeit laden und entschlüsseln.",
          ],
        },
        {
          q: "Kann ich meine Dateien vollständig aus Vaultic herausholen?",
          a: [
            "Ja. **Einstellungen → Tresor exportieren** schreibt ein einzelnes `.vault`-Archiv in die Dateien-App oder per AirDrop, versiegelt mit einem Passwort deiner Wahl. Das Format ist im Projekt unter `EXPORT_FORMAT.md` dokumentiert, sodass ein künftiges Werkzeug es auch ohne diese App entschlüsseln kann.",
          ],
        },
      ],
    },
    {
      title: "Datenschutz, Werbung und Netzwerk",
      items: [
        {
          q: "Nutzt Vaultic das Internet?",
          a: [
            "Ja, an fünf Stellen. Es gibt **keinen von Vaultic betriebenen Tresor-Server**: kein Backend, das deinen Tresor empfangen, speichern oder lesen könnte, kein Konto und kein eigenes SDK für Analyse, Telemetrie oder Absturzberichte.",
            "Drei Wege startest du selbst: Der **private Browser** lädt die Seiten, die du aufrufst; das **verschlüsselte iCloud-Backup** (Pro) lädt ein versiegeltes Archiv in deine eigene iCloud; die **Geräteübertragung** (Pro) sendet eine verschlüsselte Kopie über dein lokales Netz an ein gekoppeltes Gerät.",
            "Zwei laufen von selbst: **Käufe und Pro-Status** werden beim Start und bei der Rückkehr in den Vordergrund bei Apple und RevenueCat geprüft, und die kostenlose Version lädt **ein Werbebanner** von Google Mobile Ads.",
          ],
        },
        {
          q: "Zeigt Vaultic Werbung?",
          a: [
            "Die kostenlose Version zeigt ein Banner von Google AdMob, ausschließlich im Tresor und in den Dokumenten, nie über dem Sperrbildschirm. Vaultic Pro oder Lifetime entfernt die Werbung, und diese Versionen starten das Werbe-SDK überhaupt nicht.",
            "Deine Fotos, Videos, Dokumente, Albumnamen, deine PIN, dein Wiederherstellungsschlüssel und die URLs aus dem privaten Browser gehen nie an Google. Jede Werbeanfrage ist leer — keine Schlagwörter, keine Inhalts-URL, kein eigenes Targeting, keine Kennung von uns. Siehe [Werbung](/de/privacy#advertising) in der Datenschutzerklärung.",
            "Im EWR, im Vereinigten Königreich und in der Schweiz — sowie für die Wahlmöglichkeiten einzelner US-Bundesstaaten — fragt zuerst Googles eigene Einwilligungsmeldung; **Einstellungen → Datenschutz-Optionen** öffnet sie erneut. Unter iOS zeigt die kostenlose Version zusätzlich Apples Tracking-Abfrage; eine Ablehnung kostet nichts außer der Werbekennung.",
          ],
        },
        {
          q: "Ist der private Browser anonym?",
          a: [
            "Nein. Er läuft in einer nicht persistenten Sitzung — nach deren Ende bewahrt Vaultic weder Cookies noch Cache noch Verlauf auf — und blockiert gängige Tracker von Dritten. Die Sitzung wird außerdem gelöscht, sobald Vaultic sperrt oder in den Hintergrund geht.",
            "Er macht dich **nicht** anonym. Die besuchten Websites, dein Internetanbieter, dein Netzbetreiber und ein etwaiges VPN sehen deinen Datenverkehr weiterhin auf die übliche Weise. Es ist eine Datenschutz-Erleichterung, kein Anonymisierungswerkzeug.",
          ],
        },
      ],
    },
    {
      title: "Dateien & Abrechnung",
      items: [
        {
          q: "Welche Dateitypen kann ich speichern?",
          a: [
            "Fotos, Videos und PDF-Dokumente. Live Photos werden als echte Live Photos gespeichert, mit Bewegung und Ton.",
            "Vaultic hat keine Notizfunktion und keinen Schein-Tresor und synchronisiert den Tresor nicht zwischen Geräten.",
          ],
        },
        {
          q: "Warum fragt Vaultic, bevor es meine Originale löscht?",
          a: [
            "Weil ein Tresor, der ein Foto verliert, schlimmer ist als gar kein Tresor. Jeder Import wird geschrieben, per fsync gesichert, atomar umbenannt, dann zurückgelesen, entschlüsselt und per SHA-256 mit der Eingabe verglichen. Schlägt die Prüfung fehl, wird die Kopie gelöscht und du erfährst davon.",
            "Erst nach dieser Prüfung bietet Vaultic an, die Originale zu entfernen — und **„In beiden behalten“** ist voreingestellt. Objekte innerhalb der siebentägigen Prüffrist sind von diesem Vorschlag ausgenommen.",
          ],
        },
        {
          q: "Wie verwalte oder kündige ich mein Pro-Abo?",
          a: [
            "Vollständig über Apple: **Einstellungen → [dein Name] → Abonnements** auf deinem Gerät. Wir haben keinen Zugriff auf dein Abo oder deine Zahlungsdaten und können weder kündigen noch erstatten. Erstattungsanfragen laufen über Apple unter reportaproblem.apple.com.",
          ],
        },
        {
          q: "Ich habe Pro gekauft, die App zeigt aber die kostenlose Version.",
          a: [
            "Öffne **Einstellungen → Käufe wiederherstellen**. Vaultic fragt bei Apple und RevenueCat ab, was dein Apple-Account besitzt, und wendet es erneut an. Achte darauf, mit dem Apple-Account angemeldet zu sein, der den Kauf getätigt hat. Erscheint es weiterhin nicht, schreib uns mit dem Kaufdatum.",
          ],
        },
      ],
    },
  ],
};
