# Walking Stick Nagina

Premium Astro catalogue and enquiry-first website for Walking Stick Nagina — Bhure Bhai Lathi Wale, established 1965.

## Run locally

```bash
npm install
npm run dev
```

## Catalogue maintenance

Product records live in `src/data/products.ts`. Add a record with a unique `slug`, point `image` to a file in `public/catalogue`, and the product page plus collection listing are generated automatically. Replace catalogue images in `public/catalogue` with clean original photography when supplied; layouts do not need to change.

Business contact details are intentionally not invented. Configure them in the footer/contact/wholesale pages once the owner provides approved phone, email and WhatsApp details.

## Approved image slots

Replaceable media is centralized in `src/config/assets.ts`.

| Slot | Filename | Folder | Recommended dimensions |
|---|---|---|---|
| Homepage banner | `walking-stick-hero.jpg` | `public/media/hero/` | 2400 × 1200 px |
| Collection images | `wooden-walking-sticks.jpg`, `hand-carved-walking-sticks.jpg`, `curved-handle-walking-sticks.jpg`, `traditional-lathis.jpg`, `bamboo-walking-sticks.jpg`, `police-lathis.jpg` | `public/media/collections/` | 1600 × 1200 px |
| Workshop images | `workshop-overview.jpg`, `raw-wood.jpg`, `artisan-at-work.jpg`, `finishing.jpg` | `public/media/workshop/` | 1800 × 1200 px |
| Product images | filenames listed in `assetSlots.products` | `public/media/products/` | 1400 × 1750 px |
| Brand logo | `royal-gentleman-logo.png` | `public/brand/` | supplied master artwork |
| Founder portrait | `bhure-bhai-lathi-wale.png` | `public/founder/` | supplied master artwork |

Do not use promotional catalogue posters as primary photography. The existing catalogue references remain available only on product detail pages.
