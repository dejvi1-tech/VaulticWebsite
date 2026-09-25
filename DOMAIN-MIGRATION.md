# Domain migration runbook

Everything to do once the custom domain is bought. Nothing here invents a
domain — replace `NEW-DOMAIN` with the real one when you have it.

The website side is one line. Most of this checklist is the things *outside*
this repository that also point at the old address.

---

## 0. Before you start

**The old address must keep working.** Every copy of the app already on a
phone links to `https://vaulticphoto.netlify.app/privacy` and `/support` from
Settings, and the live App Store listing points there too. Those builds cannot
be changed retroactively. The Netlify subdomain therefore stays alive and
redirects to the new domain — do not delete it, and do not delete the Netlify
site.

Verified state of this repo: the production origin appears **once**, at
`src/site.config.js` → `site.url`. A dry run replacing it moved all 10 absolute
URLs per page, all 48 sitemap URLs and the `robots.txt` sitemap line. Nothing
else in `src/`, `build.js` or `tools/` hardcodes the domain.

---

## 1. DNS and Netlify

1. Point the domain at Netlify (apex + `www`). Netlify DNS or an `ALIAS`/`A`
   record plus a `CNAME` for `www`, per Netlify's instructions for the registrar.
2. Netlify → **Domain management** → add the custom domain.
3. Set the new domain as the **primary domain**. This makes Netlify issue
   automatic `301`s from `*.netlify.app` to it, which is exactly what the
   already-shipped app builds need.
4. Wait for the Let's Encrypt certificate, then enable **Force HTTPS**.
5. Decide apex vs `www` and keep it consistent with step 2 — whichever is
   primary must match `site.url` exactly, including the absence of a trailing
   slash.

## 2. This repository

```
src/site.config.js     url: "https://NEW-DOMAIN"      ← the only edit
npm run build
git commit -am "Point the site at NEW-DOMAIN"
git push
```

`npm run build` refuses to run if the value is not an `https://` origin without
a trailing slash, so a typo fails locally instead of shipping.

If the host also changes, update `site.host` in the same file — the privacy
policy names the host because it unavoidably receives every visitor's IP
address, and that statement has to stay true.

## 3. Verify the deploy

```bash
curl -sI https://NEW-DOMAIN/ | head -3                     # 200, HTTPS
curl -sI https://vaulticphoto.netlify.app/privacy | head -3 # 301 → NEW-DOMAIN/privacy
curl -s https://NEW-DOMAIN/ | grep -o '<link rel="canonical"[^>]*>'
curl -s https://NEW-DOMAIN/robots.txt
curl -s https://NEW-DOMAIN/sitemap.xml | grep -c '<loc>'    # expect 8 (10 with an Imprint)
```

Then check by hand:

- [ ] `/`, `/privacy`, `/support`, `/terms` all 200
- [ ] `/de/`, `/de/privacy`, `/de/support`, `/de/terms` all 200
- [ ] `/privacy.html` 301s to `/privacy`
- [ ] a nonsense path returns the styled 404, and `/de/anything-wrong` returns
      the German 404
- [ ] `hreflang` on `/` lists `en`, `en-US`, `de`, `de-DE`, `x-default`, all on
      the new domain, and `/de/` lists the same set — reciprocity matters
- [ ] the Open Graph image resolves at `https://NEW-DOMAIN/assets/og.png`

## 4. App Store Connect

Update in **both** localisations — English (U.S.) and German — because they are
separate fields:

- [ ] Privacy Policy URL → `https://NEW-DOMAIN/privacy` (and `/de/privacy` for
      the German localisation)
- [ ] Support URL → `https://NEW-DOMAIN/support` (and `/de/support`)
- [ ] Marketing URL, if set → `https://NEW-DOMAIN/` (and `/de/`)

These are App Information fields; changing the Privacy Policy URL may require
the next version submission to take effect. Check in ASC before assuming it is
live.

## 5. The iOS app

`SecretVault/App/VaulticLinks.swift` holds:

```swift
private static let site = "https://vaulticphoto.netlify.app"
```

Change it to the new domain **in the next planned release** — there is no need
to ship a version just for this, because the Netlify redirect keeps the old
links working. Do not treat this as urgent, and do not bump a version for it.

## 6. AdMob

`app-ads.txt` is served from the site root and is crawled from the developer
website URL declared on the store listing. It is unchanged by this migration,
but after the domain switches:

- [ ] confirm `https://NEW-DOMAIN/app-ads.txt` returns the file unchanged
- [ ] check AdMob → **App settings → app-ads.txt** for the crawl status a few
      days later; it can take a week to re-verify

Do not edit `app-ads.txt` itself as part of this migration.

## 7. Search engines

- [ ] Google Search Console: add the new domain as a **Domain property**, which
      covers both `/` and `/de/` and both `www` and apex
- [ ] Submit `https://NEW-DOMAIN/sitemap.xml`
- [ ] Use the **Change of Address** tool only if the old Netlify subdomain was
      verified as its own property; otherwise the 301s are enough
- [ ] Bing Webmaster Tools: same two steps
- [ ] Watch **International Targeting** in Search Console for hreflang errors
      for a fortnight — that is where a broken `de-DE` pairing shows up

## 8. Social previews

Facebook, LinkedIn and X cache Open Graph data per URL. After the switch, run
the new URL through each platform's debugger once so the first share is not a
cached miss. Nothing in the markup needs changing.

## 9. Afterwards

- [ ] Leave the Netlify subdomain and its redirects in place indefinitely
- [ ] Update the URL in `README.md` and in the header of this file
- [ ] Re-run `npm run build` and confirm the working tree is clean afterwards,
      so the committed HTML matches what the source generates

---

## Not part of this migration

- Do not publish an Impressum until real operator data exists —
  `site.impressum` in `src/site.config.js`, see `README.md`.
- Do not add analytics as part of the move. If you want it later,
  `analyticsSnippet` in the config plus the CSP in `build.js`.
- Do not change the app's version, build number or any store listing text.
