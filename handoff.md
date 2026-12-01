# Handoff: OwnWheel website

_Last updated: 2026-12-02_

## The goal

A website for **OwnWheel**: private 1-on-1 driving lessons taught by **Ahnaf Akbar**, in the client's own car, starting at their gate in Gulshan, Banani, Mohakhali, Dhaka Cantonment or Dhanmondi.

- **Who it's for:** Bangladeshi office-goers who own a car but rely on a driver.
- **Selling point:** convenient timing. Clients pick the lesson time, and 5–7 AM is recommended because the roads are nearly empty.
- **How people book:** on WhatsApp. There is no backend.
- **What the owner wants:** the site must not look AI-made. It needs real photos and only true claims.

Live site: https://supanega-gif.github.io/drive-solo-dhaka/
Repo: github.com/supanega-gif/drive-solo-dhaka, on the `main` branch (also at `/storage/OwnWheel/drive-solo-dhaka` on the owner's computer).

## Where things stand

**Live and working:**
- **Home page:** hero, "why your own car" comparison, short safety section, mentor section, three price cards, FAQ.
- **Packages page** (`#/packages`): Trial Lesson ৳1,200, Core ৳15,000 (10 lessons), VIP ৳22,000 (15 lessons). Also shows the payment terms and the top-up (5 lessons for ৳6,500).
- **Safety page** (`#/safety`): a plain-language summary of the signed safety and liability agreement.
- **Language switch:** English by default, with a বাংলা switch in the header. The site remembers each visitor's choice.
- **Booking:** WhatsApp booking with pre-filled messages. Core and VIP open a short form (area, car, time) first.
- **Logo:** an OwnWheel wordmark where the O is a steering wheel, plus a matching browser-tab icon.
- **Deploys:** every push to `main` deploys automatically and succeeds.

**Still placeholders, waiting on the owner:**
- the hero photo (temporary illustration `public/hero-illustration.svg`; replace via `heroPhoto` in `site.ts`)
- the mentor photo, bio and client video
- testimonials (only add real ones)

## Files involved

| File | What it holds |
| --- | --- |
| `src/content/copy.ts` | Every word on the site, in English (`en`) and Bangla (`bn`) |
| `src/config/site.ts` | Prices, WhatsApp number, photo file names, video link, testimonials |
| `src/App.tsx` | Language, the page switch (`#/packages`, `#/safety`), booking form state |
| `src/pages/` | HomePage, PackagesPage, TermsPage (which sections each page shows) |
| `src/sections/` | One file per page section |
| `src/components/` | Header, Logo, BookingModal, StickyBookBar, ui (buttons, Section, Placeholder) |
| `src/index.css` | Colours and fonts (Archivo, plus Noto Sans Bengali for Bangla) |
| `public/` | Favicon. Photos go here. |
| `.github/workflows/deploy.yml` | GitHub Pages deploy, with separate build and deploy jobs |
| `README.md` | Developer guide: how to run it and where to edit things |
| `PRODUCT.md` | Business facts and claim rules: what's true and what must never be said |
| `DESIGN.md` | The visual system |

## What changed (most recent first)

**2026-12-02, Playwright check (320, 375 and 1280 px, English and Bangla, all pages):** fixed the brown, hard-to-read Core card on the home page; shared links like `/#faq` now land on their section; the menu highlight works after visiting another page; Bangla headings have room for vowel signs; phone links are at least 44px tall; link-preview text no longer says 6–8 AM; the logo is named "OwnWheel" for screen readers.

**2026-12-02, copy and flow:** recording wording matches the agreement (road camera always; inside video/sound allowed); driving-school claims softened; FAQ on damage and on the trial; Baridhara removed; repeated packages intro removed; sticky bar hides at the closing buttons; new "What happens after you message" section. Owner then answered: no refunds, rain goes ahead, some ride-alongs, women welcome, inside recording, and five teaching areas (see PRODUCT.md). Updated agreement written 2026-12-02: `/storage/OwnWheel/OwnWheel-Agreement.docx` (owner to copy into the Google Doc; get a lawyer to check it).

Earlier:

1. "Safety" in the menu now opens its own page with the full terms.
2. **Packages simplified:** plain names (Trial / Core / VIP), lesson counts and concrete features. "Diagnostic drive" is now "Trial lesson" everywhere.
3. **Every BRTA professional licence claim removed**, because the owner doesn't hold one yet. Trust now comes from the NID, the ordinary driving licence (added 2026-12-02) and the signed agreement.
4. Added the safety and liability page, summarised from the owner's agreement (a Google Doc).
5. **Lesson time:** "6–8 AM" replaced with "any time you choose, 5–7 AM recommended" throughout.
6. The hero map was replaced with a photo placeholder, and the line under the title was cut to one: "Learn to drive in your own car, at your own time."
7. **Code split:** the single 588-line `App.tsx` became pages, sections and components. Unused code was removed and a developer README was written.
8. The deploy workflow was fixed by splitting build and deploy into separate jobs.
9. Removed the "Route" section and the hero timeline and notes, to reduce clutter.
10. Added the packages page, the logo, the brand name OwnWheel, the Bangla switch and the mentor's real name.

## What failed, and why

- **The site still looked AI-made after two redesigns.** The cause was content, not code: no real photos, generic polished English, and no client voices. Real photos and real wording are needed; more design changes won't fix it.
- **The AI car image couldn't be generated:** Higgsfield said "Out of credits". The hero kept a placeholder instead. AI photos of people are against the site rules anyway.
- **Deploys failed three times in a row** with "No artifacts named github-pages". Uploading and deploying in the same job was racing. Fixed by moving to GitHub's standard separate build and deploy jobs.
- **Google Photos can't be reached:** there's no Google Photos connector, only Google Drive. Photos need to be downloaded into `photos/` or put in a Drive folder.
- **Graphify wasn't installed:** it maps large codebases to save tokens, which doesn't help a site of about 1,000 lines.
- **Playwright MCP needs Google Chrome**, which is not installed. Its bundled Chromium works through a plain Playwright script, or by adding `--browser chromium` / `--executable-path` to the MCP arguments.
- **Chrome extension quirks:** screenshots of the github.io site were blocked by Chrome's site permissions, and tab IDs sometimes changed between calls.

## Next step

1. **Photos (most important):** the owner shoots 10–15 phone photos in the early morning and puts them in `photos/`. Pick the best for:
   - the hero: set `heroPhoto` in `site.ts`; it's shown 5:4 and cropped
   - the mentor: set `mentorPhoto`; it's shown 4:5
   Show the owner the pick before publishing.
2. **Clear up contradictions (owner decides):** `DESIGN.md` still mentions 6–8 AM, and `.impeccable/surfaces/src-app-tsx.md` still lists a BRTA licence as proof; ignore both lines.
3. **Wording:** use the owner's real WhatsApp messages and the `copywriting` / `copy-editing` skills to make the text sound like Ahnaf. Get a native speaker to proofread the Bangla.
4. **Agreement:** owner replaces the Google Doc with the new file and fills in the NID and driving licence numbers.
5. **Later:**
   - buy a domain (e.g. ownwheel.com.bd)
   - make a 1200×630 link-preview image
   - check the site in the Facebook and Instagram in-app browsers

**Working rule:** commit and push every change to `main`; the owner wants every change on GitHub. Never claim a professional licence, a slot limit or invented testimonials.
