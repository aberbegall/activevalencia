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
| `bike-tour.html`, `tapas.html`, `city-tour.html`, `horchata-tasting.html`, `street-art-walk.html` | One page per experience |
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

- `experience` is `bike`, `tapas`, `tour`, `horchata` or `art`. Free spots are `capacity - booked`, shown as free (3 or more), last spots (1-2) or full.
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

## Photo credits

Photos in `assets/img/` come from Wikimedia Commons and need the attribution shown in each page's caption:

| File | Author | Licence |
| --- | --- | --- |
| `bike-tour.jpg` | Pacopac | CC BY-SA 4.0 |
| `tapas.jpg` | Entrophia | CC BY 2.0 |
| `city-tour.jpg` | Mstyslav Chernov | CC BY-SA 4.0 |
| `horchata.jpg` | Juan Emilio Prades Bel | CC BY 4.0 |
| `street-art.jpg` | Derek Rankine | CC BY 2.0 |

Replace them with your own photos when you have them, and remove the caption credit if you do.
