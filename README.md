# shusteradvisory.com

Public website for Shuster Advisory, served by GitHub Pages at
https://shusteradvisory.com (custom domain set by `CNAME`).

Public site only. Nothing from the venture wiki, the CRM, or any client or
patient information goes in this repo.

- `index.html`: the home page. No build step.
  Keep its `google-site-verification` tag: Google Search Console
  (matt@shusteradvisory.com) loses access to the site without it.
- `treatment-centers/index.html`, `small-businesses/index.html`: the example
  pages behind the home page's two doors. Treatment centers come first
  everywhere. The header and footer are repeated in these pages, `articles/`,
  `privacy/` and every article, so change them in all of them.
- `privacy/index.html`: the privacy page, linked from every footer and the guide's
  form. Update it in the same change that adds tracking, online booking, a form or
  any outside service.
- `articles/index.html`: the list behind the "Articles" menu item. Add each new
  article here, newest first, and to the sitemap.
- `articles/<topic>/index.html`: articles, also linked from the page they fit. Only
  the first paragraph of `referral-sources` is a true story; its sample center
  is invented and must stay labeled. In `group-attendance`, the sample table is
  invented and must stay labeled; the rest is true or advice worded as "could".
- `assets/site.css`, `assets/mail.js`, `assets/menu.js`: the styles, the email
  box and the phone menu those pages and the articles share. The guide has its own.
- Site rules: samples are labeled made-up, and nothing on the site says
  something hasn't been set up, built or tested.
- Every "Book a free intro call" button opens Matt's Google Calendar booking
  page (30-minute slots, set in the matt@shusteradvisory.com calendar). Email is
  the second option. No phone number goes on the site (Matt, 2027-01-01).
- Visitor counts: Cloudflare Web Analytics (Matt's Cloudflare account, no
  cookies). The snippet sits just before `</body>` on every page; add it to new ones.
- `robots.txt`, `sitemap.xml`: for search engines. Add new pages to the
  sitemap.
- `second-brain/index.html`: "Matt's Owner-Operator Second Brain Guide". This
  is the master source of that guide; there is no other copy. Its setup
  prompt sits in the page as a template and is shown after the form.
- `second-brain/intake.gs`: master copy of the Google Apps Script web app
  (in the matt@shusteradvisory.com Google account, project "Second brain
  intake") that emails each form submission to matt@shusteradvisory.com with
  the subject "[Second brain setup] <business>". To change it: edit here,
  paste into Apps Script, then Deploy > Manage deployments > edit > Version:
  New version. A new deployment changes the URL, which is set as `ENDPOINT`
  in the page's script, and breaks the form until updated.
- `second-brain/rules.json`: extra words the Google version of the second brain
  screens for. Every center's script reads it once a night. Public: general names
  and phrases only, never anything from a client, center or call. Only add
  entries, raise `version` by 1 each time, and run
  `ops/gemini-move/screen-test/check-rules-file.js` in cuepri-workspace first:
  the scripts refuse a file that drops an entry. `pause: true` pauses filing at
  every center.
- Form answers are emailed only. They are never stored in this repo.
- `assets/`: logo and icon files are copies of `brand/` in the private
  consultant-workspace repo, which is the master. Don't edit them here;
  re-copy when the master changes.
- `assets/share-card.png`: the link-preview image (master in `brand/`). It
  carries the home page headline, so remake it if the headline changes.
- `assets/matt-shuster.jpg`: the headshot, resized from
  `brand/matt-shuster-headshot.jpg` (master).
- `assets/shuster-logo.png`, `assets/shuster-logo-email.png` and
  `assets/shuster-icon-email.png` are not used by
  the page; they are hosted so tools
  that take an image URL (Gmail signature) can link to it.
