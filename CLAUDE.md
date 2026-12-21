# Love In Deed public website

Plain HTML and one stylesheet, no build step. Replaces the GoDaddy Website Builder site at loveindeedtyler.org. Separate from the volunteer portal.

- Host: GitHub Pages, free, from `main` in the `love-in-deed-tyler` organization. Every push to `main` goes live. Everything must stay at $0.
- The header and footer are repeated in every page. Change all of them together.
- Keep the file names: `/faq`, `/how-do-i-get-help` and `/donate` are addresses the old site used.
- Donations are on Zeffy. No merch link for now (the owner took it off 2026-12-20, none available). GitHub Pages can't receive forms, so contact is by phone and email.
- Say "Love In Deed", never "Love Indeed".
- Links between pages are relative, so the site works at a test address and at the real domain.
- Live at loveindeedtyler.org since 2026-12-20 (the `CNAME` file; DNS stays at GoDaddy: four A records to GitHub Pages and `www` to love-in-deed-tyler.github.io). Never touch the domain's email (MX, TXT) settings in GoDaddy.
- The owner is not a full-time engineer. Explain in plain language, and publish only when they say so.
- This repo is public. Keep the private commit email set in its git config, and never add personal details.
- Look (chosen 2026-12-17 from six mock-ups): modern and minimalist, black and white, photos first, Outfit font. Every button is gold with black words (the owner asked for this). Otherwise gold is only a small accent (logo line, thin underlines), never a background. The homepage mixes two mock-ups: full photo top and white food card, then soft gray rounded blocks. The portal keeps its own yellow look.
- After changing `style.css`, raise the number in `style.css?v=` on every page so phones load the new one.
- Volunteer page (`volunteer.html`, 2026-12-17) from the 2027 marketing plan handoff. Its Apply form (`apply.js`) sends applications to the volunteer portal's New volunteers page (no Google Form). The key in `apply.js` is the portal's publishable key, which is meant to be public. After sending, people go to `thank-you.html` (what's next: a call within 24 business hours, which schedules their training night on one of the next few Wednesdays (not the first of the month), 4 weeks, then every other Wednesday for 6 months), which shows Gabe's team photo `img/team.jpg`. Say "volunteer request", not "application", on screen. On the smallest phones (under 360 px) the menu drops Questions, which is also in the footer.

- Every page loads `site.js` (2026-12-17): sticky header (on the homepage it floats clear over the photo and turns white once you scroll), cards that tilt toward the mouse (`.tile`, `.photo`, never the form; mouse only), and sections that fade up as they scroll in. Both are skipped for people who turn off motion.
- Donate page (`donate.html`, `donate.js`, 2026-12-20): counters that count up, a "What your gift does" slider (monthly or one time, $10 to $1,000), and a goal bar, then the Zeffy button. Every Donate button on the site now opens this page instead of going straight to Zeffy. All numbers are at the top of `donate.js`. The counters are the real 2026 totals (Jan 1 to Dec 16, 47 Wednesdays; families = half the bags). The goal bar is taken off the page (owner, 2026-12-20: not until there is a fundraising plan); its code in `donate.js` only runs if `#goal` is in the page. The contact email on every page is gabe@loveindeedtyler.org. The slider math assumes $25 a month feeds one family (2 bags) every Wednesday.
