# 📦 Samsung Energy Label Product Cards
A stand-alone React component for rendering Samsung product cards with energy labels, product information, and purchase links.
Developed as part of a **frontend + UX assignment** where the goal was to:

- Fetch and merge product data from **Samsung Hybris APIs.**

- Display product information, pricing, and EU-required energy labels.

- Deliver a stand-alone widget that can be integrated into **AEM (Adobe Experience Manager).**

- Ensure non-developers can easily update SKUs without editing code.


## 🚀 Features
- Fetches product data from **two APIs**:
  - `getSimpleProductsInfo`
  - `product/card/detail/hybris`
- Displays:
  - Product image
  - Model name + color + memory
  - Price
  - Energy label (linked to PDF)
  - Product information sheet (linked to PDF)
  - “Köp nu” link
- **Responsive layout** (flex-based, mobile-first).
- **Scoped CSS** (namespaced with `cdo-de-tv1-`) to avoid conflicts in AEM.
- **Graceful fallbacks** for loading, errors, and missing data.
- **Accessibility**: ARIA labels for links, alt text for images.
- Code-split with `React.lazy` + `Suspense` for performance.

 
## 🌳 File tree

```
src/
 ├─ components/
 │   └─ productCards/
 │       ├─ ProductCard.jsx
 │       ├─ ProductInfoCard.jsx
 │       ├─ productCards.css
 │
 ├─ lib/
 │   └─ fetch.js       # API calls + data merge
 │
 ├─ App.jsx            # Main entry, fetches data + renders cards
 ├─ App.css            # Container styles
 ├─ Index.css 
 └─ main.jsx           # Mounts component into DOM
 ```


## ⚡ Getting started (local development)
1 .  Install dependencies

```
npm install
```

2 . Run locally
```
npm run dev
```
*Additional information read on the end of the readme file*

3 . Build for production
```
npm run build
```

Outputs static files to `/dist`:
- `product-cards.js` (bundle) (ESM)
- `product-cards.css` (scoped styles)
- dist/product-cards.umd.cjs (UMD)
- Additional `*-*.js` files (lazy-loaded chunks)

      Why multiple files? We use React.lazy(); Vite code-splits those components. When you load product-cards.js, the browser automatically fetches those chunks. No extra work required—just upload all files to the same folder.



## 🧩 Integration in AEM (or other CMS)

1. Upload the built files `product-cards.js`, `product-cards.css` **all** `*-*.js` to AEM DAM or a CDN.

2. Add them to the page template:
```
html

<link rel="stylesheet" href="/path/to/product-cards.css" />
<div id="cdo-de-tv1"data-skus="SM-S931BLBDEUB,SM-S937BLBDEUB,SM-S936BDBDEUB"></div>
<script src="/path/to/product-cards.js"></script>
```

3. Insert the mount point anywhere on the page:

```html

<div id="cdo-de-tv1" data-skus="SM-S931BLBDEUB,SM-S937BLBDEUB,SM-S936BDBDEUB"></div>
```

The component automatically reads the `data-skus` attribute and fetches the corresponding products.

👉 **No code editing required** — a Web Publisher can update SKUs directly in the CMS editor.

## 🛠️ Tech stack & decisions
- **React** → modular, reusable components.

- **Vite** → fast dev environment, simple build output.

- **Vanilla CSS (scoped)** → avoids adding heavy CSS frameworks like Tailwind for a single widget.

- `Promise.allSettled` → resilient API calls (won’t break if one endpoint fails).

- **Accessibility first** → semantic HTML, ARIA labels.

- **Performance** → lazy load details view, scoped CSS, optional external React peer dependency.


## ✅ Future improvements
- Add skeleton loaders instead of plain “Laddar…” text.

- Improve error messaging with retry option.

- Provide config file (JSON) for publishers instead of inline attributes.

## Additional information

**When running in development mode make sure to first uncoment the necessary code in the following files marked with OBS!!!**
- `src/index.css`
- `src/lib/fetch.js`