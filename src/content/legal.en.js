/**
 * Privacy Policy, Terms of Use and the support FAQ — English.
 *
 * The substance of the published policy is kept; the structure is tighter and
 * one thing is corrected. The old policy said four features reach the network.
 * That was wrong: it left out purchase and entitlement checks, which run
 * automatically through Apple and RevenueCat on every launch. The app's own
 * `HowThisWorksView` and the live App Store description both disclose five
 * paths, and this policy now matches them.
 */
import { site } from "../site.config.js";

export const privacy = {
  eyebrow: "Legal",
  title: "Privacy Policy",
  lead:
    "No Vaultic-operated vault server, no account, no analytics SDK of our own — and a plain list of everything that does reach the network.",
  blocks: [
    {
      id: "summary",
      h2: "Summary",
      p: [
        "There is **no Vaultic-operated vault server**. We run no backend that receives, stores or processes your vault, and there is no account. We do not receive or store your personal data, and Vaultic contains no analytics, telemetry or crash-reporting SDK of its own. Your vault files are encrypted on your device and are **never used for advertising**.",
        "The free version shows one banner ad from Google Mobile Ads (AdMob). Vaultic Pro and Lifetime remove ads.",
        "Vaultic is **not** an offline-only app, and we won't describe it as one. It reaches the network in five places: three when you ask, two on their own.",
      ],
    },
    {
      id: "collect",
      h2: "What we collect",
      p: [
        "**We collect nothing ourselves.** We have no server, so we receive and store no personal data, usage data, analytics, crash reports or identifiers from the app.",
        "Two third parties receive information directly, neither of which is us:",
      ],
      ul: [
        "**RevenueCat** — tells Vaultic whether Pro is active and supplies the plans and prices the paywall shows. It receives a random identifier it generates for this install, plus your purchase history from Apple. Never your PIN, your filenames or anything in your vault.",
        "**Google Mobile Ads** (free version only) — collects device, network and advertising-related information directly for Google to serve and measure ads. Never your vault contents.",
      ],
      after: [
        "If you have enabled Apple's “Share With App Developers” setting, iOS may deliver aggregated performance and crash diagnostics to Apple's developer tools. That is an Apple mechanism you control in iOS Settings; it never includes vault contents, filenames or keys, and Vaultic plays no part in sending it.",
      ],
    },
    {
      id: "network",
      h2: "When Vaultic uses the network",
      p: ["Three paths are initiated by you:"],
      ul: [
        "**Private Browser.** Loads the pages you request directly from those websites, as any browser does. Vaultic uses a non-persistent session, so cookies, cache and history from that session are not retained inside Vaultic once it ends, and a built-in rule list blocks common third-party trackers. This reduces the traces kept *inside Vaultic*. It does not make you anonymous to the websites you visit, your internet provider, your network operator or anyone else on the path.",
        "**Encrypted iCloud Backup** (optional, Pro). Your vault is exported as an AES-256-GCM encrypted archive and uploaded to *your own* iCloud Drive. Apple's servers hold only opaque ciphertext; the decryption key never leaves your device. Off unless you turn it on.",
        "**Device Transfer** (optional, Pro). Sends an encrypted copy directly to another device you pair with, over your local network only. Both devices confirm a one-time code first. It does not route through the internet or any server.",
      ],
      after: ["Two run without you asking:"],
    },
    {
      id: "automatic",
      h2: "The two automatic paths",
      ul: [
        "**Purchases and Pro status.** Handled by Apple's StoreKit and by RevenueCat. On every launch and every return to the foreground, Vaultic asks RevenueCat what you own. Vaultic never sees your payment details — those stay with Apple.",
        "**Advertising** (free version only). One banner from Google Mobile Ads, plus the consent form that goes with it. Vaultic Pro and Lifetime never start the ad SDK at all.",
      ],
      after: [
        "A build-phase script fails the build if a general-purpose networking API (URLSession, CFNetwork and similar) or any known analytics, telemetry or crash-reporting SDK appears anywhere in the source, and it confines each path above — advertising included — to the single part of the code that owns it. The same script bans the advertising identifier everywhere in our own code and rejects any ad-targeting field.",
      ],
    },
    {
      id: "advertising",
      h2: "Advertising",
      p: [
        "The free version displays one banner from **Google AdMob**, on the Vault and Documents screens only, never over the lock screen. Google may collect and process device, network and advertising-related information to deliver and measure ads, under its own policies — see [Google's Privacy Policy](https://policies.google.com/privacy) and [how Google uses information from apps that use its services](https://policies.google.com/technologies/partner-sites).",
        "**Your vault is never used for advertising.** Every ad request Vaultic makes is bare: no keywords, no content URL, no custom targeting and no identifier supplied by us. None of the following is sent to Google:",
      ],
      ul: [
        "Vault photos, videos and documents",
        "Album names",
        "Your PIN",
        "Your recovery key or other recovery information",
        "Private Browser URLs",
      ],
      after: ["Where you allow it, ads may be personalised. Where you do not, Google serves another eligible ad mode. How you are asked depends on where you are:"],
    },
    {
      id: "choices",
      h2: "Your advertising choices",
      ul: [
        "**European Economic Area, UK and Switzerland.** Google's User Messaging Platform — Google's certified consent management platform — presents Google's own consent message before any ad is requested. Reopen it any time from **Settings → Privacy Choices** in the app.",
        "**United States.** Where state privacy laws apply, the same Google message presents your state privacy choices, including choices about the sale or sharing of personal information for advertising.",
        "**App Tracking Transparency (iOS).** A personalised ad counts as tracking under Apple's rules, so the free version shows Apple's tracking prompt. Declining costs you nothing: Google simply requests ads without your device's advertising identifier, which Vaultic's own code never reads. Change your answer in iOS **Settings → Privacy & Security → Tracking**.",
      ],
      after: [
        "Vaultic Pro and Lifetime never request an ad, so they are never asked for advertising consent and never see Apple's tracking prompt.",
      ],
    },
    {
      id: "where",
      h2: "Where your data lives",
      p: ["All encrypted files, metadata and keys live entirely on your device:"],
      ul: [
        "Encrypted blobs: `Library/Application Support/vault-real/blobs/`",
        "Encrypted metadata: `Library/Application Support/vault-real/vault.sqlite`",
        "Master key (wrapped): iOS Keychain under `kSecAttrAccessibleWhenUnlockedThisDeviceOnly`",
      ],
      after: [
        "That Keychain attribute prevents iCloud Keychain sync and backup, and prevents the key from being restored to a different device. Every file is written with `NSFileProtectionComplete`, so iOS keeps it unreadable while the device is locked.",
        "Vaultic does not sync your vault to iCloud automatically: the local database opts out of iCloud (`cloudKitDatabase: .none`), and vault files live in Application Support, which is not automatically iCloud-backed. Local backups via iTunes or Finder may include the encrypted blobs, but the master key stays in the Keychain, which is excluded from unencrypted device backups — the blobs are useless without it.",
        "**Two secrets, stored two different ways.** The master key is device-only and never leaves this device. The **backup passphrase** — which exists only if you turn on encrypted iCloud backup — is stored separately in your **iCloud Keychain**, which does synchronise, so the same backup can be restored on your other Apple devices. It is never written inside the archive itself, so anyone holding only the backup file cannot open it.",
      ],
    },
    {
      id: "crypto",
      h2: "Cryptography and third-party SDKs",
      p: [
        "The cryptographic core uses only Apple-provided frameworks (CryptoKit, CommonCrypto): AES-GCM 256-bit encryption, PBKDF2-HMAC-SHA256 key derivation at 200,000 iterations, and SHA-256 integrity verification. No proprietary encryption is implemented.",
        "Vaultic ships three third-party SDKs and no others:",
      ],
      ul: [
        "**RevenueCat** — purchases and entitlements, in every version.",
        "**Google Mobile Ads SDK** (AdMob) — the banner, free version only.",
        "**Google User Messaging Platform** — the consent and privacy-choice messages, free version only.",
      ],
      after: [
        "There is no ad mediation and no other ad network. Beyond those three, Vaultic contains no analytics libraries and no attribution frameworks, and we switch off the ad SDK's own crash reporting.",
      ],
    },
    {
      id: "website",
      h2: "This website",
      p: [
        "Everything above is about the app. This section is about the site you are reading, which is a separate thing.",
        "The pages load **no third-party scripts, fonts, stylesheets, embedded media, tag managers or analytics**, and set **no cookies**. Nothing is written to local storage, and there is no service worker. Every request a page makes goes to this site's own domain; verified by loading each page with an empty cache and recording every request it produced.",
        `What the site cannot avoid sending is the request itself. It is hosted by **${site.host.name}** (${site.host.company}, ${site.host.country.en}), and like any web host its servers receive the IP address, the requested URL, the browser's user agent and the time of each request in order to deliver the page. That processing is ${site.host.name}'s, under [its own privacy policy](${site.host.privacyUrl}).`,
        "Links that leave the site — the App Store, Apple's licence, Google's policies — take you to those companies, which then see you as a visitor in the ordinary way. The site sends them a `strict-origin-when-cross-origin` referrer, meaning they learn you came from this domain but not which page. Email links open your own mail app; nothing is transmitted until you send the message.",
      ],
    },
    {
      id: "rights",
      h2: "Your rights",
      p: [
        "Privacy laws such as the GDPR give you rights to access, correct, export and delete personal data held about you. We hold none: there is no account, no server and no record of you. Deleting the app removes your vault from the device, and **Settings → Erase Vault** additionally clears the Keychain entries.",
        "For data held by Apple, RevenueCat or Google as a result of purchases or advertising, those companies act under their own policies, and their own tools are the way to exercise those rights.",
        "Vaultic includes a browser with unrestricted access to the web and is rated accordingly on the App Store. It is not directed at children, and we do not knowingly collect personal information from children.",
      ],
    },
    {
      id: "contact",
      h2: "Changes and contact",
      p: [
        "If this policy changes, the updated version will be posted at this URL with a new date. We will not retroactively reduce your privacy protections.",
        `Questions? See our [support page](/support) or email [${site.supportEmail}](mailto:${site.supportEmail}).`,
      ],
    },
  ],
};

export const terms = {
  eyebrow: "Legal",
  title: "Terms of Use",
  lead:
    "Short, because most of what governs an App Store app is Apple's standard licence, not ours.",
  blocks: [
    {
      id: "licence",
      h2: "The licence",
      p: [
        `Vaultic is licensed, not sold, to you. The licence is [Apple's Standard End User Licence Agreement](${site.appleEulaUrl}), which Vaultic uses unmodified. Downloading the app from the App Store means you accept it.`,
        "These Terms sit alongside that licence and cover the things specific to Vaultic. Where the two conflict, Apple's licence governs the app itself.",
      ],
    },
    {
      id: "use",
      h2: "Using the app",
      p: ["You agree to use Vaultic lawfully. In particular, you agree not to:"],
      ul: [
        "Use it to store or distribute material that is illegal where you are.",
        "Use the Private Browser to access material that is illegal where you are.",
        "Attempt to interfere with the app's security mechanisms in order to reach another person's vault.",
      ],
      after: [
        "Vaultic is a tool for keeping your own files private on your own device. What you put in it is your responsibility.",
      ],
    },
    {
      id: "recovery",
      h2: "What we cannot do for you",
      p: [
        "**We cannot recover your vault, reset your PIN or decrypt your files.** There is no account, no server and no copy of your data on our side, and the encryption is built so that only your PIN — or the optional 24-word recovery phrase — can unwrap the key.",
      ],
      ul: [
        "Ten consecutive incorrect PIN entries permanently delete the master key. This is deliberate and cannot be undone by us or by you.",
        "If you forget your PIN and never set up a recovery phrase, the vault cannot be opened again by anyone.",
        "If you lose the passphrase for an encrypted backup or export, that archive cannot be opened again by anyone.",
      ],
      after: [
        "Keep your recovery phrase and backup passphrase somewhere safe and separate from the device.",
      ],
    },
    {
      id: "subscriptions",
      h2: "Purchases and subscriptions",
      p: [
        "Vaultic is free to download. Vaultic Pro is a monthly or yearly auto-renewing subscription, or a one-time Lifetime purchase. Current prices are shown in the App Store and on the paywall inside the app.",
        "All purchases are processed by Apple. Subscriptions renew automatically unless cancelled at least 24 hours before the end of the current period, and are managed in **iOS Settings → [your name] → Subscriptions**. We cannot cancel, change or refund a subscription — Apple handles all of it.",
        "Restoring an encrypted backup remains free forever, including after a subscription lapses or is cancelled.",
      ],
    },
    {
      id: "warranty",
      h2: "Warranty and liability",
      p: [
        "Vaultic is provided “as is”, without warranties of any kind beyond those that cannot be excluded under the law that applies to you. We do not warrant that the app will be uninterrupted or error-free.",
        "To the extent permitted by law, we are not liable for indirect or consequential loss, or for loss of data. Vaultic verifies every import by hash and runs a weekly background integrity check, but **no app is a substitute for a backup you control**.",
        "Nothing in these Terms limits liability for fraud, death or personal injury caused by negligence, or anything else that cannot lawfully be limited.",
      ],
    },
    {
      id: "site",
      h2: "Third parties and this website",
      p: [
        "Vaultic uses Apple's App Store and RevenueCat for purchases, and — in the free version — Google Mobile Ads with Google's consent platform. Websites you open in the Private Browser are third parties too. Each is governed by its own terms and privacy policy. See our [Privacy Policy](/privacy) for what each one receives.",
        "This website is informational. It sets no cookies, runs no analytics and loads no third-party scripts, fonts or embedded media — see [This website](/privacy#website) in the Privacy Policy for what the host receives. Apple, the Apple logo, iPhone, iPad, Face ID and Touch ID are trademarks of Apple Inc. Vaultic is not affiliated with, endorsed by or sponsored by Apple Inc. or Google LLC.",
      ],
    },
    {
      id: "contact",
      h2: "Changes and contact",
      p: [
        "These Terms may be updated when the app changes. The current version is always the one at this URL, with the date shown above. Continuing to use Vaultic after a change means you accept the updated Terms.",
        `Questions? Email [${site.supportEmail}](mailto:${site.supportEmail}).`,
      ],
    },
  ],
};

export const support = {
  eyebrow: "Help",
  title: "Support",
  lead:
    "Straight answers about PINs, recovery, backup, transfers and ads. If something here doesn't cover it, email us — a person replies.",
  contact: {
    title: "Still need help?",
    body:
      "We cannot read, recover or reset anything inside your vault — there is no account and no server that holds it — but we can help with everything else.",
  },
  cta: "Get Vaultic on the App Store",
  groups: [
    {
      title: "Access & recovery",
      items: [
        {
          q: "I forgot my PIN. Can I get back in?",
          a: [
            "If you set up a **recovery key** first, yes. On the lock screen tap **Forgot PIN?**, enter your 24-word phrase, and you'll be asked to create a new PIN immediately.",
            "If you did not, there is no recovery path — this is intentional. The vault is designed so that only the PIN holder can decrypt it, and that includes us. You'll need to delete and reinstall the app to start fresh.",
          ],
        },
        {
          q: "Where is my recovery key stored?",
          a: [
            "Nowhere by us. The 24-word phrase is shown to you exactly once — write it down and keep it safe. A copy of the master key wrapped by that phrase is stored in the iOS Keychain on your device only. Setup makes you retype four random words from it before it continues, so you can't skip writing it down.",
          ],
        },
        {
          q: "What happens after ten wrong PIN entries?",
          a: [
            "The Keychain entries are deleted and the vault is gone. The counter survives app relaunches and is only reset by a successful unlock. There is no override, on your side or ours. If you have a recovery phrase, use **Forgot PIN?** before running the counter up.",
          ],
        },
        {
          q: "What happens if I uninstall the app?",
          a: [
            "All encrypted files and metadata are deleted with the app. Back up first if you want to keep them.",
            "iOS Keychain entries survive uninstall by default — that is iOS behaviour, not something specific to Vaultic. To clear them explicitly, reinstall and use **Settings → Erase Vault**.",
          ],
        },
      ],
    },
    {
      title: "Backup & moving devices",
      items: [
        {
          q: "Is my vault backed up to iCloud?",
          a: [
            "By default, **no**. Vault files are stored in Application Support, which iCloud does not back up automatically, and the app does not sync your vault on its own.",
            "With **Vaultic Pro** you can enable optional encrypted iCloud Drive backup. The archive is AES-256-GCM encrypted on your device before upload — Apple only ever receives opaque ciphertext, and the key never leaves your device. Vaultic keeps your last 10 versions.",
          ],
        },
        {
          q: "How does Device Transfer work?",
          a: [
            "It moves your entire vault directly to another iPhone or iPad over your local Wi-Fi. No cloud, no cable, no account. Both devices must be on the same network and both confirm a one-time six-digit pairing code before any data moves.",
            "The payload is the same passphrase-sealed archive used by Export, so the data is encrypted before it leaves the source device. It is a Pro feature.",
          ],
        },
        {
          q: "I cancelled Pro. Can I still get my backed-up files?",
          a: [
            "Yes — always. Restore is free forever, even after cancelling. You can download and decrypt any backup you created while subscribed, at any time.",
          ],
        },
        {
          q: "Can I get my files out of Vaultic entirely?",
          a: [
            "Yes. **Settings → Export vault** writes a single `.vault` archive to Files or AirDrop, sealed with a passphrase you choose. The format is documented in the project's `EXPORT_FORMAT.md`, so a future tool can decrypt it without this app.",
          ],
        },
      ],
    },
    {
      title: "Privacy, ads and the network",
      items: [
        {
          q: "Does Vaultic use the internet?",
          a: [
            "Yes, in five places. There is **no Vaultic-operated vault server**: no backend that can receive, store or read your vault, no account, and no analytics, telemetry or crash-reporting SDK of our own.",
            "Three happen only when you ask: the **Private Browser** loads the pages you visit; **Encrypted iCloud Backup** (Pro) uploads a sealed archive to your own iCloud; **Device Transfer** (Pro) sends an encrypted copy to a paired device over your local network.",
            "Two run on their own: **purchases and Pro status** are checked with Apple and RevenueCat at launch and on return to the foreground, and the free version loads **one banner ad** from Google Mobile Ads.",
          ],
        },
        {
          q: "Does Vaultic show ads?",
          a: [
            "The free version shows one banner from Google AdMob, on the Vault and Documents screens only, never over the lock screen. Vaultic Pro or Lifetime removes ads, and those versions never start the ad SDK at all.",
            "Your photos, videos, documents, album names, PIN, recovery key and Private Browser URLs are never sent to Google. Every ad request is bare — no keywords, no content URL, no custom targeting, no identifier from us. See [Advertising](/privacy#advertising) in the Privacy Policy.",
            "In the EEA, UK and Switzerland — and for state privacy choices in the United States — Google's own consent message asks first, and **Settings → Privacy Choices** reopens it. On iOS the free version also shows Apple's tracking prompt; declining costs nothing but the advertising identifier.",
          ],
        },
        {
          q: "Is the Private Browser anonymous?",
          a: [
            "No. It runs a non-persistent session — no cookies, cache or history are kept by Vaultic once it ends — and blocks common third-party trackers. The session is also cleared when Vaultic locks or goes to the background.",
            "It does **not** make you anonymous. The websites you visit, your internet provider, your network operator and any VPN you use can still see your traffic in the normal way. It is a privacy convenience, not an anonymity tool.",
          ],
        },
      ],
    },
    {
      title: "Files & billing",
      items: [
        {
          q: "Which file types can I store?",
          a: [
            "Photos, videos and PDF documents. Live Photos are stored as real Live Photos, with their motion and audio intact.",
            "Vaultic does not have a notes feature or a decoy vault, and it does not sync your vault between devices.",
          ],
        },
        {
          q: "Why does Vaultic ask before deleting my originals?",
          a: [
            "Because a vault that loses a photo is worse than no vault. Every import is written, fsynced, atomically renamed, then read back, decrypted and SHA-256-compared against the input. If the check fails, the copy is deleted and you are told.",
            "Only after that check does Vaultic offer to remove the originals — and **Keep in both** is the preselected answer. Items inside the 7-day verification grace period are excluded from that suggestion.",
          ],
        },
        {
          q: "How do I manage or cancel my Pro subscription?",
          a: [
            "Entirely through Apple: **Settings → [your name] → Subscriptions** on your device. We have no access to your subscription or payment details and cannot cancel or refund on your behalf. Refund requests go through Apple, at reportaproblem.apple.com.",
          ],
        },
        {
          q: "I bought Pro but the app still shows the free version.",
          a: [
            "Open **Settings → Restore Purchases**. Vaultic asks Apple and RevenueCat what your Apple Account owns and re-applies it. Make sure you're signed in with the Apple Account that made the purchase. If it still doesn't appear, email us with the purchase date.",
          ],
        },
      ],
    },
  ],
};
