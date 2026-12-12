# ActiveValencia website

A small static site (plain HTML, CSS and a little JavaScript) for activevalencia.com: bike tours, tapas and city centre tours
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
| `bike-tour.html`, `tapas.html`, `city-tour.html`, `padel.html`, `surf.html`, `street-art-walk.html` | One page per experience |
| `how-it-works.html` | Who does what |
| `calendar.html`, `assets/calendar.js` | Public availability calendar (counts only, no names) |
| `tools/calculator.html` | Break-even calculator for planning. Not linked from the site menu, `noindex`, but public to anyone with the URL. Illustrative numbers only. |
| `data/sessions.json` | The sessions the calendar shows. **Edit this file to update availability.** |
| `contact.html` | Enquiry form |
| `cancel.html` | Cancellation / change form, emailed like the enquiry form. Link it in confirmation messages, pre-filled: `cancel.html?experience=bike&date=2026-12-20` |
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
4. **Real content:** replace the generic wording with the real partner operators, bars and tour guides, real photos, and the
   real duration and price information once the partners are agreed. Nothing on the site names a partner or a price yet.
5. **Business model check:** the whole site says the visitor books and pays the venue directly and that the site takes no
   payments. If that changes (she collects money or sells packages), the wording and the legal setup must change too.
   Confirm with Turisme Comunitat Valenciana or a gestor before taking payments.
6. **Domain and hosting:** buy the domain, then deploy the folder to any static host (Cloudflare Pages, Netlify, GitHub
   Pages). The legal pages stay `noindex` on purpose.
7. **Search:** every page currently has `<meta name="robots" content="noindex">` so the demo is not listed on Google. Remove it from all pages at launch, then add a `sitemap.xml` and `robots.txt` once the domain is final, and create a Google Business Profile.
8. **Languages:** the site is English only. A Spanish version can be added as copies of the pages under `/es/`.

## Updating the availability calendar

`data/sessions.json` lists the sessions. One entry per session:

```json
{ "date": "2026-12-19", "time": "18:30", "experience": "bike", "title": "Social bike ride", "capacity": 8, "booked": 5 }
```

- `experience` is `bike`, `tapas`, `tour`, `padel`, `surf` or `art`. Free spots are `capacity - booked`, shown as free (3 or more), last spots (1-2) or full.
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

## Illustrations

The experience pictures in `assets/img/` are original caricature-style SVGs drawn for this site, so they need no attribution.

## Gallery photo credits

The photos in `assets/img/gallery/` are from Wikimedia Commons under Creative Commons licences. Each page's caption credits the author and licence, and those credits must stay. If you replace a photo with your own, remove its caption credit and its line here.

| File | Author | Licence | Source |
| --- | --- | --- | --- |
| `gallery/bike-1.jpg` | Pacopac | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:2019_09_25_Turistes_en_bicicleta_al_Jard%C3%AD_del_T%C3%BAria_de_Val%C3%A8ncia_02.jpg) |
| `gallery/bike-2.jpg` | Pacopac | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:2019_04_11_Ciclistes_al_carril_bici_al_Jard%C3%AD_del_T%C3%BAria_03.jpg) |
| `gallery/bike-3.jpg` | Pacopac | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:2017_03_19_Turistes_amb_bici_visitant_la_Falla_Na_Jordana.jpg) |
| `gallery/tapas-1.jpg` | Entrophia | CC BY 2.0 | [Commons](https://commons.wikimedia.org/wiki/File:Restaurante_Bar_Caf%C3%A9_Par%C3%ADs_-_Tapas_1.jpg) |
| `gallery/tapas-2.jpg` | Grey World | CC BY 2.0 | [Commons](https://commons.wikimedia.org/wiki/File:Bar_tapas_in_Murcia_-_6305833578.jpg) |
| `gallery/tapas-3.jpg` | Tamorlan | CC BY 3.0 | [Commons](https://commons.wikimedia.org/wiki/File:Patatas_Bravas_-_Valencia_-2011.JPG) |
| `gallery/tour-1.jpg` | Mstyslav Chernov | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Valencia_Cathedral_seen_from_Plaza_de_la_Virgen_(Virgin)._Valencia,_Spain,_Southwestern_Europe._September_28,_2014.jpg) |
| `gallery/tour-2.jpg` | Diego Delso | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Puerta_de_los_Serranos,_Valencia,_Espa%C3%B1a,_2014-06-30,_DD_86.JPG) |
| `gallery/tour-3.jpg` | Diego Delso | CC BY-SA 3.0 | [Commons](https://commons.wikimedia.org/wiki/File:Mercado_Central,_Valencia,_Espa%C3%B1a,_2014-06-30,_DD_117.JPG) |
| `gallery/padel-1.jpg` | Nenad Stojković | CC BY 2.0 | [Commons](https://commons.wikimedia.org/wiki/File:Multiple_Paddle_tennis_players_engage_in_a_lively_match_on_blue_courts_surrounded_by_lush_greenery.jpg) |
| `gallery/padel-2.jpg` | Pitxiquin | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Pista_de_p%C3%A0del_a_la_pla%C3%A7a_mercadal_05.jpg) |
| `gallery/surf-1.jpg` | Martin Cox | CC BY 2.0 | [Commons](https://commons.wikimedia.org/wiki/File:Platja_dels_Terrers_(36857416706).jpg) |
| `gallery/surf-2.jpg` | Michael Elleray | CC BY 2.0 | [Commons](https://commons.wikimedia.org/wiki/File:Surfin_(5461861930).jpg) |
| `gallery/surf-3.jpg` | GerritR | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Surfer_in_Peguera.jpg) |
| `gallery/art-1.jpg` | Derek Rankine | CC BY 2.0 | [Commons](https://commons.wikimedia.org/wiki/File:Carmen_Street_Art_(48711830931).jpg) |
| `gallery/art-2.jpg` | Derek Rankine | CC BY 2.0 | [Commons](https://commons.wikimedia.org/wiki/File:Carmen_Street_Art_(48711978312).jpg) |
| `gallery/art-3.jpg` | Coentor | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Mural_del_carrer_de_Cadis_(Agost_15)_-_01.jpg) |
