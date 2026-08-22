# Kwamcha's Trials

A static GitHub Pages event hub for roleplay trials hosted by Ta'Akaix'Kwamcha K'lax.

## Publish an event

Event content lives at the top of `script.js`. For a new event:

1. Duplicate one event object and update its briefing, timings, and rules.
2. In Google Forms, choose **Send**, copy the public responder link, and paste it into `formUrl`.
3. Set `status` to `"open"` and `statusLabel` to `"RSVP open"`.
4. Commit and push the files. GitHub Pages will publish the change.

Set `status` back to `"closed"` when registration ends. The event remains in the archive, but its RSVP button becomes unavailable.

## Google Forms

The website sends participants to Google Forms in a new tab. It does not collect, process, or store responses itself. Form questions, response limits, confirmation messages, and linked Google Sheets are managed from Google Forms.
