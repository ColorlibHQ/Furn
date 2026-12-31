# Changelog

All notable changes to the Furn Shopify theme.

## 2.0.1 — 2026-12-31

### Fixed
- Unit prices read "$12.00 per 100 ml". The spaces around the amount were missing.
- Star ratings: the filled part is worked out in an order that cannot round a whole rating down to zero.

## 2.0.0 — 2026-12-30

### Read before updating
- **Customer accounts.** Shopify has deprecated legacy customer accounts, so this version no
  longer contains the old login, register, order and address pages. A store that still uses
  legacy accounts is moved to Shopify's current customer accounts when it publishes a theme
  without those pages. Customers then sign in with a code sent by email instead of a password.
- **New design.** Every page has a new layout. Add 2.0 next to your live theme, set it up in the
  editor, then publish it.
- **Page banners are gone.** Inner pages now start with a breadcrumb trail and the title. Room
  and category pages use the collection's own photo.

### Added
- Room hero: a wide room photo with a text panel over its corner and one product beside it.
- Rooms: an uneven photo grid of collections with the number of products in each.
- Materials: customers pick oak, walnut or linen and see a close-up, care notes and a link.
- Delivery steps: what happens between the order and the doorstep.
- Dimensions block: a drawing to scale and a table, filled in from product metafields, with a
  switch between cm and inches. Variants can have their own measurements.
- Delivery estimate block: turns a lead time in weeks into a date.
- Product cards show the material and the width, when the product has them.
- Fabric and finish samples with their names on the product page.
- Photos of your rooms in the main menu.
- Sections: video, questions and answers, testimonials, and local pickup availability.
- Gift cards: send to someone else, with a message and a delivery date. The gift card page now
  has a QR code, a copy button and Apple Wallet.
- Shop Pay Installments on the product page and in the cart, for stores that have it.
- Quick add for products with one option: choose the fabric or finish on the card.
- Parallax switch for the photo banner and image with text. It is plain CSS, and it stays still for
  visitors who ask their device for less motion.
- Shopify's account menu in the header.
- Three complete styles, each with four colour schemes: Furn, Furn Moss and Furn Dusk.
- Minimum, maximum and step quantities on product pages and in the cart, where a product has them.
- Shopify's standard storefront events, so apps and assistants can follow and update the cart.
- A page template for questions and answers.

### Changed
- New typography and colours. Every text and button colour in the three styles meets WCAG AA.
- Product photos are wide instead of tall, on cards, in the cart and in the gallery.
- Tabs above the product grid are buttons that scroll sideways on phones.
- Filters are in a drawer on every screen size, show the number of matching products, and are
  announced to screen readers.
- Changing a variant updates price, stock, measurements, instalments and pickup without
  reloading the page.

### Removed
- Legacy customer account templates and sections (see above).
- The page banner section.
- Shop texts that nothing used.

## 1.0.1 — 2026-12-30

### Fixed
- The header was squashed to the left of the page with a blank band under it. Its section
  class had the same name as a layout class.
- The sticky header did not stay on screen while scrolling.
- Mega menus opened partly off the left edge of the screen.
- The category grid used its phone column count on desktop.
- Product page controls had no space between them.
- Product pages said "Taxes included" in every store. The note now follows the store's tax
  settings.
- Asking for more than is in stock failed silently in the cart. It now shows Shopify's
  message and restores the real quantity.
- After one filter was used on a collection page, sorting and further filters did
  nothing, and the tags for removing a filter did not appear.
- The search button sat outside its field on the search page.
- The password page showed the full store header, menu and cart.
- Two settings held values Shopify can reject on upload.

## [1.0.0] — 2026-09-09

First release. Furn ported from the Colorlib HTML template onto Shopify's
theme-blocks architecture, sharing its foundation with Fashe 2.0.

### Added

- 19 JSON templates, 38 sections, 14 blocks, 18 snippets.
- `page-header` section — image banner with the page title and a breadcrumb
  trail, wired into every inner template. Emits `BreadcrumbList` JSON-LD.
- `tabbed-collections` section — the "Popular products" grid with one
  collection per tab. Panels render server-side, so the grid works without
  JavaScript and tab switching makes no request. Implements the ARIA tabs
  pattern including arrow-key, Home and End navigation.
- `heading` colour in every colour scheme, so headings can differ from body
  copy. Falls back to the text colour when unset.
- `show_title` on the eight `main-*` sections, so a template using
  `page-header` does not end up with two `<h1>` elements.

### Fixed in the shared design system

Building the HTML edition on the same stylesheet surfaced three bugs that were
also present in Fashe, and are fixed in both:

- `.h4`, `.h5` and `.h6` utility classes were never defined — only `.h0`
  through `.h3`. Seven places in the theme use them, so those headings had been
  rendering one size too large.
- `.nav__link` was `display: block`, so the chevron on a dropdown link wrapped
  onto its own line.
- The HTML edition's `money()` used `toFixed(2)` while the server-rendered
  markup used a thousands separator, so four-figure prices disagreed between
  the two. Latent in Fashe, whose prices all sit under $1,000.

### Notes

- `shopify theme check`: 98 files, 0 offenses.
- Assets are two files totalling 64 KB unminified: `base.css` (41 KB) and
  `theme.js` (24 KB). No framework, no jQuery, no CDN dependency.
- The source HTML template loads **16 stylesheets and 27 scripts**, among them
  jQuery 1.12.4, Bootstrap 4, Owl Carousel, Slick, Slicknav, WOW.js, Magnific
  Popup, gijgo, lightSlider and Modernizr. Shopify permits none of that in a
  theme today, so this is a rewrite rather than a wrapper.
