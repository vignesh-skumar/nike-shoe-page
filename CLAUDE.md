# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this folder is

The Nike Pegasus 43 product page for a 375px-wide phone: a plan (`pegasus-43-page-plan.md`) and a Next.js app (App Router, TypeScript, Tailwind CSS v4) that builds it. The plan is the spec, so change it first and then the code.

## Commands

- `npm install`, then `npm run dev` serves http://localhost:3000. `.claude/launch.json` starts the same server for the app's preview.
- `npm run build` makes a production build and `npm run typecheck` runs TypeScript. There is no linter or test suite.
- Speed check: `npm run build && npm start`, then `npm run lighthouse` runs Lighthouse with the Web Platform Slow 4G Mobile Check Profile settings (`lighthouse.config.cjs`). `speed-budget.json` holds the three limits the launch check reads; it must keep exactly those keys, with values equal to or stricter than the profile's. The check finds five elements by `data-testid`: `size-grid`, `size-button`, `size-button-sold-out`, `main-photo` and `price`. Keep them.
- Development only: `/?delay=2500` slows the size list to show loading, `/?fail=1` forces the error state, and `/?now=2026-12-11` tests the page after launch.

## How the code maps to the plan

- `data/sizes.json` is a copy of the stock list. `lib/product.ts` reads the name, colorway, price and launch date from it once, and `/api/sizes` serves the sorted list.
- `app/page.tsx` lays out the parts in plan order. `components/Carousel.tsx` is the swipeable photo box (hero first). `components/Shop.tsx` is the other client component: it holds the sideways-scrolling size strip, the fixed Buy bar and the Notify me sheet, because they share the chosen size.
- Styling is Tailwind utility classes in the components; `app/globals.css` only holds the theme colors and two small custom utilities. Every part's height is the number in the plan (for example `h-[424px]`). The photo carousel is the exception: it is a 1:1 box, so its height follows the width (375px at 375 wide).
- No photos, ratings, reviews, tech specs or fit note exist yet, so those show as plain gray boxes.

## Where things live

- `pegasus-43-page-plan.md`: the page plan.
- `Nike Pegasus 43 product page plan.docx`: a Word copy of the plan, preceded by the original prompt and the requested changes.
- A [Google Doc](https://docs.google.com/document/d/1IziaWHJhRSlw8PzHj6O0ZuAPN9Zvn7AVvAvs8IZ92Cg/edit) with the same content as the Word copy.
- `~/Downloads/Pegasus 43 size and stock list.json` (outside this folder, copied to `data/sizes.json`): the source for sizes, stock status, price, colorway and launch date. It has one record per size, ordered by `display_order`. It has no photos, ratings, reviews, tech specs or fit note, so do not invent them.

The copies do not sync. After editing the markdown, say that the Word file and Google Doc are now out of date.

## Rules the plan must keep

- Part order: photo carousel (the hero is the first photo) with name, price and rating; size picker with a Buy bar fixed to the bottom; tech details; reviews.
- Every part has a set pixel height, a description of what the shopper sees, and a loading state, so late content moves nothing.
- The hero photo has a fixed aspect ratio, a placeholder color and the highest loading priority. The other carousel photos load as the shopper swipes.
- Body text is at least 16px.
- Size buttons are at least 48 × 48px with 8px gaps, in one row that scrolls sideways, each labelled like "M 8 / W 9.5".
- Sold out sizes keep the same size and look clearly disabled, but can be chosen: the Buy button then becomes "Notify me". Low stock sizes stay tappable. Buttons carry no status words: low stock is an orange dot and sold out is a crossed-out button.
- The Buy bar shows the chosen size before purchase.
- Selecting a size moves nothing.
- The plan ends with a table of part heights and the total.
- No placeholder sentences on the page. The fit note sits under the "Select size" heading once wording exists (`FIT_NOTE` in `lib/sizes.ts`); until then nothing shows.

## Changing a height

The same numbers appear in several places. Update all of them: the CSS, the part's heading, its row table, the "Height check" table (including every running total after that part), and the safe-area total written below that table. The total is now 1815px.
