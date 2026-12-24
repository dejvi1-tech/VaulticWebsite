import { site } from "../site.config.js";

export const privacy = {
  eyebrow: "Legal",
  title: "Privacy Policy",
  lead: "Your local vault works without an account. Vaultic Cloud is an optional paid backup service.",
  blocks: [
    {
      id: "summary",
      h2: "Your local vault",
      p: [
        "Vaultic encrypts imported files and previews on your device. Face ID or Touch ID returns an authentication result to the app. We do not receive a face or fingerprint template. You choose when to export files or transfer an encrypted copy to a paired device over the local network.",
        "Buying a plan or signing in does not start a backup. Choose Back Up Now or enable Automatic Backup in Settings → Vaultic Cloud. You can turn off automatic or cellular uploads separately."
      ]
    },
    {
      id: "collect",
      h2: "Cloud account and security",
      p: [
        "Sign in with Apple provides an app-specific identifier. We store a protected identifier and lookup hash, session and authorization records, device identifiers and labels, public keys, last activity, subscription references and quota. Cloudflare runs the API and database. For authentication, rate limiting and abuse prevention, requests expose IP addresses and the service records security events, timestamps and keyed IP hashes."
      ]
    },
    {
      id: "network",
      h2: "Encrypted backup and recovery",
      p: [
        "Files, including photos, videos, documents, previews and their private metadata, are encrypted before upload to private Backblaze B2 storage. Vaultic Cloud manages encrypted backup manifests, object identifiers, sizes, upload progress and backup times. The service does not receive the unwrapped vault key.",
        "Cloud Recovery needs the same Apple Account, iCloud Keychain and your separate Recovery PIN. When enabled, one recovery component syncs via iCloud Keychain. Vaultic Cloud stores the other protected component and a PIN verifier, and limits failed attempts. Your local unlock PIN and 24-word Recovery Key are separate. Support cannot reset them."
      ]
    },
    {
      id: "where",
      h2: "Retention and deletion",
      p: [
        "We retain the account while you use the service and encrypted backups while needed for restore. When paid access ends, new backups stop. The scheduled retention period is 180 days from the end of the paid period. Renewing before the deadline keeps your backup available. Processing can take longer. If deletion is delayed, contact support. You can request deletion earlier. Keep an independent export.",
        "In Settings → Vaultic Cloud, Delete Cloud Data requests removal of the backup and keeps the account. Delete Cloud Account requires a fresh Apple confirmation and requests removal of the account, devices, recovery records and backups, including object versions and unfinished uploads. The service requests revocation of Sign in with Apple. A receipt means the server accepted the request. Cleanup continues even if you close the app and may take time or require retries.",
        "Cloud deletion leaves local files intact. Signing out or deleting the app does not delete the Cloud account. Cancel billing separately in iOS Settings → Apple Account → Subscriptions.",
        "Limited deletion receipts, security logs and transaction references may remain for verification, fraud prevention or legal obligations. Apple and payment service records are subject to their own retention rules."
      ]
    },
    {
      id: "automatic",
      h2: "Purchases",
      p: [
        "Apple handles payments. Apple and RevenueCat check purchases automatically and process app user and transaction identifiers, products, subscription status, dates and technical request data. Vaultic uses these records to validate access and prevent misuse. RevenueCat also uses purchase history to provide subscription analytics in our dashboard. We do not receive your card number.",
        "[RevenueCat](https://www.revenuecat.com/privacy/) · [Apple](https://www.apple.com/legal/privacy/)"
      ]
    },
    {
      id: "advertising",
      h2: "Ads and privacy choices",
      p: [
        "On the free tier, Google Mobile Ads and its consent service may process IP address, approximate location, device and advertising identifiers, ad impressions, interactions, performance, crash and diagnostic data for consent, ad delivery, measurement, analytics and fraud prevention. With tracking permission, device identifiers may be used for tracking across apps and websites. Vault contents, PINs and browsing history are not supplied for ad targeting.",
        "Where available, use Settings → Privacy Choices to revisit consent. Manage tracking separately in iOS Settings → Privacy & Security → Tracking. Refusing tracking does not block the vault.",
        "[Google](https://policies.google.com/privacy)"
      ]
    },
    {
      id: "browser",
      h2: "Private browsing",
      p: [
        "The Private Browser uses a temporary session. Websites, search providers and network operators may see requests, queries or your IP address. Closing the session clears temporary browsing state. Bookmarks you save retain the title and address encrypted locally until removed. Remove saved links separately in Private Bookmarks. The browser does not import web media into your vault."
      ]
    },
    {
      id: "website",
      h2: "This website",
      p: [
        `What the site cannot avoid sending is the request itself. It is hosted by **${site.host.name}** (${site.host.company}, ${site.host.country.en}), and like any web host its servers receive the IP address, the requested URL, the browser's user agent and the time of each request in order to deliver the page. That processing is ${site.host.name}'s, under [its own privacy policy](${site.host.privacyUrl}).`
      ]
    },
    {
      id: "rights",
      h2: "Your rights",
      p: [
        "When you email support, we receive your address, message and attachments. We keep them to resolve your request and handle follow-up. Never send PINs, keys or private media. Providers may process data outside your country, including in the US. Contact us for details about transfers and safeguards.",
        "Depending on local law, you can request access, correction, export, restriction or deletion, object to processing, withdraw consent and complain to a data protection authority. Contact support below. We may need to verify your identity."
      ]
    },
    {
      id: "contact",
      h2: "Changes and contact",
      p: [
        "Vaultic is offered by Dejvi Kacollja. Contact us for privacy requests at the address below.",
        "If this policy changes, the updated version will be posted at this URL with a new date. We will not retroactively reduce your privacy protections.",
        `Questions? See our [support page](/support) or email [${site.supportEmail}](mailto:${site.supportEmail}).`
      ]
    }
  ]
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
