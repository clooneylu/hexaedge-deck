# Number register check

Every number shown on a slide or spoken in the notes, with its source in `Claude_Code_prompt_HexaEdge_deck.md` (L = line number). Section 3 (L60-87) is the single source of truth. A few numbers come from other parts of the prompt; they are marked **(not section 3)**.

Result of the automated check (all slide text in `?print` mode plus all speaker notes, matched against this list): **no mismatches**. No number was recomputed or rounded differently. The Part 1 "Champions 34% / 77%" figures appear nowhere.

Labels: forward-looking figures say "expected" (and footnotes say "expected, not measured"); backtest figures say "test on past purchases, not a sales result"; money is incremental sales, not profit, with discount and implementation costs not included.

## Main slides

| Slide | Number on screen | Source |
|---|---|---|
| 1 | top 15% | L62 givens |
| 1 | about $186M a year (the footnote says expected, not measured) | L67 |
| 1 | +20% assumed lift, 150,000 customers (footnote) | L62 |
| 1 | December 2026 | L117 **(not section 3: cover spec)** |
| 2 | about 1.8 million order lines, about 4,900 customers, two years never seen | L87 |
| 2 | 2018-2020, 2022 (footnote) | L75 |
| 3 | 15% · 150,000 customers · +20% expected · about $186M a year | L62, L67 |
| 3 | 850,000 stay as they are | L62 |
| 3 | 200 dots, each dot = 5,000 customers (30 teal, 170 grey) | L108 **(not section 3: architecture spec)** |
| 4 | 118 order days in 2022 · $6,279 spent in 2022 | L80 |
| 4 | Today's five best-sellers (2 lb bag, AAA 36-pack, AA 48-pack, 3rd gen) | L81 (product names) |
| 4 | Customer A's items: 13× / 11× / 9× / 8× / 8× bought | L80 |
| 4 | 0.36% (best-seller list) · 3.33% (her own list) · about 9× | L78 |
| 4 | Chart: $929M today · +$186M expected | L67 |
| 4 | Formula: 150,000 × $6,193 × 20% = about $186M | L67 |
| 4 | Meter bar widths: 0.36 / 3.33 = 10.8% of the track (drawing only, not shown as a number) | derived from L78 |
| 5 | 15% · 43% of 2022 sales | L66 (43.3%, shown as "43%" as instructed) |
| 5 | $6,193 vs $1,429 average spend per customer | L66 |
| 5 | 76 or more order days, about one order every 5 days | L65 |
| 5 | 4,856 customers · 728 customers · 20 bulk accounts (footnote) | L65, L64 |
| 6 | last 12 months · four questions · 3.3 orders per month · 7 of the last 12 months | L74, L76 |
| 6 | 61% (by chance 31%) · 97% | L75 |
| 6 | 2018-2020, 2022 · 76 or more order days (footnote) | L75, L65 |
| 7 | top 15% | L62 |
| 8 | 0.36% · 3.33% · about 9× (9.29) | L78 |
| 8 | lists built from 2018-2020, tested on 2021-2022 (footnote) | L154 **(not section 3: slide 8 spec)** |
| 9 | about $186M expected · $36M to $61M expected | L67, L68 |
| 9 | $1,240 per customer · $43 to $71 per customer | L67, L68 |
| 9 | 150,000 · 850,000 | L62 |
| 9 | 75% to 84% of the gain | L69 |
| 9 | Slider 10% / 15% / 20% → about $93M / $139M / $186M; totals $129M-$154M / $175M-$200M / $222M-$247M | L70 (slider snaps to these three stops only) |
| 9 | 928.95 × lift (footnote) · 150,000 × $6,193 × 20% | L70, L67 |
| 10 | one monthly job · two fields · her top 10 items · four thresholds, reviewed yearly | L83, L78 |
| 11 | six rules | slide 11 spec (count of rules) |
| 12 | about 20 weeks · weeks 0, 2, 6, 8, 20 · 12-week rollout · review at week 20 | L85 |
| 12 | 30-minute walkthrough | L171 **(not section 3: slide 12 spec)** |
| 13 | 12-week test · 150,000 split into 75,000 + 75,000 · week 4 review · week 12 decision | L85 |
| 13 | 850,000 | L62 |
| 14 | top 15% · 12 weeks · 850,000 · 118 days | L62, L85, L80 |

## Appendix slides

| Slide | Number on screen | Source |
|---|---|---|
| 15 | 20 bulk accounts, more than 20% of lines with quantity above 20 · 2023 or later dropped · about 0.6% duplicates kept · prices under $1 | L184 **(not section 3: appendix spec)**; 20 bulk accounts also L64 |
| 16 | 61% · 31% · 97% · 2018-2020 · 2022 | L75 |
| 17 | 10% → about $93M, $129M to $154M · 15% → about $139M, $175M to $200M · 20% → about $186M, $222M to $247M | L70 |
| 17 | 150,000 × $6,193 × 20% ≈ $186M · 928.95 × lift · 850,000 × $1,429 ≈ $1.2B · 3% to 5% = $36M to $61M | L67, L68, L70 |
| 17 | 2022 sample scaled to 1,000,000 customers (footnote) | L71 |
| 18 | about 26,889 product codes | L187 **(not section 3: appendix spec)** |
| 18 | Hip & Joint also reaches 13 (footnote) | L80 |
| 19 | +20%, +3% to +5% · 2022 · 1,000,000 · 2021 / 2022 planned check · 4,856 · 728 · 15% | L62, L71, L65 |

## Speaker notes

The notes are the prompt's own wording (section 6). They use spoken forms of register numbers: "15 percent", "186 million dollars", "0.36 percent", "3.33 percent", "about nine times", "43 percent", "61 percent ... 31 percent", "97 percent", "36 to 61 million", "$43 to $71", "$1,240", "118 different days", "12 weeks", "week 4", "weeks 2 to 6", "20 weeks". Slide 5 notes say "about $6,200 a year against $1,400": these are the prompt's spoken roundings of $6,193 and $1,429 (L143). Slide 8 notes also mention "about 10.6 times" and "1.15 times" (L78), in notes only. Slide 10 notes carry the inherited "about 2 seconds to score 5,046 customers on a laptop" (L83), hedged as unverified and only for questions, as the prompt asks.

Not used anywhere, as instructed: Part 1 Champions 34% / 77%; profit; costs; "17x to 29x" (L69, not needed); 321 purchase lines, 12 and 1 matches (L80, "notes only" and not needed).
