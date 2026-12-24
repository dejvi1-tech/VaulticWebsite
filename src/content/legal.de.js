import { site } from "../site.config.js";

export const privacy = {
  eyebrow: "Rechtliches",
  title: "Datenschutzerklärung",
  lead: "Der lokale Tresor funktioniert ohne Konto. Vaultic Cloud ist ein optionaler kostenpflichtiger Backup-Dienst.",
  blocks: [
    {
      id: "summary",
      h2: "Dein lokaler Tresor",
      p: [
        "Vaultic verschlüsselt importierte Dateien und Vorschauen auf deinem Gerät. Face ID oder Touch ID meldet der App das Ergebnis der Prüfung. Wir erhalten keine Gesichts- oder Fingerabdruckdaten. Du entscheidest, wann du Dateien exportierst oder eine verschlüsselte Kopie über das lokale Netzwerk an ein gekoppeltes Gerät überträgst.",
        "Ein Kauf oder eine Anmeldung startet kein Backup. Wähle in den Einstellungen unter Vaultic Cloud ein einmaliges Backup oder aktiviere automatische Backups. Automatische Backups und mobile Daten lassen sich getrennt ausschalten."
      ]
    },
    {
      id: "collect",
      h2: "Cloud-Konto und Sicherheit",
      p: [
        "„Mit Apple anmelden“ liefert eine appbezogene Kennung. Wir speichern die geschützte Kennung und einen Suchhash, Sitzungs- und Autorisierungsdaten, Gerätekennungen und -namen, öffentliche Schlüssel, letzte Aktivität, Aboreferenzen und Speicherlimit. Cloudflare betreibt API und Datenbank. Bei Anfragen ist die IP-Adresse sichtbar. Zum Schutz vor Missbrauch und zur Begrenzung von Anfragen erfassen wir Sicherheitsereignisse, Zeitpunkte und mit einem Schlüssel gehashte IP-Adressen."
      ]
    },
    {
      id: "network",
      h2: "Verschlüsseltes Backup und Wiederherstellung",
      p: [
        "Fotos, Videos, Dokumente, Vorschauen und private Dateiinformationen werden vor dem Hochladen in den privaten Speicher von Backblaze B2 verschlüsselt. Vaultic Cloud verwaltet verschlüsselte Backup-Verzeichnisse, Objektkennungen, Größen, Upload-Fortschritt und Sicherungszeiten. Der Dienst erhält keinen unverschlüsselten Tresorschlüssel.",
        "Für Cloud Recovery brauchst du denselben Apple Account, den iCloud-Schlüsselbund und deine separate Wiederherstellungs-PIN. Wenn du die Funktion aktivierst, synchronisiert der iCloud-Schlüsselbund einen Teil der Wiederherstellungsdaten. Vaultic Cloud speichert den anderen geschützten Teil und einen PIN-Prüfwert und begrenzt Fehlversuche. Die lokale PIN und der Schlüssel mit 24 Wörtern sind davon unabhängig. Der Support kann sie nicht zurücksetzen."
      ]
    },
    {
      id: "where",
      h2: "Speicherung und Löschung",
      p: [
        "Wir speichern das Konto für die Nutzung des Dienstes und verschlüsselte Backups für die Wiederherstellung. Endet der bezahlte Zugang, sind keine neuen Backups möglich. Die reguläre Aufbewahrungsfrist beträgt 180 Tage ab Ende des bezahlten Zeitraums. Bei einer Verlängerung vor Ablauf der Frist bleibt dein Backup verfügbar. Die Bearbeitung kann länger dauern. Wende dich bei Verzögerungen an den Support. Du kannst vorher die Löschung beantragen. Bewahre einen separaten Export auf.",
        "In den Einstellungen unter Vaultic Cloud beantragst du mit „Cloud-Daten löschen“ die Löschung des Backups. Dein Konto bleibt bestehen. „Cloud-Konto löschen“ erfordert eine erneute Bestätigung über Apple und veranlasst die Löschung von Konto, Geräten, Wiederherstellungsdaten und Backups einschließlich Dateiversionen und unvollständiger Uploads. Der Dienst fordert den Widerruf der Apple-Anmeldung an. Die Eingangsbestätigung zeigt, dass die Anfrage angenommen wurde. Die Bereinigung läuft auch bei geschlossener App weiter und kann Zeit und mehrere Versuche erfordern.",
        "Beim Löschen in der Cloud bleiben lokale Dateien erhalten. Eine Abmeldung oder Deinstallation löscht das Cloud-Konto nicht. Kündige das Abo separat in den iOS-Einstellungen unter Apple Account → Abonnements.",
        "Begrenzte Löschbelege, Sicherheitsprotokolle und Transaktionsreferenzen können für Nachweise, Betrugsschutz oder gesetzliche Pflichten erhalten bleiben. Für Zahlungsdaten bei Apple und Dienstleistern gelten deren Aufbewahrungsregeln."
      ]
    },
    {
      id: "automatic",
      h2: "Käufe",
      p: [
        "Apple wickelt Zahlungen ab. Apple und RevenueCat prüfen Käufe automatisch und verarbeiten App-Nutzer- und Transaktionskennungen, Produkte, Abostatus, Zeitangaben und technische Anfragedaten. Vaultic prüft damit Berechtigungen und verhindert Missbrauch. RevenueCat verwendet den Kaufverlauf auch für Abo-Statistiken in unserem Dashboard. Wir erhalten keine Kartennummer.",
        "[RevenueCat](https://www.revenuecat.com/privacy/) · [Apple](https://www.apple.com/legal/privacy/)"
      ]
    },
    {
      id: "advertising",
      h2: "Werbung und Datenschutzoptionen",
      p: [
        "In der Gratisversion können Google Mobile Ads und der Einwilligungsdienst IP-Adresse, ungefähren Standort, Geräte- und Werbekennungen, Anzeigenaufrufe, Interaktionen sowie Leistungs-, Absturz- und Diagnosedaten für Einwilligungen, Werbung, Messung, Analyse und Betrugsschutz verarbeiten. Mit Tracking-Erlaubnis können Gerätekennungen für app- und websiteübergreifendes Tracking genutzt werden. Tresorinhalte, PINs und Browserverlauf werden nicht zur Werbeauswahl übermittelt.",
        "Öffne, sofern verfügbar, die Datenschutzoptionen in den App-Einstellungen, um deine Einwilligung zu ändern. Tracking verwaltest du in den iOS-Einstellungen unter Datenschutz & Sicherheit → Tracking. Der Tresor funktioniert auch ohne Tracking.",
        "[Google](https://policies.google.com/privacy)"
      ]
    },
    {
      id: "browser",
      h2: "Privates Surfen",
      p: [
        "Der private Browser nutzt eine temporäre Sitzung. Websites, Suchanbieter und Netzbetreiber können Anfragen, Suchbegriffe oder deine IP-Adresse sehen. Beim Beenden der Sitzung werden temporäre Browserdaten verworfen. Gespeicherte Lesezeichen behalten Titel und Adresse lokal verschlüsselt, bis du sie löschst. Lösche gespeicherte Links separat in den privaten Lesezeichen. Der Browser importiert keine Webmedien in deinen Tresor."
      ]
    },
    {
      id: "website",
      h2: "Diese Website",
      p: [
        `Was die Website nicht vermeiden kann, ist die Anfrage selbst. Gehostet wird sie von **${site.host.name}** (${site.host.company}, ${site.host.country.de}); wie jeder Webhost erhalten dessen Server die IP-Adresse, die angeforderte URL, den User-Agent des Browsers und den Zeitpunkt jeder Anfrage, um die Seite auszuliefern. Diese Verarbeitung liegt bei ${site.host.name} und erfolgt nach [dessen eigener Datenschutzerklärung](${site.host.privacyUrl}). Die Server stehen in den USA, es handelt sich also um eine Datenübermittlung in ein Drittland.`
      ]
    },
    {
      id: "rights",
      h2: "Deine Rechte",
      p: [
        "Bei Supportanfragen erhalten wir deine E-Mail-Adresse, Nachricht und Anhänge. Wir bewahren sie zur Bearbeitung und für Rückfragen auf. Sende keine PINs, Schlüssel oder privaten Medien. Anbieter können Daten auch außerhalb deines Landes verarbeiten, etwa in den USA. Informationen zu Übermittlungen und Schutzmaßnahmen erhältst du auf Anfrage.",
        "Je nach anwendbarem Recht kannst du Auskunft, Berichtigung, Datenübertragung, Einschränkung oder Löschung verlangen, widersprechen, Einwilligungen widerrufen und dich bei einer Datenschutzaufsicht beschweren. Wende dich an den Support. Wir müssen gegebenenfalls deine Identität prüfen."
      ]
    },
    {
      id: "contact",
      h2: "Änderungen und Kontakt",
      p: [
        "Anbieter von Vaultic ist Dejvi Kacollja. Datenschutzanfragen kannst du an die folgende Adresse richten.",
        "Wenn sich diese Erklärung ändert, erscheint die aktualisierte Fassung unter dieser Adresse mit neuem Datum. Wir werden deinen Datenschutz nicht rückwirkend verschlechtern.",
        `Fragen? Siehe unsere [Hilfeseite](/de/support) oder schreib an [${site.supportEmail}](mailto:${site.supportEmail}).`
      ]
    }
  ]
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
