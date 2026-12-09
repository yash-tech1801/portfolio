# Honey reference analysis

Reviewed 8 December 2026 in the in-app browser. [Live reference](https://www.withhoney.com/?ref=killerportfolio)

## Observed in the rendered reference

| Check | Observation |
| --- | --- |
| Desktop, 1440 × 900 | The black opening frame sets a glossy honeycomb-shaped sculpture above an oversized, pale two-line headline. A compact header uses small type and wide spacing. |
| Desktop, initial scroll | The sculpture and headline move upward in view. Small glossy forms overlap the lettering, a horizontal band of partner logos appears below, and the top edge of a rounded dark panel enters at the bottom. |
| Narrow viewport, 390 × 844 | A fresh view at the top shows a compact header with a prominent contact action, a centered sculpture, a smaller two-line headline, and spaced partner logos further down the same opening view. |
| Narrow viewport, About | At different scroll positions the paragraph appears first muted and blurred, then partly crisp. The outlined contact link sits below the text. |
| Browser accessibility tree | Later sections expose numbered chapters, process steps, a list of principles, and FAQ questions. This confirms the content structure. |

The narrow viewport test used desktop browser emulation. Touch, hover responses, exact timings, pin boundaries, and reduced-motion behavior remain unverified. The frames show changes in composition and text legibility. The underlying implementation and causal relationship between scroll and each animation remain unverified.

## Proposed adaptations for YASH.

| Portfolio area | Proposed treatment | Acceptance check |
| --- | --- | --- |
| Hero | Use the scale and negative space of an editorial opening with Revision 2’s cream palette. Use an original knot or mesh with a static poster. Put the name, specialty, and Work CTA before the artwork on narrow screens. | Check the first viewport at 360 × 640 and 1440 × 900. Check 320 px for overflow. Verify links and poster with animation or WebGL unavailable. |
| About and capabilities | Pair an asymmetric text composition with original visuals. Use a decorative highlight in About while keeping the paragraph legible. Use a reserved art panel for desktop capability rows and accessible disclosures on mobile. | Text remains readable through the entire reveal. Keyboard and touch expose the same information. |
| Selected work and process | Give selected work a chapter of its own, led by approved project screenshots and case-study links. Try bounded CSS sticky compositions on wider screens and ordinary stacked content on narrower screens. | Project links remain reachable through normal document order. Check anchor jumps, keyboard traversal, back navigation, and reduced motion. |
| Manifesto and contact | Use editorial rows with approved personal statements, then an olive finale with a verified contact route and a large wordmark. | Explanation text works with keyboard and touch. Contact and back-to-top links work without animation. |

Use the reference for scale, pacing, and changes in visual emphasis. Create the portfolio’s own compositions, artwork, copy, and motion. The review used the rendered page and its accessibility tree.
