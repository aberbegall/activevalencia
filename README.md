# ActiveValencia website

A small static site (plain HTML, CSS and a little JavaScript) for activevalencia.com: social events for Valencia's international
community: Padel Social (with drinks), tapas tours, sunset boat trips and surf lessons. No build step, no dependencies, no cookies. Visit statistics use cookie-free Cloudflare Web Analytics (see below).

## Preview it

```bash
cd activevalencia
python3 -m http.server 8080      # then open http://localhost:8080
```

## Files

| File | What it is |
|---|---|
| `index.html` | Home page |
| `padel.html`, `tapas.html`, `boat-trips.html`, `surf.html` | One page per experience. Every page repeats the same header and footer, so a menu change must be made in each page. |
| `how-it-works.html` | Who does what |
| `calendar.html`, `assets/calendar.js` | Public availability calendar (counts only, no names) |
| `tools/calculator.html` | Break-even calculator for planning. Not linked from the site menu, `noindex`, but public to anyone with the URL. Illustrative numbers only. |
| `data/sessions.json` | The sessions the calendar shows. **Edit this file to update availability.** |
| `contact.html` | Enquiry form |
| `cancel.html` | Cancellation / change form, emailed like the enquiry form. Link it in confirmation messages, pre-filled: `cancel.html?experience=boat&date=2026-12-20` |
| `legal-notice.html`, `privacy.html` | **Draft templates**, must be reviewed before launch |
| `assets/style.css` | All the styling. Colours are the variables at the top. |
| `assets/site.js` | Menu, scroll effects and the enquiry form |

## Before going live

1. **Business details:** fill in every `[BRACKETED]` item in `legal-notice.html` and `privacy.html`, then have a gestor or
   lawyer review them. Remove the red "DRAFT" boxes.
2. **Email:** `hello@activevalencia.com` is a placeholder. Search for it and replace it with the real address.
3. **Contact form:** it posts to FormSubmit (formsubmit.co), which emails each request to the address in the form's
   `action` in `contact.html`. FormSubmit asks the owner of that address to confirm it once, by email, on the first
   request. The address is visible in the page source; to hide it, activate the form, then replace the address in the
   `action` with the random alias FormSubmit emails you. Change the recipient by editing the `action` and `data-email`.
4. **Real content:** replace the generic wording with the real partner boat companies, padel clubs, surf schools and bars, your own photos, and the
   real duration once the partners are agreed. Nothing on the site names a partner yet.
   **Prices** shown are estimated "from" prices per person, not partner quotes: Padel Social €15, Tapas Tour €45,
   Sunset Boat Trip €45, Surf lesson €35. They appear on the home cards, the home search box and each experience page
   (hero badge and the essentials box). Replace them with the agreed prices in all those places.
5. **Business model check:** the whole site says the visitor books and pays the venue directly and that the site takes no
   payments. If that changes (she collects money or sells packages), the wording and the legal setup must change too.
   Confirm with Turisme Comunitat Valenciana or a gestor before taking payments.
6. **Domain and hosting:** buy the domain, then deploy the folder to any static host (Cloudflare Pages, Netlify, GitHub
   Pages). The legal pages stay `noindex` on purpose.
9. **Team wording:** the site talks about "our team" and describes planning, partnerships and guest-care roles. Keep
   every claim true as the business grows: do not add staff numbers, guest counts, reviews or partner names that are not real,
   because misleading claims to consumers are illegal in Spain and the EU.
7. **Search:** every page currently has `<meta name="robots" content="noindex">` so the demo is not listed on Google. Remove it from all pages at launch, then add a `sitemap.xml` and `robots.txt` once the domain is final, and create a Google Business Profile.
8. **Languages:** the site is English only. A Spanish version can be added as copies of the pages under `/es/`.

## Updating the availability calendar

`data/sessions.json` lists the sessions. One entry per session:

```json
{ "date": "2026-12-19", "time": "18:30", "experience": "boat", "title": "Sunset sail from La Marina", "capacity": 10, "booked": 5 }
```

- `experience` is `padel`, `tapas`, `boat` or `surf`. Free spots are `capacity - booked`, shown as free (3 or more), last spots (1-2) or full.
- Replace the sample `inDays` entries with real `date` values, and delete the `"sample": true` line, otherwise the page says it shows examples.
- **The file is public.** Never put names or contact details in it: only counts.
- Spots are updated by hand, so they can go stale. If two people request the last spot, whoever confirms first gets it.
  An automatic count needs a booking tool (for example Cal.com, Bokun or Regiondo) or a Google Sheet feeding the page.
- **Business model:** a calendar of dated sessions with limited spots means she organises group sessions, not only
  recommends venues. That is closer to Model B (see step 5 above), so check the registration and insurance position
  with Turisme Comunitat Valenciana or a gestor before offering fixed sessions to the public.

## Confirmation email with a cancel link

The request form (`contact.html`) has a hidden `_autoresponse` field. FormSubmit emails that text to the guest's
address, so every guest gets a confirmation with a link to `cancel.html`. The link is the full GitHub Pages address
and is the same for every guest (FormSubmit cannot fill in the guest's activity or date). When the real domain is
live, change the address in that field. The cancel form itself only sends a "CANCELLATION request" email when a
guest submits it.

## How a request becomes a booking

No activity is confirmed until the venue confirms it has room. The flow is: guest requests, ActiveValencia asks the venue,
the venue confirms, ActiveValencia confirms to the guest, and the guest books and pays the venue. The calendar's spot
counts are therefore indicative only. The site, the confirmation email and the calendar note all say this.

## Visitor statistics

GitHub Pages has no visitor logs, so the site uses Cloudflare Web Analytics (free, no cookies, no consent banner needed).
It shows visits and page views per page, country, device type, browser, OS and referrer, but not individual IP addresses.
To switch it on, add the site in Cloudflare > Analytics & Logs > Web Analytics (hostname `aberbegall.github.io`, or your
own domain later), choose the manual JavaScript snippet, copy the `token` value, and paste it into
`CF_ANALYTICS_TOKEN` at the top of `assets/site.js`. The stats appear in the same Cloudflare page.

## Photo credits

Every photo in `assets/img/hero/` and `assets/img/gallery/` is from Wikimedia Commons, was taken in Valencia or its metro area, and is under a Creative Commons licence. Each
page credits the author and licence next to the photo (hero credits sit in the bottom corner of the hero), and those
credits must stay. When you replace a photo with your own, remove its credit and its line here. Your own photos of real
events (people playing, eating, sailing together) will sell the social side far better than these.

| File | Author | Licence | Source |
| --- | --- | --- | --- |
| `hero/hero-boat.jpg` | Dorieo | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Atardecer_en_la_Albufera_01.jpg) |
| `hero/hero-home.jpg` | Boris Dzhingarov | CC BY 2.0 | [Commons](https://commons.wikimedia.org/wiki/File:Malvarrosa_Beach%2C_Valencia%2C_Spain_%2830407979126%29.jpg) |
| `hero/hero-padel.jpg` | 19Tarrestnom65 | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Polideportivo_municipal_Antonio_Samaranch%2C_Valencia_04.jpg) |
| `hero/hero-surf.jpg` | Joanbanjo | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Diumenge_a_la_Patacona%2C_Alboraia.jpg) |
| `hero/hero-tapas.jpg` | Enric | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:120_Bar_El_Kiosko%2C_c._dels_Drets_38_-_pl._Doctor_Collado_%28Val%C3%A8ncia%29%2C_interior.jpg) |
| `hero/hero-team.jpg` | Diego Delso | CC BY-SA 3.0 | [Commons](https://commons.wikimedia.org/wiki/File:Plaza_de_la_Virgen,_Valencia,_Espa%C3%B1a,_2014-06-30,_DD_163.JPG) |
| `gallery/boat-1.jpg` | Falk2 | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:L04_406_Valencia,_Hafeneinfahrt_Nord.jpg) |
| `gallery/boat-3.jpg` | rafa_castillo (Flickr) | CC BY-SA 2.0 | [Commons](https://commons.wikimedia.org/wiki/File:Albufera_Sailboat.jpg) |
| `gallery/padel-1.jpg` | 19Tarrestnom65 | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Polideportivo_municipal_Antonio_Samaranch%2C_Valencia_03.jpg) |
| `gallery/padel-2.jpg` | Joanbanjo | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Terrassa_d%27un_bar_amb_Val%C3%A8ncia_al_fons.JPG) |
| `gallery/padel-3.jpg` | Enric | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:087_Pla%C3%A7a_Redona_%28Val%C3%A8ncia%29%2C_detall.jpg) |
| `gallery/surf-2.jpg` | Macondo | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Platja_de_la_Patacona_amb_pluja-2.jpg) |
| `gallery/surf-3.jpg` | Alexkom000 | CC BY 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:2026-11-29_Sunset_at_Playa_de_Las_Arenas_1.jpg) |
| `gallery/tapas-1.jpg` | Coentor | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Plat_de_Tellines.jpg) |
| `gallery/tapas-2.jpg` | 19Tarrestnom65 | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Croquetas_de_garbanzo%2C_Restaurante_El_Refugio%2C_Valencia.jpg) |
| `gallery/tapas-3.jpg` | Francesc Fort | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:El_Rastro_bar_-_2.jpg) |
