# Kesar Bakes — Responsive Bakery Website

A responsive, single-page website for **Kesar Bakes**, a fictional mother-and-daughter home bakery in Indore, established in 2021 (fictional project brief).

## Features

- Warm, responsive landing page with hero, bakery story, offers, customer reviews and footer.
- Menu includes all 8 items and prices from the supplied brief.
- Menu items are stored in a JavaScript array and rendered dynamically into the page.
- Category filter buttons are generated from menu categories; live menu search updates the rendered cards.
- Shopping bag supports add, remove, quantity changes, rupee totals and free-delivery progress.
- Cart contents are saved in `localStorage` and restored after refresh.
- Enquiry form with required fields, custom JavaScript validation, helpful inline errors and accessible status messages.
- Mobile navigation, keyboard focus styles, meaningful image alt text and reduced-motion support.
- No framework or build step required.

## Run locally

1. Download and unzip the project.
2. Open `index.html` in a browser.

For a local development server, open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a **public** GitHub repository, for example `kesar-bakes`.
2. Upload `index.html`, `styles.css`, `script.js`, `README.md` and the `assets` folder (if you add local assets).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then click **Save**.
6. Wait for GitHub Pages to publish. Your link will look like `https://YOUR-USERNAME.github.io/kesar-bakes/`.
7. Open the live link in a private/incognito window to verify it.

## Add screenshots to this README

Capture the deployed website at:
- **Laptop:** 1440 × 900 (or similar).
- **Phone:** 390 × 844 (or similar).

Save them in `screenshots/desktop.png` and `screenshots/mobile.png`, then add:

```md
## Screenshots

### Laptop
![Kesar Bakes on laptop](screenshots/desktop.png)

### Phone
![Kesar Bakes on phone](screenshots/mobile.png)
```

## Brief details used

- **Location:** Indore, Madhya Pradesh, India.
- **Hours:** Tuesday–Sunday, 10 am–8 pm.
- **Delivery:** Free within 5 km on orders above ₹800.
- **Offer:** `FIRSTBITE` gives 10% off a first order.
- **Custom cakes:** Please allow 24 hours' notice.
- **Dietary note:** Everything is eggless unless requested otherwise.
- **Palette:** Saffron `#E8A33D`, cream `#FFF6E9`, cocoa `#4A2C21`, leaf `#5C8D4F`.

## Task 04 JavaScript features

`script.js` contains the `menuItems` array, dynamic menu rendering, generated category filters, event handling, cart state, `localStorage` save/restore, quantity controls and form validation.

## Important demo note

This is a front-end portfolio exercise. The enquiry form validates the fields in the browser but **does not send, store, or email customer details**. The business and reviews are fictional sample content. Replace the form handler with a trusted form service or your own backend before using it for real orders.

## Accessibility and performance checklist

- [x] Responsive layout using CSS Grid and Flexbox.
- [x] Designed to avoid horizontal scrolling on narrow screens.
- [x] Visible labels and required-field validation.
- [x] Image alt text and lazy loading for below-the-fold images.
- [x] Reduced-motion preference respected.
- [x] Menu data array and dynamic DOM rendering.
- [x] Category filters and search.
- [x] Cart add/remove/quantity controls and rupee total.
- [x] Cart persistence using `localStorage`.
- [x] JavaScript form validation with helpful errors.
- [ ] Run Lighthouse on the deployed URL and record actual Performance, Accessibility, Best Practices and SEO scores here.
- [ ] Add actual laptop and phone screenshots above.

**Image note:** Food and kitchen photos load from Unsplash over the internet. For a fully self-contained deployment, download appropriately licensed/compressed image files, place them in `assets/`, and update the image paths.


## Task 05 — Accessibility & Performance Capstone

See [LIGHTHOUSE-REPORT.md](LIGHTHOUSE-REPORT.md) for the initial Lighthouse scores, improvements made and instructions for recording the final audit. The supplied initial scores are Performance 88, Accessibility 96, Best Practices 96 and SEO 100. Re-run Lighthouse after deployment and fill in the actual after scores.
