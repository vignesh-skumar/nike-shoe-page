# Nike Pegasus 43: phone product page plan (375px wide)

Product: Nike Pegasus 43, Black/White-Volt, $140.00, style HV7521-001. Launch date: December 10, 2026.

Parts, top to bottom: (1) photo carousel with the name, price and rating below it; (2) size picker with the Buy bar fixed to the bottom; (3) tech details; (4) reviews. The "More photos" part is now inside the carousel at the top.

## Page-wide rules

- **Width:** 375px, with 16px side margins for text and controls (343px of content). The carousel runs the full 375px, and the size strip scrolls edge to edge.
- **Text:** all text is at least 16px. Body text is 16px on a 24px line. Section headings are 20px on a 28px line.
- **Heights:** every part has its height reserved before any content arrives. Loading, loaded, empty and error states all use the same box.
- **Text limits:** text that could run long is cut off with "…" at the line count given for it.
- **Placeholder color:** #F5F5F5 for photo boxes and loading blocks. Loading blocks do not change size when real content replaces them.
- **Failures:** if a part fails to load, its box stays the same height and shows a short message with a "Try again" button.

## 1A. Photo carousel: 375px

**Shopper sees:** one photo at a time in a 375 × 375px box, with 5 photos in this order: side view (the hero), top view, sole, heel, on foot.

- Fixed aspect ratio of 1:1 and placeholder color #F5F5F5 on every photo.
- Swiping sideways moves one photo at a time and snaps in place. Next to a mouse or keyboard, the arrow keys move it once the carousel is focused.
- A counter such as "1 / 5" sits on the photo at the bottom right, in a pill 32px tall with 16px text. It sits on top of the photo, so the box does not change.
- The side view has the highest loading priority on the page. It is requested immediately and is never lazy loaded.
- The other 4 photos load as the shopper swipes: a photo starts loading when it is one swipe away.
- Each photo fits inside the box without cropping the shoe.

**While loading:** a plain #F5F5F5 square with the counter already showing. Photos that have not loaded yet show the same square.

## 1B. Name, price and rating: 152px

| Row | Height | Content |
|---|---|---|
| Top padding | 16 | |
| Name | 28 | "Nike Pegasus 43", 20px bold, 1 line |
| Colorway | 24 | "Black/White-Volt", 16px, 1 line |
| Price | 24 | "$140.00", 16px bold |
| Gap | 4 | |
| Star rating | 48 | Stars, score and review count, 16px. Tapping jumps to Reviews |
| Bottom padding | 8 | |
| **Total** | **152** | |

**If there are no reviews yet:** the rating row reads "No reviews yet" in the same 48px.

**While loading:** name, colorway and price should arrive with the page itself. If they do not, show a gray bar in each row. The rating row shows one gray bar.

## 2A. Size picker: 292px

| Row | Height |
|---|---|
| Top padding | 24 |
| Heading "Select size" | 28 |
| Gap | 8 |
| Fit note | 48 |
| Gap | 16 |
| Size strip (one row of buttons that scrolls sideways) | 56 |
| Gap | 8 |
| Status line | 24 |
| Gap | 8 |
| "Notify me" row for M 10 | 48 |
| Bottom padding | 24 |
| **Total** | **292** |

**Fit note:** sits between the heading and the strip, so shoppers unsure between two sizes get help as they choose. It is 16px text, up to 2 lines. Wording to be supplied: it should say how the shoe fits and which way to go between sizes. While loading, it shows two gray bars.

**Size strip:** all 26 sizes in one row, in the order of the stock list, scrolling sideways with the shopper's thumb.

- Each button is 72px wide and 56px tall, with 8px between buttons. That is above the 48px minimum in both directions.
- The strip starts 16px from the left edge and runs to the right edge of the screen. About 4½ buttons show at first, and the cut-off fifth button tells the shopper it scrolls. The scrollbar is hidden.
- Scrolling snaps to a button edge. Selecting a size never scrolls the strip.
- Each button has two lines of 16px text and nothing else: the men's size, such as "M 8", over the women's size, such as "W 9.5". There is no status text on any button.

| State | Look | Tappable |
|---|---|---|
| In stock | White, 1px gray border, black text | Yes |
| Low stock | Same as in stock, plus a small orange dot in the top right corner | Yes |
| Sold out | #F5F5F5 fill, gray text, diagonal line through the button | No. Screen readers announce it as sold out |
| Selected | 2px black border drawn inside the button edge | Yes |

A selected low stock size keeps its dot. Exact stock counts are not shown.

**Status line:** 24px, directly under the strip. The status words now live here instead of on the buttons.

- By default it is a key: an orange dot with "Low stock", and a diagonal line with "Sold out".
- When the chosen size is low stock, it reads "Low stock: M 9 / W 10.5" with the dot. It goes back to the key when another size is chosen.
- It is always one line of 24px, so nothing moves when its words change.

**"Notify me" for M 10 / W 11.5:** M 10 is a common size in the middle of the range, so a dead button there loses shoppers. It sits in the middle of the strip, so this row is how a shopper finds out it is sold out without scrolling.

- A row below the status line reads "M 10 / W 11.5 sold out" with a "Notify me" link. The link's tap area is at least 48 × 48px.
- The M 10 button itself stays the same size and looks disabled.
- Tapping the link opens a sign-up sheet over the page, asking for an email address. Nothing on the page moves.
- After sign-up, the row reads "We'll email you about M 10" in the same 48px.
- The row is there when the page opens. If M 10 is back in stock, it stays blank at 48px.
- While loading, it shows one gray bar.

**Strip order** (from the stock list as supplied):

| Position | Size | Status |
|---|---|---|
| 1 | M 3.5 / W 5 | Sold out (crossed out) |
| 2 | M 4 / W 5.5 | Low stock (orange dot) |
| 3 | M 4.5 / W 6 | In stock |
| 4 | M 5 / W 6.5 | In stock |
| 5 | M 5.5 / W 7 | In stock |
| 6 | M 6 / W 7.5 | In stock |
| 7 | M 6.5 / W 8 | In stock |
| 8 | M 7 / W 8.5 | In stock |
| 9 | M 7.5 / W 9 | In stock |
| 10 | M 8 / W 9.5 | In stock |
| 11 | M 8.5 / W 10 | In stock |
| 12 | M 9 / W 10.5 | Low stock (orange dot) |
| 13 | M 9.5 / W 11 | Low stock (orange dot) |
| 14 | M 10 / W 11.5 | Sold out (crossed out) |
| 15 | M 10.5 / W 12 | In stock |
| 16 | M 11 / W 12.5 | Low stock (orange dot) |
| 17 | M 11.5 / W 13 | In stock |
| 18 | M 12 / W 13.5 | In stock |
| 19 | M 12.5 / W 14 | In stock |
| 20 | M 13 / W 14.5 | In stock |
| 21 | M 13.5 / W 15 | In stock |
| 22 | M 14 / W 15.5 | In stock |
| 23 | M 14.5 / W 16 | In stock |
| 24 | M 15 / W 16.5 | Low stock (orange dot) |
| 25 | M 15.5 / W 17 | Sold out (crossed out) |
| 26 | M 16 / W 17.5 | Sold out (crossed out) |

Totals: 17 in stock, 5 low stock, 4 sold out.

**While loading:** 26 gray 72 × 56px blocks in the same strip, with the status line key already showing. If size names arrive before stock status, show the names but keep every button untappable until status is known.

## 2B. Buy bar: 80px, fixed to the bottom of the screen

**Shopper sees:** a white bar with a thin top border, visible from the moment the page opens.

- 12px padding top and bottom, 16px at the sides.
- Left (171px wide): the chosen size on line 1, price on line 2, both 16px on a single line each.
- 12px gap.
- Right: Buy button, 160px wide and 56px tall.

| Situation | Left, line 1 | Button |
|---|---|---|
| No size chosen | "Select a size" | "Buy". Tapping it scrolls to the size picker |
| Size chosen | "Size M 8 / W 9.5" | "Buy" |
| Before December 10 | "Size M 8 / W 9.5" or "Select a size" | "Coming Dec 10", disabled |
| All sizes sold out | "Sold out" | "Sold out", disabled |

**While loading:** the bar is already there at 80px. Line 1 reads "Loading sizes", and the button is disabled.

On phones with a home indicator, add the device's bottom safe area below the 80px (often 34px).

**Selecting a size moves nothing:**

- Only the button's border, the status line's words and the bar's line 1 change, and each has a fixed size.
- The border is drawn inside the button, so the button does not grow.
- The strip does not scroll, the page does not scroll, and no message or panel is inserted.

## 3. Tech details: 476px

**Shopper sees:** the heading "Tech details" and 4 rows, all open: cushioning, upper, outsole, and weight and drop.

| Row | Height |
|---|---|
| Top padding | 24 |
| Heading | 28 |
| Gap | 16 |
| 4 detail rows × 96px | 384 |
| Bottom padding | 24 |
| **Total** | **476** |

Each 96px row holds 12px padding, a 24px bold title, up to 2 lines of 16px text (48px), and 12px padding.

**While loading:** the heading, then four rows each with one short and two long gray bars.

## 4. Reviews: 756px

**Shopper sees:** the average score, 3 reviews, and a "See all reviews" button that opens a separate screen.

| Row | Height |
|---|---|
| Top padding | 24 |
| Heading "Reviews" | 28 |
| Gap | 16 |
| Score summary (score, stars, count) | 56 |
| Gap | 16 |
| 3 review cards × 168px | 504 |
| 2 gaps × 12px | 24 |
| Gap | 16 |
| "See all reviews" button | 48 |
| Bottom padding | 24 |
| **Total** | **756** |

Each 168px card holds 16px padding, stars and title (24px), 8px gap, name and date (24px), 8px gap, up to 3 lines of text (72px), and 16px padding.

**With fewer than 3 reviews:** the section stays 756px. Empty card space shows "No reviews yet" or stays blank, and "See all reviews" is hidden but keeps its space.

Load this section only as the shopper scrolls near it.

**While loading:** a gray summary block, three gray 168px cards and a gray button.

## Height check

| Part | Height (px) | Running total (px) |
|---|---|---|
| 1A. Photo carousel | 375 | 375 |
| 1B. Name, price, rating | 152 | 527 |
| 2A. Size picker | 292 | 819 |
| 2B. Buy bar (fixed, floats over the page) | 0 | 819 |
| 3. Tech details | 476 | 1295 |
| 4. Reviews | 756 | 2051 |
| Bottom spacer, so the Buy bar does not cover Reviews | 80 | 2131 |
| **Total page height** | **2131** | |

On phones with a home indicator, the spacer and total grow by the safe area (2165px for 34px).

## Open items to settle before building

1. **Content not supplied:** the stock list has no photos, rating, reviews, tech specs or fit note. Their layouts are planned here, and the 5 photo views and 4 detail topics are assumptions.
2. **Launch date:** the page needs the "Coming Dec 10" state if it goes live before December 10.
3. **Example size:** "M 10 / W 11.5" is sold out in the stock list, so a shopper cannot select it. The bar uses that format with whichever size is chosen.
4. **Strip trade-off:** only about 4½ of the 26 sizes show at first, and the shopper has to scroll for the rest. The five low stock sizes and the four sold out sizes are marked by shape, not words, so the key under the strip matters.
5. **First screen:** on a 375 × 812 phone the strip sits above the Buy bar. On a short phone (375 × 667) with browser toolbars showing, the Buy bar covers the strip and the rating until the shopper scrolls.
6. **Larger text settings:** these fixed heights assume the default text size. Decide whether boxes may grow for shoppers who enlarge text; otherwise text will be cut off.
7. **Not included:** a site header or navigation bar. Adding one in the page flow adds its height to the total.
