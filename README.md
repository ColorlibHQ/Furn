<h1 align="center">Furn — free Shopify theme for furniture and homeware</h1>

<p align="center">
  A free Shopify theme for furniture, homeware and interiors stores, built in 2026 on
  Online Store 2.0 theme blocks.<br>
  No jQuery, no CSS framework, no third-party assets — one stylesheet and one ES module.
</p>

<p align="center">
  <a href="https://preview.colorlib.com/theme/furn-shopify/"><strong>Live preview</strong></a> ·
  <a href="https://colorlib.com/wp/themes/furn-free-shopify-furniture-theme/"><strong>Download &amp; FAQ</strong></a> ·
  <a href="https://colorlib.com/wp/free-best-shopify-themes/"><strong>More free Shopify themes</strong></a>
</p>

<p align="center">
  <img alt="Shopify theme check: 0 offenses" src="https://img.shields.io/badge/theme%20check-0%20offenses-success">
  <img alt="Online Store 2.0" src="https://img.shields.io/badge/Online%20Store-2.0%20theme%20blocks-5A31F4">
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-none-success">
  <img alt="Theme size 103 KB" src="https://img.shields.io/badge/size-103%20KB-informational">
</p>

<p align="center">
  <img src=".github/screenshots/hero.jpg" alt="Furn free Shopify furniture theme — homepage with a wide room photo, a text panel over its corner and a chair beside it">
</p>

## Preview

**[preview.colorlib.com/theme/furn-shopify](https://preview.colorlib.com/theme/furn-shopify/)**

The demo runs this repository's own Liquid, CSS and JavaScript in your browser, with a sample
shop standing in for Shopify. The cart, filters, sorting, search, gift cards and all three
styles work. Checkout, payments and customer accounts belong to Shopify, so the demo stops there.

| | |
|---|---|
| <img src=".github/screenshots/collection-page.jpg" width="420" alt="Living room page: a wide room photo, then a grid of sofas and chairs with material, width and fabric colours"> | <img src=".github/screenshots/product-page.jpg" width="420" alt="Sofa page with named fabric samples, a finish date and a drawing with measurements"> |
| **Room page** — the collection's photo, then filter by category, fabric, size and price | **Product page** — fabric samples, finish date and a drawing to scale |
| <img src=".github/screenshots/materials.jpg" width="420" alt="Six material samples beside a large close-up of oak with care notes"> | <img src=".github/screenshots/cart-drawer.jpg" width="420" alt="Ajax cart drawer sliding in over the storefront"> |
| **Materials** — choose a sample, see it up close | **Cart drawer** — ajax, no page reload |
| <img src=".github/screenshots/style-moss.jpg" width="420" alt="Homepage in the Furn Moss style: green, ochre, serif headings and square corners"> | <img src=".github/screenshots/style-dusk.jpg" width="420" alt="Homepage in the Furn Dusk style: dark blue with amber buttons and round corners"> |
| **Furn Moss** — green and ochre, serif headings, square corners | **Furn Dusk** — dark blue and amber, round corners |

<p align="center">
  <img src=".github/screenshots/mobile-view.jpg" width="270" alt="Furn Shopify theme on a mobile phone: a room photo with the text panel over its lower edge">
  <br><b>Mobile</b> — drawer navigation, scroll-snap carousels, thumb-sized tap targets
</p>

<details>
<summary>The whole homepage</summary>
<br>
<img src=".github/screenshots/homepage-full.jpg" width="720" alt="Full-length screenshot of the Furn Shopify theme homepage">
</details>

Photos in the demo and screenshots come from [Unsplash](https://unsplash.com/) and are
[credited here](https://preview.colorlib.com/theme/furn-shopify/pages/credits). They are not part of the theme.

## What you get

- **A homepage built around rooms** — a wide room photo with one product beside it, an uneven
  grid of rooms, tabs for your categories and a carousel for what is ready now.
- **Dimensions with a drawing** — a front and side view to scale, drawn from the product's own
  measurements, with a table and a switch between cm and inches.
- **A date instead of "4 to 6 weeks"** — give a product a lead time and its page shows when it
  will be ready.
- **Materials** — a section where customers pick oak, bouclé or leather, see it up close and
  read how to look after it.
- **Fabric and finish samples with names**, driven by your own Shopify product options.
- **Wide product cards** with the material, the width and the available colours.
- **Three complete styles** — Furn (white, blush and navy), Furn Moss (green and ochre) and
  Furn Dusk (dark blue and amber). Each has four colour schemes you can apply per section.
- **Filterable collections** — category, fabric, size and price, with sorting, through
  Shopify's free Search & Discovery app.
- **Product pages built from blocks**, each one movable in the editor.
- **Ajax cart drawer** with quick add from the product grid.
- **Local pickup and Shop Pay Installments**, shown when your store has them switched on.
- **Gift cards** — recipient, message and delivery date, with a QR code on the card itself.
- **Predictive search** — products, collections, articles and pages as you type.
- **Breadcrumbs** on every inner page, marked up as `BreadcrumbList`.
- **Multi-currency and multi-language** through Shopify Markets.

## Measurements and delivery dates

These parts read product metafields. Add the definitions once in **Settings → Custom data →
Products** (and **Variants**, if sizes differ), then fill them in on each product. Leave any of
them empty and that part of the page stays hidden.

| Namespace and key | Type | Used for |
|---|---|---|
| `custom.material` | Single line text | Line under the title, and on cards |
| `custom.width` `custom.depth` `custom.height` | Decimal | Drawing, table, and the width on cards |
| `custom.seat_height` | Decimal | Drawing and table |
| `custom.weight` | Decimal | Table |
| `custom.shape` | Single line text: `sofa` `chair` `stool` `table` `storage` `shelf` `lamp` `bed` | What the drawing shows; a plain box when empty |
| `custom.lead_time_weeks` | Integer | "Made to order, ready around …" |

Width, depth, height, seat height and weight also work on variants. Choose cm and kg or inches
and pounds in **Theme settings → Product cards**.

## Who it is for

The design is calm and photo-led — deep navy on white and blush, with one coral accent —
which suits stores where a customer has to picture the piece in their own room:
furniture makers and retailers, homeware and interiors, lighting, rugs and soft furnishings,
independent showrooms.

Furniture is a considered purchase. People measure a room, compare finishes, worry about the
stairs, and come back three times before they buy, usually on a different device each time.
The theme is arranged around that rather than around impulse checkout:

- **Fabric and finish sit where the decision happens.** Samples come from your own Shopify
  product options and carry their names, so "Oat bouclé" is one tap rather than a dropdown.
- **Measurements are drawn, not buried.** The drawing keeps the real proportions, so a customer
  sees at once how deep a sofa is compared with its width.
- **Room-first browsing.** Rooms have photos in the menu and on the homepage, and every room
  page opens with its own picture.
- **Lead time up front.** The date a piece will be ready sits under the buy button, so a
  six-week wait is not a surprise at checkout.

If you sell hundreds of small, near-identical SKUs where dense listings matter more than
photography, a more compact theme will serve you better.

## What it is, technically

Furn is a **theme-blocks theme** — the newest Shopify theme architecture, the same generation
as Shopify's Horizon themes. Merchants can add, remove, reorder and nest blocks inside
sections directly in the theme editor, including on the product page, which older free themes
only allow on the homepage.

| | |
|---|---|
| Architecture | Theme blocks + JSON templates + section groups |
| Editable in the theme editor | Every template |
| `shopify theme check` | **0 errors, 0 warnings** across @FILES@ files |
| Stylesheets | 1 — `base.css`, @CSS@ KB unminified |
| Scripts | 1 — `theme.js`, @JS@ KB unminified, an ES module |
| jQuery | none |
| CSS framework | none — ~@LINES@ lines of plain CSS |
| Carousels | CSS scroll-snap |
| Drawers and pop-ups | native `<dialog>` |
| Icons | inline SVG |
| External CDN requests | none |
| Build step | none — no Sass, no bundler, no minification |
| Download size | @ZIP@ KB zip |

The original Furn HTML template loads 16 stylesheets and 27 scripts, among them jQuery 1.12.4,
Bootstrap 4, Owl Carousel, Slick and Magnific Popup. None of that is here.

## Installing

Get the zip from the
**[theme page](https://colorlib.com/wp/themes/furn-free-shopify-furniture-theme/)** (or from
the [Releases](../../releases) tab here), then upload it in **Online Store → Themes → Add
theme → Upload zip file**. Do not unzip it first — Shopify expects the archive. Click
**Customize** to set your logo, colours and menus, and **Publish** when you are happy.

Because Furn uses theme blocks, almost everything after that is drag-and-drop inside the
theme editor: add a section, drop blocks into it, reorder them, and set a colour scheme per
section.

To work on it locally:

```bash
npm install -g @shopify/cli
shopify theme dev --store your-store.myshopify.com   # live preview
shopify theme check                                  # lint (currently: 0 offenses)
shopify theme push                                   # upload
```

## Structure

```
assets/          base.css (design system), theme.js (custom elements)
blocks/          @BLOCKS@ theme blocks — reusable and nestable across sections
config/          settings_schema.json, settings_data.json (3 styles, 4 colour schemes each)
layout/          theme.liquid, password.liquid
locales/         en.default.json (@T1@ storefront strings)
                 en.default.schema.json (@T2@ theme-editor strings)
sections/        @SECTIONS@ sections + 2 section groups (header, footer)
snippets/        @SNIPPETS@ shared partials (product card, price, cart, facets, drawing…)
templates/       @TEMPLATES@ JSON templates + gift_card.liquid
```

### Sections specific to Furn

Furn shares its foundation with [Fashe](https://github.com/ColorlibHQ/Fashe). These parts are
its own:

| Section or block | What it does |
|---|---|
| `room-hero` | Wide room photo, a text panel over its lower corner and one product in the column beside it. |
| `rooms` | Uneven photo grid of collections with product counts. The last row is always full, whatever the number of rooms. |
| `materials` | Material samples as tabs, each with a large photo, care notes and a link. Works with the arrow keys. |
| `delivery-steps` | The steps from order to doorstep on a line. |
| `tabbed-collections` | A product grid where each tab is a collection. Every panel renders on the server, so switching costs no request. |
| `dimensions` (block) | Drawing to scale and a table from metafields, in cm or inches. |
| `delivery-estimate` (block) | Lead time in weeks turned into a date. |

### Theme blocks

`blocks/` holds blocks merchants can place in any section that accepts `@theme`:

`title` `vendor` `material` `price` `variant-picker` `quantity` `buy-buttons` `inventory`
`delivery-estimate` `dimensions` `description` `accordion` `heading` `text` `button` `image`
`group`

`group` accepts child blocks, so layouts can be nested without code.

### JavaScript

One ES module, all behaviour as custom elements that do nothing when their element is absent.
Filtering, cart updates and search results go through the Section Rendering API, so Liquid
stays the single source of truth for markup.

### Design tokens

Furn's own navy, blush and coral, sharpened until every text and button colour meets WCAG AA:
ink `#1b2253`, blush `#f8ebe6`, coral `#c9421f`. Bricolage Grotesque for headings, DM Sans for
text, 14px corners on photos and 8px on buttons.

Every colour, font and radius above is a theme setting — none of it is hard-coded in the
stylesheet.

### Performance notes

- One stylesheet, one module script, zero external requests.
- All images use `image_tag` with `srcset`, `sizes`, explicit dimensions and lazy loading;
  the room hero and the first product image are `eager` + `fetchpriority="high"`.
- Carousels and the product gallery are CSS scroll-snap — no carousel library.
- Drawers are native `<dialog>`, so focus trapping, `Esc` and inert backgrounds come free.
- Motion is disabled under `prefers-reduced-motion`.

### SEO and structured data

Product, BlogPosting and BreadcrumbList JSON-LD; exactly one `<h1>` per page and a clean
heading order under it; canonical URLs; Open Graph and Twitter card tags; responsive images
whose alt text comes from your product data. Breadcrumbs appear on every inner page and are
marked up so they can show in search results.

The theme cannot do the rest for you — your product copy, images and apps still decide the
final result — but it does not work against you, and there is no render-blocking library
stack in front of the first paint.

### Accessibility

Skip link, visible focus rings, labelled form inputs, `aria-current` navigation, arrow keys in
search suggestions, tabs and material samples, touch targets of at least 24px, a text version of
every dimension drawing, and announcements when filters or the cart change.

## FAQ

<details>
<summary><b>Is Furn really free?</b></summary>

Yes. Free to download and free to use, with no purchase, no subscription and no trial. There
is no footer credit you have to pay to remove and nothing held back for a paid tier. Use it
on as many Shopify stores as you like, including client stores, and modify it as much as you
need to — the only thing we ask is that you do not repackage and resell the theme itself.
</details>

<details>
<summary><b>Do I need a paid Shopify plan?</b></summary>

You need an active Shopify plan to publish any theme on a live store, Furn included — that is
Shopify's charge, not ours. You can upload and preview it during a Shopify trial or on a
development store at no cost, and everything the theme does works on Shopify's entry-level
plans.
</details>

<details>
<summary><b>Do I need to know how to code?</b></summary>

No. Sections, blocks, colours, fonts, menus, images and layout are all set from Shopify's
theme editor. Because Furn is built on theme blocks you can add, reorder and nest content on
every template, including the product page. Touching Liquid is optional, not a prerequisite.
</details>

<details>
<summary><b>Which apps does it need?</b></summary>

None to run. Product filtering on collection pages uses Shopify's free first-party Search &
Discovery app, and multi-currency uses Shopify Markets. Both are made by Shopify, both are
optional, and no paid third-party app is required for the theme to function.
</details>

<details>
<summary><b>What is the difference between this and the HTML version of Furn?</b></summary>

Different designs and different platforms since version 2.0. This is a Shopify theme written in
Liquid that runs on a Shopify store with real products, a cart and checkout. The
[Furn HTML template](https://colorlib.com/wp/template/furn/) is a **paid**, plain static site
you can host anywhere, and it keeps the original layout. This Shopify theme is the free one.
</details>

<details>
<summary><b>Can I edit the code?</b></summary>

Yes, and it is designed to be readable. There are exactly two asset files — `base.css` and
`theme.js` — with no build step, no minification and no Sass to compile, so what you see in
Shopify's code editor is what runs. Work in the admin code editor or locally with the
Shopify CLI.
</details>

## Known gaps

- Only English ships. Both locale files are complete and fully keyed, so adding a language is
  a matter of translating `en.default.json` and `en.default.schema.json`.
- Tested with a local renderer that runs the theme's Liquid against a sample shop, not yet on a
  live store with real inventory.

## Contributing

Issues and pull requests are welcome. Please run `shopify theme check` before opening a PR;
the theme is at zero offenses and should stay there.

## Licence

Free to use and modify on any number of Shopify stores, including stores you build for
clients. The one thing we ask is that you do not repackage and resell the theme itself as
your own product.

Note that the [Furn HTML template](https://colorlib.com/wp/template/furn/) the first version was
ported from is a **paid** template — this Shopify theme is the free one. Demo imagery is from
Unsplash and is not redistributed with the theme.

## Credits

Built by [Colorlib](https://colorlib.com). Version 1 was based on the
[Furn HTML template](https://colorlib.com/wp/template/furn/); architecture shared with the
[Fashe Shopify theme](https://github.com/ColorlibHQ/Fashe).
