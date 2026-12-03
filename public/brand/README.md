# EMMA Foundation logo (vector)

These are vector recreations of the client's PNG logos (`public/assets/images/Logo-transparent.png`, `Logo-w-background.png`, `Text-logo.png`). Each colour layer was traced from the 2000 px source with potrace, and the text is outlined paths, so no fonts are needed. Rendered back at 2000 px, a file differs from its source only along anti-aliased edges (see "Fidelity").

## Colours (sampled from the PNGs)

| Role | Hex |
|---|---|
| Ink (arches, text, stems, veins, flower centres) | `#2B1102` |
| Blush background (stacked logo, round mark) | `#EABFB7` |
| Brown background (horizontal source) | `#2F150A` (slightly lighter than the ink) |
| Leaves on light logos | `#FFFFFF` |
| Berries, light petals, leaves on dark logos | `#E09380` |
| Dark petals | `#C26835` |

## Fonts

- **EMMA**: **Gilda Display** Regular (Google Fonts, OFL). High confidence. Per-glyph aspect ratios match exactly (E 0.719, M 1.244, A 1.031 vs 1.038), and the outlines overlap 0.93–0.98 IoU. The next-best candidate, Cormorant, scored 0.65.
- **FOUNDATION**: the **Source Sans** design (Source Sans 3 / Source Sans Pro Light, about weight 300–320; Assistant is the same design). Medium confidence. F, O, U, N, D and I match closely. T is narrower and the A crossbar sits lower than in any Source Sans release we tested, so it may be a different cut, or the letters were adjusted by hand.

## Files

| File | Use |
|---|---|
| `emma-logo-stacked.svg` | Stacked lockup on a transparent background. Leaves are white, so use it on blush or another mid-tone, not on white. |
| `emma-logo-stacked-on-blush.svg` | Exact clone of `Logo-transparent.png` (2000×2000 blush square). |
| `emma-logo-horizontal.svg` | Horizontal lockup for light headers: ink arches and text. Leaves are salmon `#E09380`, the leaf colour of the client's own horizontal logo, because white leaves disappear on white and blush was too faint. |
| `emma-logo-horizontal-reversed.svg` | White arches and text on a transparent background, for dark footers. |
| `emma-logo-horizontal-on-brown.svg` | Exact clone of `Logo-w-background.png` (2000×2000). |
| `emma-wordmark.svg` | EMMA / FOUNDATION only, ink, transparent. Spacing matches `Text-logo.png`. |
| `emma-mark.svg` | Arches and flowers only, tightly cropped, transparent (white leaves). |
| `emma-mark-round.svg` | Blush circle with the mark centred. Used as the browser-tab icon. |
| `app/icon.svg`, `app/favicon.ico` (16/32/48), `app/apple-icon.png` (180, full blush square) | Next.js metadata icons. They sit in the top-level `app/` because `favicon.ico` only works there, and icons there apply to both route groups. |

## Minimum sizes

- Stacked lockup: 120 px wide (FOUNDATION becomes hairline below this).
- Horizontal lockup: 180 px wide.
- Mark: 48 px.
- Round mark: the arches still read at 16–32 px, but the flowers turn into a few tinted pixels.

## Fidelity

Numbers are from a re-render at 2000 px compared against the source PNG ("px>32" means pixels whose channel error exceeds 32 out of 255):

- stacked-on-blush: 0.23 % of the image (1.6 % of ink pixels)
- horizontal-on-brown: 0.32 % of the image
- wordmark: 0.23 % of the image

Every remaining difference is a 1 px anti-aliasing fringe along an edge.

Known limits:

- In the horizontal clone, the thin dark stems that cross the white arch were traced from the low-resolution horizontal PNG, where they are about 1 px wide. They come out slightly bolder and less even than the rest of the artwork.
- The arch edges are the trace itself and were not redrawn as ideal geometry. A vertical edge wanders less than 0.25 px across a 2000 px canvas.
