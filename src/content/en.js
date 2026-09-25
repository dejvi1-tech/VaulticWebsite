/**
 * English copy for the whole site.
 *
 * ## The rule this file follows
 *
 * Nothing here may claim something the app does not do. Each claim is
 * traceable to the app's own source or to its live App Store description:
 * `README.md` ("Security model", "Network access"), `HowThisWorksView.swift`,
 * `PaywallContext.swift`, `VaultConfig.swift` and
 * `marketing/app-store/en-US/description.txt`.
 *
 * `PrivacyClaimCopyTests.swift` bans a set of absolute claims from the app's
 * copy — "zero-knowledge", "military-grade", "bank-level", "100% private",
 * "unhackable", "no one can ever". The site holds itself to the same list.
 *
 * Three things the app does **not** have, and which must never appear here:
 * a notes feature, a decoy vault, and automatic cloud sync.
 *
 * `de.js` is the same shape. Keys must stay in step between the two.
 */

export const ui = {
  nav: {
    features: "Features",
    security: "Security",
    pricing: "Pricing",
    faq: "FAQ",
    support: "Support",
    download: "Download",
    menu: "Menu",
    primary: "Primary",
    language: "Language",
  },
  footer: {
    product: "Product",
    help: "Help",
    legal: "Legal",
    blurb:
      "A private photo and file vault for iPhone and iPad. Encrypted on your device, with no Vaultic server holding it.",
    rights: "All rights reserved.",
    disclaimer:
      "Not affiliated with Apple Inc. Apple, the Apple logo, iPhone, Face ID and Touch ID are trademarks of Apple Inc. The free version shows one banner from Google Mobile Ads; your vault is never used for advertising.",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    support: "Support & FAQ",
    contact: "Contact",
    appStore: "App Store listing",
    imprint: "Imprint",
  },
  trustHeading: "Why people trust Vaultic",
  onThisPage: "On this page",
  skip: "Skip to content",
  lastUpdated: "Last updated",
  free: "Free",
  pro: "Pro",
  included: "Included",
  notIncluded: "Not included",
};

export const meta = {
  home: {
    title: "Private Photo Vault for iPhone & iPad — Vaultic",
    description:
      "Hide photos, videos and PDFs in an encrypted vault on your iPhone or iPad. AES-256-GCM on device, Face ID or a PIN, no account, no Vaultic server.",
  },
  privacy: {
    title: "Privacy Policy — Vaultic",
    description:
      "No Vaultic-operated vault server, no account, no analytics SDK of our own — and a plain list of every network path the app uses.",
  },
  support: {
    title: "Support & FAQ — Vaultic",
    description:
      "Answers about PINs, recovery keys, encrypted iCloud backup, device transfer and ads in the free version of Vaultic.",
  },
  terms: {
    title: "Terms of Use — Vaultic",
    description:
      "The terms for the Vaultic app and for this website: Apple's standard licence, subscriptions, and the limits of what the app can recover.",
  },
  imprint: {
    title: "Imprint — Vaultic",
    description: "Provider identification under §5 DDG.",
  },
  notFound: {
    title: "Page not found — Vaultic",
    description: "That page does not exist. Vaultic is a private photo and file vault for iPhone and iPad.",
  },
};

/* ── 404 ───────────────────────────────────────────────────────────────────── */

export const notFound = {
  code: "404",
  title: "That page isn't here.",
  lead:
    "The link may be old, or the address may have a typo. Everything below still works.",
  links: [
    { label: "Home", route: "/" },
    { label: "Support & FAQ", route: "/support" },
    { label: "Privacy Policy", route: "/privacy" },
    { label: "Terms of Use", route: "/terms" },
  ],
};

/* ── Hero ──────────────────────────────────────────────────────────────────── */

export const hero = {
  eyebrow: "Private photo vault for iPhone & iPad",
  title: "Your photos,\nlocked on your device.",
  lead:
    "Vaultic encrypts photos, videos and PDFs with AES-256-GCM before anything is written to disk. Unlock with Face ID or a PIN. No account, and no Vaultic server that holds your files.",
  primaryCta: "Download on the App Store",
  secondaryCta: "How it works",
  chips: ["AES-256-GCM on device", "Face ID or PIN", "No account", "Free to start"],
  deviceAlt:
    "Vaultic's lock screen on an iPhone, reading “Vault sealed · enter PIN” above a six-digit keypad",
  floaters: [
    { icon: "lock", label: "Vault sealed", note: "Locks when you leave" },
    { icon: "check", label: "SHA-256 verified", note: "Before originals go" },
  ],
};

/* ── Trust strip ───────────────────────────────────────────────────────────── */

export const pillars = [
  {
    icon: "shield",
    title: "Encrypted on your device",
    body:
      "Photos, videos, PDFs, filenames and thumbnails are sealed with AES-256-GCM before they reach disk.",
  },
  {
    icon: "key",
    title: "Your PIN holds the key",
    body:
      "The master key is wrapped by your PIN and kept in the iOS Keychain, marked for this device only.",
  },
  {
    icon: "globe",
    title: "No account, no vault server",
    body:
      "Nothing to sign up for. We run no backend that stores your vault, and ship no analytics SDK of our own.",
  },
];

/* ── Features ──────────────────────────────────────────────────────────────── */

export const features = {
  eyebrow: "Features",
  title: "A vault, not a second gallery.",
  lead: "While Vaultic is locked, your content stays encrypted.",
  items: [
    {
      icon: "lock",
      title: "AES-256-GCM encryption",
      body:
        "Apple's CryptoKit does the work. Each file gets its own random nonce, and a wrong PIN simply fails the authentication tag.",
    },
    {
      icon: "faceid",
      title: "Face ID, Touch ID or PIN",
      body:
        "Auto-lock closes the vault when you leave the app. Ten wrong PIN entries erase the key for good.",
    },
    {
      icon: "check",
      title: "Verified imports",
      body:
        "Each import is written, read back and SHA-256 checked before Vaultic offers to delete your original. “Keep in both” is preselected.",
    },
    {
      icon: "live",
      title: "Live Photos stay live",
      body:
        "Still, motion and sound are stored as one encrypted item, and go back to Photos as a real Live Photo.",
    },
    {
      icon: "album",
      title: "Albums, search, documents",
      body:
        "Albums, favourites, filename search and a PDF reader in the same vault. Two albums free, unlimited with Pro.",
    },
    {
      icon: "cloud",
      title: "Backup and device change",
      body:
        "Pro backs up a passphrase-sealed archive to your own iCloud, or sends your vault to a new device over your local network.",
    },
  ],
};

/* ── How it works ──────────────────────────────────────────────────────────── */

export const how = {
  eyebrow: "How it works",
  title: "Three steps. No account.",
  steps: [
    {
      title: "Set a PIN",
      body:
        "Four or six digits, plus Face ID if you want it. Your PIN derives the key and never leaves the device — we cannot see or reset it.",
    },
    {
      title: "Add your files",
      body:
        "Import from Photos or Files, or send anything over with the share sheet. Each file is encrypted before it reaches disk.",
    },
    {
      title: "Delete the originals",
      body:
        "Vaultic hash-checks its encrypted copy first, then offers to remove the originals from your photo library.",
    },
  ],
};

/* ── Free vs Pro ───────────────────────────────────────────────────────────── */

export const pricing = {
  eyebrow: "Free vs Pro",
  title: "The free version is a real vault.",
  lead:
    "Unlimited photos, videos and documents, full encryption and Face ID without paying anything. Pro adds backup, transfer and the power-user settings, and removes the ads.",
  rows: [
    { label: "Photos, videos and PDFs", free: "Unlimited", pro: "Unlimited" },
    { label: "AES-256-GCM encryption, Face ID or PIN", free: true, pro: true },
    { label: "Verified imports, Vault Health, recovery key", free: true, pro: true },
    { label: "Private browser and encrypted export", free: true, pro: true },
    { label: "Albums", free: "2", pro: "Unlimited + PIN per album" },
    { label: "Document import size", free: "500 MB", pro: "2 GB" },
    { label: "Encrypted iCloud backup", free: false, pro: "Last 10 versions" },
    { label: "Transfer to another device", free: false, pro: true },
    { label: "Custom auto-lock and panic gesture", free: false, pro: true },
    { label: "Ads", free: "One banner", pro: "None" },
  ],
  note:
    "Pro is a monthly or yearly subscription, or a one-time Lifetime purchase. Prices are shown in the App Store and billed by Apple. Restoring a backup is free forever, even after you cancel.",
  cta: "Start free on the App Store",
};

/* ── Security & network ────────────────────────────────────────────────────── */

export const security = {
  eyebrow: "Security & network",
  title: "The mechanism, in full.",
  lead:
    "The cryptography is Apple's own — CryptoKit and CommonCrypto. None of it asks you to trust us.",
  items: [
    "**AES-256-GCM per file**, each with its own random 96-bit nonce, stored as `nonce[12] || ciphertext || tag[16]`.",
    "**PBKDF2-HMAC-SHA256, 200,000 iterations** derives the key that wraps your master key.",
    "**The master key is never stored in the clear**, and lives in memory only while the vault is open.",
    "**Keychain, this device only** — it never syncs to iCloud Keychain and cannot be restored onto another device.",
    "**Ten wrong PINs delete the key.** The counter survives relaunches.",
    "**A privacy overlay** hides the interface in the App Switcher.",
  ],
  code: [
    { comment: "On-disk format for every encrypted blob" },
    { line: "nonce[12] || ciphertext || tag[16]" },
    { blank: true },
    { comment: "Master key derivation" },
    { line: "salt          ← SecRandomCopyBytes(16)" },
    { line: "wrapping_key  ← PBKDF2(PIN, salt, 200_000)" },
    { line: "wrapped       ← AES-GCM.seal(master_key, wrapping_key)" },
    { blank: true },
    { comment: "Keychain storage" },
    { line: "kSecAttrAccessible:  WhenUnlockedThisDeviceOnly" },
    { line: "kSecAttrSynchronizable: false" },
  ],

  networkTitle: "Every path out of the app",
  networkLead:
    "Vaultic is not an offline-only app, and we don't describe it as one. It reaches the network in five places — three when you ask, two on their own.",
  networkColumns: ["Path", "When", "Where it goes"],
  network: [
    { path: "Private browser", when: "When you browse", where: "The sites you visit, directly" },
    {
      path: "Purchases & Pro status",
      when: "Automatically, at launch",
      where: "Apple and RevenueCat",
    },
    { path: "Advertising", when: "Free version only", where: "Google Mobile Ads" },
    { path: "Encrypted iCloud backup", when: "Pro, if you enable it", where: "Your own iCloud Drive" },
    { path: "Device transfer", when: "Pro, when you run it", where: "A paired device, local network only" },
  ],
  networkAfter:
    "Your vault is encrypted on the device before any of these can touch it. Nothing from your vault is attached to an ad request or sent to RevenueCat. A build-phase script fails the build if a general-purpose networking API or a known analytics SDK appears in the source.",
  browserAlt:
    "Vaultic's private browser, stating that browsing data isn't saved and that websites and network providers can still see your activity",

  limitsTitle: "What Vaultic does not claim",
  limits: [
    "**The private browser is not anonymity.** It keeps no cookies, cache or history, but the sites you visit, your provider and your network still see your traffic.",
    "**An alternate icon does not hide the app.** Vaultic still appears under its own name in Settings and Search.",
    "**We cannot recover your vault.** There is no account and no copy on our side — write your recovery phrase down.",
  ],
};

/* ── FAQ ───────────────────────────────────────────────────────────────────── */

export const faq = {
  eyebrow: "FAQ",
  title: "Questions worth asking.",
  lead: "More answers on the [support page](/support).",
  items: [
    {
      q: "Do I need an account?",
      a: [
        "No. No sign-up, no email, no password. You set a PIN on first launch and that is the whole setup.",
        "The consequence matters: because there is no account, there is nothing for us to reset if you forget your PIN.",
      ],
    },
    {
      q: "What if I forget my PIN?",
      a: [
        "If you set up the optional 24-word recovery phrase, tap **Forgot PIN?** on the lock screen and you can set a new one straight away.",
        "Without that phrase there is no way back in. The vault is built so only the PIN holder can decrypt it, and that holds for us too.",
      ],
    },
    {
      q: "Are my photos sent to iCloud automatically?",
      a: [
        "No. Vault files live in Application Support, which iCloud does not back up automatically, and the app's database opts out of CloudKit.",
        "Pro adds an opt-in encrypted backup: the archive is sealed on your device and uploaded to your own iCloud Drive, so Apple only ever holds ciphertext.",
      ],
    },
    {
      q: "Does the free version show ads?",
      a: [
        "Yes, one banner from Google Mobile Ads, on the Vault and Documents screens only, never over the lock screen. Pro and Lifetime remove it and never start the ad SDK at all.",
        "Every ad request is bare: no keywords, no targeting and no identifier supplied by us. Your photos, documents, album names and browsing are never sent to Google.",
      ],
    },
    {
      q: "Can I move my vault to a new device?",
      a: [
        "Yes, two ways, both Pro. Device transfer sends the encrypted vault over your local network after both devices confirm a six-digit code, or you restore an encrypted iCloud backup. Restoring is free forever, even if Pro has lapsed.",
      ],
    },
    {
      q: "Which files can Vaultic store?",
      a: [
        "Photos, videos and PDF documents. Live Photos keep their motion and audio.",
        "Vaultic has no notes feature and no decoy vault, and it does not sync your vault between devices.",
      ],
    },
  ],
};

/* ── Final CTA ─────────────────────────────────────────────────────────────── */

export const cta = {
  title: "Put your private photos\nsomewhere private.",
  lead: "Free to download, and a complete vault before you pay anything.",
  note:
    "Requires iPhone or iPad. Free with in-app purchases. The free version shows one banner ad; Vaultic Pro removes it.",
  secondary: "Read the privacy policy",
};
