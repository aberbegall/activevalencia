# Operating routine

No activity is confirmed until the venue confirms it has room. The routine is built around that rule.

## Status flow for every request

New → Asked venue → Venue confirmed (or Venue declined → Offered alternative) → Confirmed to guest → Completed

Other end states: Cancelled by guest, Cancelled by venue, No-show, Lost (no answer from the guest or the venue).

## Service levels the website promises

| When | What | By when |
|---|---|---|
| A request arrives | Reply to the guest, and ask the venue (template 1) | Same working day, and always within one working day |
| Venue has not answered | Chase once | After 24 hours |
| Venue still silent | Tell the guest and offer an alternative (template 3), mark the request Lost if the guest gives up | After 48 hours |
| Venue confirms | Tell the guest (template 2), update the availability sheet | Same day |
| A guest cancels | Confirm to the guest (template 4), tell the venue (template 5), update the availability sheet | Same working day |
| Day before a session | Reminder (template 6) | The day before |
| After a session | Feedback request (template 7), mark Completed | Next day |

## Daily

1. Check the inbox **and the spam folder** for new requests and cancellations (the form emails arrive with the subjects
   "ActiveValencia visit request" and "CANCELLATION request - ActiveValencia").
2. Add each new request to the requests sheet.
3. Work through every row whose **Next action due** is today or earlier.

## Weekly

- Update the public availability sheet so the calendar matches what the venues have confirmed.
- Remove sessions in the past and add the next few weeks.
- Look for requests stuck in a status for more than two days.

## Monthly

- Send each venue the commission reconciliation (template 8) and mark **Commission received** when paid.
- Review: requests received, confirmed, cancelled, lost, and commission earned. These numbers decide whether the idea works.

## Personal data

- The requests sheet holds guests' names and emails: keep it **private**, not shared and not published.
- The public availability sheet holds only dates, titles and counts. Never put names or emails in it.
- Delete guest rows 12 months after the session, and say so in the privacy notice (it has a retention placeholder).
- Share with a venue only what it needs (first name, group size, dietary needs).

## Sheets setup

1. **Requests (private).** In Google Sheets: File → Import → Upload `requests-sheet-template.csv`. Delete the two SAMPLE rows.
   Add drop-down lists (Data → Data validation) for **Status**, **Experience**, **Venue answer** (Yes / No / Alternative)
   and **Commission received** (Yes / No / Partly). Freeze the top row. Add conditional formatting so overdue
   **Next action due** dates turn red.
2. **Availability (public).** Import `availability-sheet-template.csv` into a separate sheet. This one will later feed the website.
   `experience` must be `bike`, `tapas`, `tour`, `padel`, `surf` or `art`, dates are `YYYY-MM-DD`, and `booked` means places the venue has confirmed.
