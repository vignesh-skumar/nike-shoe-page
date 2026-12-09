# Nike Pegasus 43: phone product page plan (375px wide)

Product: Nike Pegasus 43, Black/White-Volt, $140.00, style HV7521-001. Launch date: December 10, 2026.

## Page-wide rules

- **Width:** 375px, with 16px side margins for text and controls (343px of content). Photos in the hero and gallery run the full 375px.
- **Text:** body text is 16px on a 24px line. Section headings are 20px on a 28px line. The only smaller text is the 12px status label inside size buttons.
- **Heights:** every part has its height reserved before any content arrives. Loading, loaded, empty and error states all use the same box.
- **Text limits:** text that could run long is cut off with "…" at the line count given for it.
- **Placeholder color:** #F5F5F5 for photo boxes and loading blocks. Loading blocks do not change size when real content replaces them.
- **Failures:** if a part fails to load, its box stays the same height and shows a short message with a "Try again" button.

## 1A. Hero photo: 375px

**Shopper sees:** one side view of the shoe in a 375 × 375px box.

- Fixed aspect ratio of 1:1.
- Placeholder color #F5F5F5.
- Highest loading priority on the page. It is requested immediately and is never lazy loaded.
- The photo fits inside the box without cropping the shoe.

**While loading:** a plain #F5F5F5 square.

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

## 2A. Size picker: 700px

| Row | Height |
|---|---|
| Top padding | 24 |
| Heading "Select size" | 28 |
| Gap | 8 |
| Fit note | 48 |
| Gap | 16 |
| Size grid (7 rows × 64px, plus 6 gaps × 8px) | 496 |
| Gap | 8 |
| "Notify me" row for M 10 | 48 |
| Bottom padding | 24 |
| **Total** | **700** |

**Fit note:** sits between the heading and the grid, so shoppers unsure between two sizes get help as they choose. It is 16px text, up to 2 lines. Wording to be supplied: it should say how the shoe fits and which way to go between sizes. While loading, it shows two gray bars.

**Grid:** 4 columns, 8px between buttons both ways. Each button is 79.75px wide and 64px tall. The 26 sizes fill 6 full rows and a 7th row of 2, ordered by `display_order`.

**Button content:** three fixed lines, centered.

1. Men's size, such as "M 8" (16px)
2. Women's size, such as "W 9.5" (16px)
3. Status label (12px): "Low stock", "Sold out", or blank

The third line is always reserved, so all buttons are laid out the same way.

| State | Look | Tappable |
|---|---|---|
| In stock | White, 1px gray border, black text | Yes |
| Low stock | Same as in stock, plus a dark orange "Low stock" label | Yes |
| Sold out | #F5F5F5 fill, gray text, diagonal line through the button, "Sold out" label | No. Screen readers announce it as unavailable. M 10 also has the "Notify me" link below the grid |
| Selected | 2px black border drawn inside the button edge | Yes |

A selected low stock size keeps its label. Exact stock counts are not shown.

**"Notify me" for M 10 / W 11.5:** M 10 is a common size in the middle of the range, so a dead button there loses shoppers.

- A row below the grid reads "M 10 / W 11.5 sold out" with a "Notify me" link. The link's tap area is at least 48 × 48px.
- The M 10 button itself stays the same size and looks disabled.
- Tapping the link opens a sign-up sheet over the page, asking for an email address. Nothing on the page moves.
- After sign-up, the row reads "We'll email you about M 10" in the same 48px.
- The row is there when the page opens. If M 10 is back in stock, it stays blank at 48px.
- While loading, it shows one gray bar.

**Sizes by row** (from the stock list as supplied; **L** = low stock, **X** = sold out):

| Row | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|---|
| 1 | M 3.5 / W 5 **X** | M 4 / W 5.5 **L** | M 4.5 / W 6 | M 5 / W 6.5 |
| 2 | M 5.5 / W 7 | M 6 / W 7.5 | M 6.5 / W 8 | M 7 / W 8.5 |
| 3 | M 7.5 / W 9 | M 8 / W 9.5 | M 8.5 / W 10 | M 9 / W 10.5 **L** |
| 4 | M 9.5 / W 11 **L** | M 10 / W 11.5 **X** | M 10.5 / W 12 | M 11 / W 12.5 **L** |
| 5 | M 11.5 / W 13 | M 12 / W 13.5 | M 12.5 / W 14 | M 13 / W 14.5 |
| 6 | M 13.5 / W 15 | M 14 / W 15.5 | M 14.5 / W 16 | M 15 / W 16.5 **L** |
| 7 | M 15.5 / W 17 **X** | M 16 / W 17.5 **X** | | |

Totals: 17 in stock, 5 low stock, 4 sold out.

**While loading:** 26 gray 79.75 × 64px blocks in the same grid. If size names arrive before stock status, show the names but keep every button untappable until status is known.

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

- Only the button's border and the bar's line 1 change.
- The border is drawn inside the button, so the button does not grow.
- The bar, its text area and the Buy button have fixed sizes.
- The page does not scroll, and no message or panel is inserted.

## 3. More photos: 1616px

**Shopper sees:** the heading "More photos", then 4 photos stacked: top view, sole, heel, and on foot.

| Row | Height |
|---|---|
| Top padding | 24 |
| Heading | 28 |
| Gap | 16 |
| 4 photos × 375px (1:1) | 1500 |
| 3 gaps × 8px | 24 |
| Bottom padding | 24 |
| **Total** | **1616** |

Each photo loads only as the shopper scrolls near it.

**While loading:** four #F5F5F5 squares at 375 × 375px.

## 4. Tech details: 476px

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

## 5. Reviews: 756px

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
| 1A. Hero photo | 375 | 375 |
| 1B. Name, price, rating | 152 | 527 |
| 2A. Size picker | 700 | 1227 |
| 2B. Buy bar (fixed, floats over the page) | 0 | 1227 |
| 3. More photos | 1616 | 2843 |
| 4. Tech details | 476 | 3319 |
| 5. Reviews | 756 | 4075 |
| Bottom spacer, so the Buy bar does not cover Reviews | 80 | 4155 |
| **Total page height** | **4155** | |

On phones with a home indicator, the spacer and total grow by the safe area (4189px for 34px).

## Open items to settle before building

1. **Content not supplied:** the stock list has no photos, rating, reviews, tech specs or fit note. Their layouts are planned here, and the 4 photo views and 4 detail topics are assumptions.
2. **Launch date:** the page needs the "Coming Dec 10" state if it goes live before December 10.
3. **Example size:** "M 10 / W 11.5" is sold out in the stock list, so a shopper cannot select it. The bar uses that format with whichever size is chosen.
4. **First screen:** on a short phone (375 × 667) with browser toolbars showing, the Buy bar is likely to cover the star rating until the shopper scrolls. If the rating must show at once, shorten the hero box.
5. **Larger text settings:** these fixed heights assume the default text size. Decide whether boxes may grow for shoppers who enlarge text; otherwise text will be cut off.
6. **Not included:** a site header or navigation bar. Adding one in the page flow adds its height to the total.
