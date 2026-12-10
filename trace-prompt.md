# Slow 4G phone trace prompt

This is the prompt I gave Claude Code to trace the Pegasus 43 page on a slow phone. The phone, network and CPU values come from the Web Platform Slow 4G Mobile Check Profile, so the trace measures the same thing as the launch check.

## The prompt

> Using Chrome DevTools MCP, open my production build at http://localhost:3000. Set the viewport to 375 × 812 CSS px at 3x pixel density with mobile on. Throttle to Slow 4G (150 ms round trip, 1638.4 Kbps) with a 4x CPU slowdown. Record a performance trace from a fresh load until the page is fully loaded, then scroll down once. Tell me in plain English whether the size grid (`[data-testid="size-grid"]`) moved at all and by how many pixels. List any layout shifts and what caused them, such as the main photo, the price or a font. Give me the largest content element, any long tasks over 50 ms and what's behind them, and the frame rate while scrolling.

## What counts as the grid moving

- The check reads the top edge of `[data-testid="size-grid"]`, in CSS px, from first paint until the page is fully loaded.
- Any change in that position is movement. `speed-budget.json` allows 0px, so even 1px fails.
- The trace runs against the production build (`npm run build && npm start`), not the dev server. The profile says not to judge the grid from a desktop trace or an unthrottled trace.

## How it was run

Chrome DevTools MCP was not yet loaded in the session when the trace was recorded. Claude Code recorded it by driving Chrome through the same DevTools protocol, with the profile's values:

- Viewport 375 × 812, 3x pixel density, mobile and touch on.
- Network latency 562.5 ms, download 1474.56 Kbps and upload 675 Kbps. These are the profile's DevTools values for Slow 4G.
- 4x CPU slowdown, and the browser cache turned off.

Lighthouse was run separately with `npm run lighthouse`, which uses `lighthouse.config.cjs`, a copy of the profile's settings.

## Results

| Measure | First trace | After fixes |
|---|---|---|
| Size grid top edge | 591px the whole load, 0px movement | 591px the whole load, 0px movement |
| Layout shifts | 2 small ones below the grid: Reviews block (0.036), Buy button text (0.0005) | None |
| Largest content element | Shoe name (`h1`), because no real photo exists yet | Same |
| Long tasks over 50 ms | 176, 128 and 65 ms (page scripts) | 97, 92 and 65 ms |
| Frame rate while scrolling | 60 fps | 60 fps |
| Lighthouse score (3 runs) | not measured | 100, 100, 100 |

Nothing pushed the size grid down. The main photo has a fixed square box, the price arrives with the page's first HTML, and the page downloads no font files. The sizes fill a fixed 48px row that starts with 26 same-size gray blocks.

The two fixes were for shifts below the grid:

- **Reviews:** the block now keeps the same elements while loading and after, instead of swapping them.
- **Buy button:** all its labels now share one spot, and only the current label is visible.
