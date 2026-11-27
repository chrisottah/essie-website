# Essie Rewane — website prototype

Clickable front-end prototype for the personal-brand site, UK book store and private reader workbook.
**No backend yet**: all data is mock content saved in the browser (localStorage).

## Run
```bash
npm install
npm run dev      # http://localhost:3000
```

## Demo
Use the floating **Prototype** button (bottom right) to view the site as Visitor / Reader / Admin, open the mock email inbox, or reset data.
- Buy a book at `/books/autism-self-help-guide` → checkout → workbook unlocks automatically.
- Demo access codes (`/redeem-code`): `ESSIE-DEMO-7K2M-9QXA` (valid), `ESSIE-USED-4HN8-2LPB`, `ESSIE-OLDX-5TR3-8WCD`.
- Admin cannot open readers' workbooks (try `/my-workbook` as admin). Analytics suppress groups under 10.

## Structure
- `src/lib/store.tsx` — **the mock data layer**. Replace each action with real API/Prisma calls later; components stay unchanged.
- `src/lib/content/workbook.ts` — 15 chapters + activity schema (text, checklist, 1–5 scales, repeatable ABC/milestone records…).
- `src/components/ActivityRenderer.tsx` — configurable activity engine.
- Routes follow the specification: public, `(reader)/my-workbook`, `admin`.

## Content status
Chapters/activity titles come from the supplied manuscript. Fully built: Ch 1 (A1), 2 (A1), 3 (checklists, stress questionnaire), 7, 8 (ABC), 9, 15 (milestone log). Others are marked *prototype structure*. Chapter 13 has no activities in the manuscript. Titles ending "…" were truncated in the source. Prices, copy and imagery are placeholders.

## Next steps
Add Postgres + Prisma, Auth.js, Stripe webhooks, Resend, CMS — per the specification.
