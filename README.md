# OwnWheel website

Landing page for OwnWheel: private 1-on-1 driving lessons in the client's own car, Gulshan and Banani, Dhaka.
Bookings happen on WhatsApp; there is no backend.

Live: https://supanega-gif.github.io/drive-solo-dhaka/

## Run it

```bash
npm install
npm run dev      # http://localhost:5173/drive-solo-dhaka/
npm run build    # type-check + production build into dist/
npm run lint
```

Pushing to `main` deploys to GitHub Pages (`.github/workflows/deploy.yml`).
If a deploy fails with "No artifacts named github-pages", start a fresh run: `gh workflow run deploy.yml`.

## Where things are

| You want to change...              | Edit                                   |
| ---------------------------------- | -------------------------------------- |
| Any text (English and Bangla)      | `src/content/copy.ts`                  |
| Prices, WhatsApp number, links     | `src/config/site.ts`                   |
| Mentor photo                       | put it in `public/`, set `mentorPhoto` in `site.ts` |
| Colours and fonts                  | `src/index.css` (`@theme` block)       |
| A section's layout                 | `src/sections/<Name>.tsx`              |
| Section order on the home page     | `src/pages/HomePage.tsx`               |

```
src/
  App.tsx            app shell: language, page switch (#/packages), booking form state
  i18n.ts            useLang() hook: gives every component the current language's text as `c`
  config/site.ts     business settings
  content/copy.ts    all words, en + bn (TypeScript errors if a Bangla key is missing)
  pages/             HomePage, PackagesPage: which sections each page shows
  sections/          one file per page section
  components/        shared pieces: Header, Logo, BookingModal, StickyBookBar, GulshanMap, ui (buttons, Section)
```

## Conventions

- Stack: Vite, React 19, TypeScript, Tailwind CSS v4, lucide-react icons.
- Styling is Tailwind classes only. Colour names (`ink`, `haze`, `dawn`, `route`, ...) come from `src/index.css`.
- Never hard-code visible text in a component: add it to both `en` and `bn` in `copy.ts`.
- Use `tk(lang, amount)` for prices and `num(lang, value)` for numbers so Bangla shows Bangla digits.
- The Bangla text needs a native speaker's proofread.
- Only state true claims (see `PRODUCT.md`). No invented testimonials or stock/AI photos of people.
- `DESIGN.md` describes the visual system.
