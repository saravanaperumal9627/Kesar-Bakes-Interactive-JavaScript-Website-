# Kesar Bakes — Accessibility & Performance Capstone

Live website: https://saravanaperumal9627.github.io/Kesar-Bakes-Interactive-JavaScript-Website-/

## Lighthouse results

### Before improvements
Recorded from the Lighthouse screenshot supplied on 13 December 2026.

| Category | Before | After |
|---|---:|---:|
| Performance | 88 | To be measured |
| Accessibility | 96 | To be measured |
| Best Practices | 96 | To be measured |
| SEO | 100 | To be measured |

**Important:** The after scores have deliberately been left blank. Run Lighthouse again on the updated live deployment and enter the real results; scores must not be estimated or invented.

## Improvements made

1. **Reduced image payloads:** hero and story image URLs request smaller, more compressed image variants. Menu images request 520 px wide images at a lower quality setting.
2. **Reserved image dimensions:** width and height attributes were added to prevent layout shifts while images load.
3. **Asynchronous image decoding:** `decoding="async"` was added to content images so decoding is less likely to block rendering.
4. **Lazy loading:** below-the-fold menu/story images remain lazy-loaded; the hero image is prioritized because it is the main above-the-fold visual.
5. **Keyboard focus visibility:** a clear high-contrast `:focus-visible` outline is applied to links, buttons and form controls.
6. **Form error associations:** form controls now reference their inline error messages with `aria-describedby`, making validation feedback easier for assistive technology to identify.
7. **Responsive image sizing:** CSS keeps images within their layout containers while intrinsic dimensions reserve space.

## How to run the second Lighthouse audit

1. Upload the updated project files to the existing GitHub repository and commit the changes.
2. Wait until GitHub Pages finishes deploying.
3. Open the live URL in Chrome or Edge.
4. Open Developer Tools → Lighthouse. Select **Mobile** (and optionally Desktop), then run the audit.
5. Record the four new scores in the table above. Save a screenshot of the final Lighthouse results in `screenshots/lighthouse-after.png`.
6. Compare the new scores with the before scores. If Lighthouse reports any remaining opportunities, fix them and run the audit again.

## Notes

- The original screenshot showed an informational browser message about lazy-loaded images being deferred/replaced with placeholders. This is a browser intervention notice, not by itself proof of a website error.
- Lighthouse scores vary with device emulation, network conditions, cache state and browser version. Use the same audit mode for a fair before/after comparison.
- This project uses third-party Unsplash images and Google Fonts; network availability can affect loading measurements.
- The order enquiry form is a front-end demo and does not transmit customer data to a server.
