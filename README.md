# ActiveValencia website

A small static site (plain HTML, CSS and a little JavaScript) for activevalencia.com: padel, tapas and wine
experiences in Valencia. No build step, no dependencies, no cookies, no analytics.

## Preview it

```bash
cd activevalencia
python3 -m http.server 8080      # then open http://localhost:8080
```

## Files

| File | What it is |
|---|---|
| `index.html` | Home page |
| `padel.html`, `tapas.html`, `wine.html` | One page per experience |
| `how-it-works.html` | Who does what |
| `contact.html` | Enquiry form |
| `legal-notice.html`, `privacy.html` | **Draft templates**, must be reviewed before launch |
| `assets/style.css` | All the styling. Colours are the variables at the top. |
| `assets/site.js` | Menu, scroll effects and the enquiry form |

## Before going live

1. **Business details:** fill in every `[BRACKETED]` item in `legal-notice.html` and `privacy.html`, then have a gestor or
   lawyer review them. Remove the red "DRAFT" boxes.
2. **Email:** `hello@activevalencia.com` is a placeholder. Search for it and replace it with the real address.
3. **Contact form:** it currently opens the visitor's email app. To receive requests directly, create a free form
   endpoint (for example Formspree), replace `YOUR_FORM_ID` in the `action` of the form in `contact.html`, and name the
   service in `privacy.html`.
4. **Real content:** replace the generic wording with the real partner clubs, bars and wineries, real photos, and the
   real duration and price information once the partners are agreed. Nothing on the site names a partner or a price yet.
5. **Business model check:** the whole site says the visitor books and pays the venue directly and that the site takes no
   payments. If that changes (she collects money or sells packages), the wording and the legal setup must change too.
   Confirm with Turisme Comunitat Valenciana or a gestor before taking payments.
6. **Domain and hosting:** buy the domain, then deploy the folder to any static host (Cloudflare Pages, Netlify, GitHub
   Pages). The legal pages stay `noindex` on purpose.
7. **Search:** every page currently has `<meta name="robots" content="noindex">` so the demo is not listed on Google. Remove it from all pages at launch, then add a `sitemap.xml` and `robots.txt` once the domain is final, and create a Google Business Profile.
8. **Languages:** the site is English only. A Spanish version can be added as copies of the pages under `/es/`.
