# Nike Pegasus 43: phone product page plan (375px wide)

Product: Nike Pegasus 43, Black/White-Volt, $140.00, style HV7521-001. Launch date: December 10, 2026.

Parts, top to bottom: (1) photo carousel with the name, price and rating below it; (2) size picker with the Buy bar fixed to the bottom; (3) tech details; (4) reviews.

## Page-wide rules

- **Width:** 375px, with 16px side margins for text and controls (343px of content). The carousel runs the full 375px, and the size strip scrolls edge to edge.
- **Spacing:** every part has 16px of padding inside its height, and a thin gray line along its top edge. There is no other empty space inside a part.
- **Text:** all text is at least 16px. Body text is 16px on a 24px line. Section headings are 20px on a 28px line. The name and price are 24px.
- **No filler words:** no placeholder sentences, keys or notes. Photos and content that has not been supplied show as plain #F5F5F5 boxes with no text.
- **Heights:** every part has its height reserved before any content arrives. Loading, loaded, empty and error states all use the same box.
- **Text limits:** text that could run long is cut off with "…" at the line count given for it.
- **Placeholder color:** #F5F5F5 for photo boxes and loading blocks. Loading blocks do not change size when real content replaces them.
- **Failures:** if a part fails to load, its box stays the same height and shows a short message with a "Try again" button.

## 1A. Photo carousel: 375px

**Shopper sees:** one photo at a time in a 375 × 375px box, with 5 photos in this order: side view (the hero), top view, sole, heel, on foot.

- Fixed aspect ratio of 1:1 and placeholder color #F5F5F5 on every photo.
- Swiping sideways moves one photo at a time and snaps in place. With a keyboard, the arrow keys move it once the carousel is focused.
- A row of 5 small circles (8px wide, 8px apart) sits centered at the bottom of the photo, 12px up. The circle for the current photo is dark and the others are white with a thin outline. They sit on top of the photo, so the box does not change.
- The side view has the highest loading priority on the page. It is requested immediately and is never lazy loaded.
- The other 4 photos load as the shopper swipes: a photo starts loading when it is one swipe away.
- Each photo fits inside the box without cropping the shoe.

**While loading:** a plain #F5F5F5 square with the circles already showing. Photos that have not loaded yet show the same square.

## 1B. Name, price and rating: 160px

| Row | Height | Content |
|---|---|---|
| Top padding | 16 | |
| Name | 32 | "Nike Pegasus 43", 24px bold, 1 line |
| Colorway | 24 | "Black/White-Volt", 16px, 1 line |
| Price | 32 | "$140.00", 24px bold |
| Gap | 8 | |
| Star rating | 32 | Stars, score and review count, 16px. Tapping jumps to Reviews |
| Bottom padding | 16 | |
| **Total** | **160** | |

**If there are no reviews yet:** the rating row reads "No reviews yet" in the same 32px.

**While loading:** name, colorway and price should arrive with the page itself. If they do not, show a gray bar in each row. The rating row shows one gray bar.

## 2A. Size picker: 120px

| Row | Height |
|---|---|
| Top padding | 16 |
| Heading "Select size" | 28 |
| Gap | 12 |
| Size strip (one row of buttons that scrolls sideways) | 48 |
| Bottom padding | 16 |
| **Total** | **120** |

**Size strip:** all 26 sizes in one row, in the order of the stock list, scrolling sideways with the shopper's thumb.

- Each button is 124px wide and 48px tall, with 8px between buttons. That is at least 48px in both directions.
- The label is the full size on one line, with a slash between men and women, such as "M 8 / W 9.5". Nothing else is written on a button.
- The strip starts 16px from the left edge and runs to the right edge of the screen. The third button is cut off by the screen edge, which tells the shopper it scrolls. The scrollbar is hidden.
- Scrolling snaps to a button edge. Selecting a size never scrolls the strip.

| State | Look | Tappable |
|---|---|---|
| In stock | White, 1px gray border, black text | Yes |
| Low stock | Same as in stock, plus a small orange dot in the top right corner | Yes |
| Sold out | #F5F5F5 fill, gray text, diagonal line through the button | Yes. Choosing it turns the Buy button into "Notify me" |
| Selected | 2px black border drawn inside the button edge | Yes |

Exact stock counts are not shown.

**Fit note:** none has been supplied, so nothing is shown. When wording exists, it goes between the heading and the strip as up to 2 lines of 16px text. It adds 56px to this part (48px for the text and 8px of space), so the part becomes 176px. Do not show placeholder wording.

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

**While loading:** 26 gray 124 × 48px blocks in the same strip. If size names arrive before stock status, show the names but keep every button untappable until status is known.

## 2B. Buy bar: 80px, fixed to the bottom of the screen

**Shopper sees:** a white bar with a thin top border, visible from the moment the page opens.

- 12px padding top and bottom, 16px at the sides.
- Left (171px wide): the chosen size on line 1 (16px bold), and the price on line 2 ($140.00 in 18px bold, followed by a short note when one applies: "Low stock" in the same orange-red as the dot, or "Sold out" in gray).
- 12px gap.
- Right: the button, 160px wide and 56px tall.

| Situation | Line 1 | Line 2 | Button |
|---|---|---|---|
| No size chosen | "Select a size" | "$140.00" | "Buy". Tapping it scrolls to the size picker |
| In stock size chosen | "Size M 8 / W 9.5" | "$140.00" | "Buy" |
| Low stock size chosen | "Size M 9 / W 10.5" | "$140.00 · Low stock" (note in orange-red) | "Buy" |
| Sold out size chosen | "Size M 10 / W 11.5" | "$140.00 · Sold out" | "Notify me". Tapping it opens the sign-up sheet |
| After sign-up for that size | Same | Same | "We'll email you", disabled |
| Before December 10, no sold out size chosen | "Select a size" or the chosen size | Same as above | "Coming Dec 10", disabled |

**Notify me sheet:** opens over the page and asks for an email address. Nothing on the page moves. Choosing any sold out size gets the same button, not only M 10.

**While loading:** the bar is already there at 80px. Line 1 reads "Loading sizes", and the button is disabled. If the sizes fail to load, line 1 reads "Sizes unavailable".

On phones with a home indicator, add the device's bottom safe area below the 80px (often 34px).

**Selecting a size moves nothing:**

- Only the button's border and the bar's words change, and each has a fixed size.
- The border is drawn inside the button, so the button does not grow.
- The strip does not scroll, the page does not scroll, and no message or panel is inserted.

## 3. Tech details: 424px

**Shopper sees:** the heading "Tech details" and 4 rows, all open: cushioning, upper, outsole, and weight and drop.

| Row | Height |
|---|---|
| Top padding | 16 |
| Heading | 28 |
| Gap | 12 |
| 4 detail rows × 88px | 352 |
| Bottom padding | 16 |
| **Total** | **424** |

Each 88px row holds 8px padding, a 24px bold title, 8px gap, up to 2 lines of 16px text (48px), and 8px padding. Until the specs are supplied, the text is two gray bars.

**While loading:** the heading, then four rows each with a title and two gray bars.

## 4. Reviews: 656px

**Shopper sees:** the average score, 3 reviews, and a "See all reviews" button that opens a separate screen.

| Row | Height |
|---|---|
| Top padding | 16 |
| Heading "Reviews" | 28 |
| Gap | 12 |
| Score summary (score, stars, count) | 32 |
| Gap | 12 |
| 3 review cards × 152px | 456 |
| 2 gaps × 12px | 24 |
| Gap | 12 |
| "See all reviews" button | 48 |
| Bottom padding | 16 |
| **Total** | **656** |

Each 152px card holds 12px padding, stars and title (24px), name and date (24px), 8px gap, up to 3 lines of text (72px), and 12px padding.

**With no reviews yet:** the summary reads "No reviews yet", the cards are plain gray boxes, and "See all reviews" is hidden but keeps its space.

Load this section only as the shopper scrolls near it.

**While loading:** a gray summary block, three gray 152px cards and a gray button.

## Height check

| Part | Height (px) | Running total (px) |
|---|---|---|
| 1A. Photo carousel | 375 | 375 |
| 1B. Name, price, rating | 160 | 535 |
| 2A. Size picker | 120 | 655 |
| 2B. Buy bar (fixed, floats over the page) | 0 | 655 |
| 3. Tech details | 424 | 1079 |
| 4. Reviews | 656 | 1735 |
| Bottom spacer, so the Buy bar does not cover Reviews | 80 | 1815 |
| **Total page height** | **1815** | |

On phones with a home indicator, the spacer and total grow by the safe area (1849px for 34px). If a fit note is added, add 56px.

## Open items to settle before building

1. **Content not supplied:** the stock list has no photos, rating, reviews, tech specs or fit note. Their layouts are planned here, and the 5 photo views and 4 detail topics are assumptions.
2. **Launch date:** the page needs the "Coming Dec 10" state if it goes live before December 10.
3. **Strip trade-off:** with full labels on one line, only about 2½ of the 26 sizes show at first. The shopper scrolls for the rest. Low stock is shown only by a dot until that size is chosen.
4. **First screen:** on a 375 × 812 phone the strip sits above the Buy bar. On a short phone (375 × 667) with browser toolbars showing, the Buy bar covers the strip until the shopper scrolls.
5. **Gray boxes:** tech details and reviews show gray boxes until real content exists. If you would rather hide those parts until then, the page gets 1080px shorter.
6. **Larger text settings:** these fixed heights assume the default text size. Decide whether boxes may grow for shoppers who enlarge text; otherwise text will be cut off.
7. **Not included:** a site header or navigation bar. Adding one in the page flow adds its height to the total.
