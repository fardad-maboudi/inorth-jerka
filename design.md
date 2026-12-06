# RUMA (روما) Luxury Atelier — design.md

Design source of truth for the storefront UI refinement. Agents must read this before touching any UI file.
Scope: **Home page**, **Product List page (`/shop/products`)**, **Product Detail page (`/shop/productdetail/:id`)**, **Cart page (`/shop/cart`)**, **Cart Drawer overlay**, and the shared components (`Header`, `Footer`, `ProductCard`, `ProductGrid`, `ProductSlider`, `Pagination`).

Stack (do not change): React 19, Vite 7, Tailwind CSS v4 (`@theme` / `@utility` in `src/index.css`), react-router-dom v7, TanStack Query, Framer Motion, Lucide React, Vite PWA. This is **not** Next.js.

---

## 1. Principles

1. **Editorial, not SaaS.** Warm, tactile Persian luxury atelier rhythm: generous breathing room, crisp high-contrast Persian typography, understated tonal surface layering.
2. **Warm, never stark.** No `#000`, no `#fff` grounds. Travertine paper (`#F7F3EB`), raw linen sand (`#EFE7DA`), warm-white cards (`#FFFDF9`), roasted espresso (`#231A15`), deep pine moss (`#1F2D24`), burnished copper (`#984F27`), and saffron gold (`#E6B85C`).
3. **Persian-first RTL.** Every layout decision is made in RTL (`dir="rtl"`) first. Use logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`).
4. **The server owns money.** The client displays server values; it never computes prices, discounts, totals, or stock. Use Persian digits (`۰۱۲۳۴۵۶۷۸۹`) and **تومان** consistently.
5. **Quiet, tactile motion.** `state-change`: `150ms ease-out`, `surface-enter`: `260ms cubic-bezier(0.2, 0, 0, 1)`, zero `transition: all`, transform/opacity/color only.
6. **Refine, don't rebuild.** Keep existing data hooks, routes, and hero banner design.

---

## 2. Color Tokens & Architecture (`src/index.css` `@theme`)

- **Paper & Sand (`paper`, `sand`, `card`):**
  - `paper`: `#F7F3EB` · `on-paper`: `#231A15` (global body canvas)
  - `sand`: `#EFE7DA` · `on-sand`: `#231A15` (layered sand containers, tiles, sidebar)
  - `card`: `#FFFDF9` · `on-card`: `#231A15` (crisp warm-white product cards and inputs)
  - `line`: `#E2D8C8` (soft warm borders and dividers)
  - `muted`: `#605E58` (secondary text, labels, breadcrumbs)
- **Editorial Bands (`espresso`, `moss-band`):**
  - `espresso`: `#231A15` · `on-espresso`: `#F7F3EB` (header CTAs, active chips, mid-grid editorial breaks, footer)
  - `moss-band`: `#1F2D24` · `on-moss-band`: `#F7F3EB` (shop hero band, philosophy section)
- **Accents (`copper`, `saffron`, `saffron-mist`, `copper-mist`):**
  - `copper` (`brand-600`): `#984F27` · `on-copper`: `#FFFFFF` (primary add-to-cart, links, consultation CTA)
  - `copper-soft` (`brand-400`/`500`): `#B5673B`
  - `copper-mist` (`brand-50`/`100`): `#F3E4DB` · `on-copper-mist`: `#341100` (active filter chips)
  - `saffron`: `#E6B85C` · `on-saffron`: `#231A15` (seasonal eyebrows, active category tiles, star ratings, cart badge)
  - `saffron-mist`: `#F5ECD7` · `on-saffron-mist`: `#231A15` (interior design tip card)
- **Status:**
  - `success`: `#2D5A3C` · `on-success`: `#FFFFFF`
  - `error`: `#BA1A1A` · `on-error`: `#FFFFFF`

---

## 3. Typography

- **Vazirmatn** across display, headline, title, body, and label roles (`--font-heading` and `--font-body`).
- **Playfair Display** (`--font-display` / `font-display`) strictly for subtle Latin brand wordmarks (`RUMA ATELIER`, `COLLECTIONS`, `STYLE PAIRINGS`, `OUR PHILOSOPHY`, `CURATE`).
- **Critical Persian Typography Rules:**
  - **Never** apply `letter-spacing` (`tracking-tight`, `tracking-wide`) or `text-transform` to Persian text.
  - `letter-spacing` (`3px` / `0.42em`) is strictly for Latin text (`dir="ltr"` / `font-display`).
  - Apply `text-balance` / `text-pretty` to headings and editorial copy.
  - Format prices & digits using `formatPrice`, `formatMoney`, `formatNumber` (Persian digits + `تومان`).

---

## 4. Layout, Shapes & Motion

- **Grid:** `max-w-7xl` (`container-max`) on desktop, 4px/8px spacing rhythm, `section` = `56px` (`py-14`).
- **Shapes:**
  - Product cards & tip cards: `rounded-2xl` (16px) with `rounded-xl` (12px) inner media.
  - Sand containers, filter sidebar, editorial bands, consultation CTA, and hero lifestyle frames: `rounded-3xl` (24px).
  - Filter chips, segmented sort pills, and primary/secondary CTA buttons: `rounded-full` (9999px).
- **Motion:**
  - `state-change`: `150ms ease-out`
  - `surface-enter`: `260ms cubic-bezier(0.2, 0, 0, 1)`
  - `EASE = [0.22, 1, 0.36, 1]` for Framer Motion entrances; full `prefers-reduced-motion` support.

---

## 5. Components

### 5.1 Product Card (`ProductCard.jsx`) — Redesigned
Redesigned based on user reference and Lovable Color Refresh specifications:
- **Card Geometry:** Soft rounded card container (`rounded-3xl bg-card p-3 sm:p-3.5 shadow-sm border border-line/70 hover:shadow-md hover:border-brand-400/50 transition-all duration-300 hover:-translate-y-1`).
- **Media Frame:** Clean 4:5 aspect ratio photo with rounded corners (`rounded-2xl overflow-hidden bg-sand/30`).
  - *User Correction 1:* **No wishlist (heart) button** on the card.
  - *User Correction 2:* **No outer background/padding behind the photo** (the photo directly fills the top area of the card with `rounded-2xl`).
  - *Hover Motion:* Single-image subtle composite zoom (`group-hover:scale-105 duration-700 ease-out`). Never flip or swap images on hover.
  - *Badges:* Server-driven rounded pills pinned to top-start (`bg-clay text-white` for sale, `bg-moss-900 text-on-moss` for new, `bg-espresso/90 text-cream` for out of stock).
- **Product Information Hierarchy:**
  - *Row 1:* Category name on start (right in RTL, `text-brand-600 font-medium text-xs`), rating on end (left in RTL, `۴٫۳ ★ (۱۵)` with saffron star `fill-saffron text-saffron`).
  - *Row 2:* Product title (`font-heading font-bold text-sm sm:text-base text-ink line-clamp-2 mt-1.5`).
  - *Row 3:* Color swatches preview if available (`size-3.5 rounded-full ring-1 ring-espresso/15 shadow-xs mt-2.5`).
- **Bottom Action Row:**
  - *Price on Start (Right):* Compare-at price struck through if present; current price in bold Persian digits (`font-heading text-base sm:text-lg font-black text-ink`) + `تومان`.
  - *Action Button on End (Left):* Circular copper plus button (`size-10 sm:size-11 rounded-full bg-brand-600 text-white shadow-md hover:bg-brand-700 hover:scale-105 active:scale-95`). Shows `Loader2` while adding, `Check` upon success.

### 5.2 Product List Page (`ProductList.jsx`) — Architecture
- **Moss Hero Band:** Rich `bg-moss-band` full-width container at page top with:
  - Cream/saffron breadcrumb trail.
  - Saffron seasonal eyebrow ("مجموعه‌ی پاییز و زمستان ۱۴۰۵").
  - Bold Estedad H1 ("همه محصولات" or active category name).
  - Editorial lifestyle interior photography on desktop with a tilted saffron callout badge ("این هفته: کالاهای تازه").
  - Frosted glass stat badges (total products, categories, authenticity guarantee).
- **Overlapping Category Tiles:** Cards that sit on the bottom boundary of the hero band (`-mt-8 sm:-mt-10 relative z-10`), horizontally centered on the page (`mx-auto flex justify-center`), with image thumbnail, title, and live product count. Active tile transitions to deep espresso with saffron text.
- **Sticky Translucent Toolbar:** `bg-paper/85 backdrop-blur-xl border-y border-line/70 sticky top-0 z-30`:
  - Search input with clear button.
  - Tactile segmented control for sorting with sand track and espresso active indicator.
  - Mobile filter drawer trigger with active count badge.
- **Active Filter Chips:** Warm copper-mist pills (`bg-brand-50 border border-brand-200 text-brand-900 rounded-full px-3 py-1 text-xs`) with individual removal and a "پاک کردن همه" action.
- **Layered Sand Filter Sidebar (Refined from User Corrections):**
  - Outer container: `bg-sand/75 rounded-3xl p-6 border border-line/70 shadow-sm space-y-5`. All 4 corners have full `rounded-3xl` (24px) border-radius with zero clipping or protruding badges.
  - No internal scrollbar: No `overflow-y-auto` or height restriction on the sidebar container.
  - **In-Stock Switch Card:** Elevated white card (`bg-card rounded-2xl px-4 py-3.5 shadow-sm border border-line/60`) with tactile switch (`bg-sand-deep` off, `bg-brand-600` on, sliding white thumb).
  - Dotted divider rules (`rule-dots`).
  - **Real Store Categories:** Curated pill tags (`bg-card text-ink` turning `bg-espresso text-cream` when active) for "همه محصولات" and each store category with counts.
  - **Real Server Attributes / Facets:**
    - Color facets (`رنگ` / `color`): Rendered in the 3-column circular swatches grid using `COLOR_SWATCH_MAP` with the real store values (`آبی`, `سفید`, `کرم`, `مشکی`), centered checkmarks on active state, and Persian labels underneath.
    - Other facets (`سایز` / `size`, `جنس` / `material`): Rendered as organic pill tags (`bg-card` turning `bg-espresso text-cream` on active).
  - Consultation CTA card in warm copper gradient below the filter card (`bg-copper-gradient rounded-3xl p-6 text-cream shadow-md`).
- **Editorial Grid Interstitials:**
  - Mid-catalog editorial band (`bg-espresso-band rounded-2xl p-6 sm:p-8 text-cream shadow-lg`) after 6 products.
  - Saffron-tinted interior design tip card (`bg-saffron-mist rounded-2xl p-6 border border-saffron/30`) after 10 products.
- **Progress Indicator & Pagination:**
  - Copper progress bar indicating `نمایش X از Y کالا` with smooth CSS transition.
  - Tactile number pagination bar.
- **Mobile Filter Drawer:**
  - Bottom sheet with touch grab handle, frosted backdrop, smooth slide entrance (`EASE`), category pills, attribute chips, and sticky footer action.

### 5.3 Product Detail Page (`ProductDetail/[id].jsx`) — Redesigned
- **Scroll-Linked Gallery Motion & Frame:**
  - *Container:* Spacious rounded sand frame (`rounded-3xl bg-sand/35 border border-line/70 p-5 sm:p-7 md:p-8`) stretching alongside the product details section.
  - *Floating Inner Image Card:* The image is sized slightly smaller within its container (`w-[85%] sm:w-[82%] max-w-[420px] aspect-4/5 rounded-2xl overflow-hidden shadow-sm border border-line/70 bg-card`), giving generous breathing room on all sides.
  - *Scroll-Linked Parallax:* When the user scrolls down, the image moves downward within its own container, following scroll position with spring physics (`useScroll`, `useTransform`, `useSpring`) until it aligns with the vertical bottom of the adjacent product details section (max travel ~370px). Disabled on mobile.
  - *Reliable Gallery:* Resolves via `resolveProductGallery(product, variant)` ensuring high-resolution editorial photography is displayed.
  - *Thumbnails Strip:* Responsive thumbnail strip positioned directly below the image inside the moving unit with tactile active ring (`border-brand-600 ring-2 ring-brand-600/30 scale-105`).
  - *Editorial Badges:* Rounded pill badges pinned to top-start (`bg-clay text-white` for sale, `bg-moss-900 text-on-moss` for new, `bg-espresso/90 text-cream` for out of stock).
- **Buy Box & Details Hierarchy:**
  - *Breadcrumbs:* Clean Persian breadcrumb trail with saffron chevrons (`ChevronLeft size={13}`).
  - *Eyebrow in Latin serif:* `RUMA ATELIER` (`dir="ltr"`).
  - *Heading:* Estedad font, `text-wrap: balance`, zero `tracking-tight`.
  - *Rating:* Saffron star (`fill-saffron text-saffron`) with Persian digits and review count in a warm pill.
  - *Price Card:* Bold Estedad numerals + `تومان`, compare-at price struck through if present, and sale pill.
  - *Dotted Divider:* `rule-dots` separator.
  - *Variants:* Tactile pill chips turning `bg-espresso text-cream` on selection.
  - *Key Attributes:* Clean elevated card with close spacing (`gap-3` and `min-w-16` for label, never `justify-between`).
  - *Quantity Stepper:* Rounded-2xl pill container with tactile `Plus`/`Minus` buttons (`active:scale-95`) and Persian digits.
  - *Primary CTA:* Prominent `btn-primary` with copper gradient / brand-600, spinner (`Loader2`), and check (`Check`) states.
  - *Assurances:* 3 trust cards in warm sand tiles (`bg-sand/40 border border-line/60 rounded-2xl p-3`) with copper icons in white plates.
  - *Accordions:* Integrated inside the details column (`rounded-2xl border border-line/70 bg-card`) with smooth 200ms ease-out Chevron rotation.
- **Editorial Consultation Banner:** Warm copper gradient card (`bg-copper-gradient rounded-3xl p-6 sm:p-8 text-cream shadow-md`) offering personalized assistance.
- **Related Products:** Curated 4-column rail using the redesigned `ProductCard`.

### 5.4 Cart Drawer & Cart Page (`CartDrawer.jsx` & `Cart.jsx`) — Redesigned
Refined based on user screenshot and editorial guidelines:
- **Cart Drawer (`CartDrawer.jsx`):**
  - *Geometry & Docking:* Anchored to `end-0` (left in RTL), `max-w-[430px] sm:max-w-[450px]`, `bg-card border-s border-line/80 shadow-2xl` with `EASE` slide-in.
  - *Header:* Bold Estedad heading ("سبد خرید") with rounded sand counter chip (`bg-sand/70 text-brand-700 border border-line/60 rounded-full px-2.5 py-0.5 text-xs font-bold`) and tactile circular close button (`size-9 rounded-full bg-sand/40 hover:bg-sand text-muted hover:text-ink active:scale-90 border border-line/50`).
  - *Value-Add Strip:* Warm sand ribbon with `Truck` icon ("ارسال سریع و بسته‌بندی نفیس روما به سراسر کشور").
  - *Item Tiles:* Elevated warm cards (`rounded-2xl bg-paper/50 border border-line/70 hover:border-brand-400/50 hover:bg-card p-3`). Rounded thumbnail with smooth scale hover (`rounded-xl overflow-hidden bg-sand/35 border border-line/60`).
  - *Item Stepper:* Organic pill stepper (`rounded-xl border border-line/80 bg-card p-0.5 shadow-2xs`) with tactile plus/minus buttons (`size-6 sm:size-7 rounded-lg active:scale-90`) and Persian bold digits.
  - *Item Trash:* Tactile soft button with hover red state (`size-7 rounded-lg text-muted/70 hover:text-state-error-ink hover:bg-rose-50 active:scale-90`).
  - *Footer:* Elevated white card footer (`border-t border-line/80 bg-card p-5 sm:p-6 shadow-lg space-y-4`). Total formatted with `formatMoney` and Persian numerals. Two tactile action buttons: "مشاهده سبد" (`btn-outline rounded-2xl py-3 active:scale-[0.98]`) on start (right in RTL) and "تسویه حساب" (`btn-primary rounded-2xl py-3 bg-espresso hover:bg-brand-600 text-cream active:scale-[0.98]`) on end (left in RTL). Reassurance strip at bottom ("ضمانت اصالت و امکان بازگشت ۷ روزه سفارش").
- **Cart Page (`Cart.jsx`):**
  - *Hero & Breadcrumbs:* Saffron chevron breadcrumbs (`خانه` > `فروشگاه` > `سبد خرید`), Latin serif eyebrow (`RUMA SHOPPING BAG`), Estedad H1 without `tracking-tight`, count summary, and quick "خالی کردن سبد" action.
  - *2-Column Layout:* Responsive grid on desktop (`grid lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_420px] gap-8`).
  - *Main Column:* Spacious item cards (`rounded-3xl bg-card border border-line/70 p-4 sm:p-6 shadow-xs`) with enlarged rounded photo, bold title, unit price, stock badge ("آماده ارسال"), tactile pill stepper, bold Persian line total, and delete action. Bottom assurance row with 3 warm sand tiles (ShieldCheck, Truck, RefreshCcw).
  - *Order Summary Column:* Sticky sidebar (`rounded-3xl bg-sand/40 border border-line/70 p-6 sm:p-7 shadow-sm space-y-6 lg:sticky lg:top-28`). Rounded coupon code box with "اعمال کد" button and active tag pill. Dotted separator (`rule-dots`). Cost breakdown (`dl`) with subtotal, discounts in terracotta (`text-clay`), taxes, and final total in bold Estedad digits. Primary checkout CTA (`btn-primary w-full rounded-2xl py-4 font-bold text-base bg-espresso hover:bg-brand-600`) with arrow.
  - *Curated Recommendations:* Curated 4-column rail ("شاید به این کالاها هم علاقه‌مند باشید") powered by `useProducts` using the redesigned `ProductCard`.

---

## 6. Motion & Interaction

- **Single Easing:** `EASE = [0.22, 1, 0.36, 1]` (`cubic-bezier(0.22, 1, 0.36, 1)`) from `src/lib/motion.js`.
- **Zero `transition: all`:** Explicitly declare compositor-safe properties (`transform`, `opacity`, `background-color`, `border-color`, `color`).
- **Tactile Button Press Feedback:** All interactive buttons receive `:active { transform: scale(0.98); }` (or `active:scale-95` on small circular icon buttons).
- **Hover Gating:** All hover states gated behind `@media (hover: hover) and (pointer: fine)`.
- **Entrance Animation:** Never animate from `scale(0)`; start from `scale(0.96–0.98)` or `scale(1.02)` with opacity.
- **Accessibility:** Full respect for `prefers-reduced-motion` across all components and marquee bands.

---

## 7. Data & Backend Rules

- All requests are same-origin relative: `/api/v1/apps/<VITE_APP_ID>/...`.
- Use the existing API layer (`src/api/plugins/ecommerce.js`) and TanStack Query hooks.
- Server owns money: never calculate prices, discounts %, taxes, shipping, or stock on the client.
- Skeletons must match exact dimensions of the loaded state (aspect 4:5) to prevent Cumulative Layout Shift (CLS < 0.1).

---

## 8. Learned Taste (from User Corrections)

1. **Category Tiles Quantity & Alignment (Home Page)**
   - Category strip showcases exactly 4 curated categories (`slice(0, 4)`). Category section header text remains start-aligned (`text-start`), preserving natural RTL editorial reading flow. The image containers are centered and square.

2. **Product Media Hover Stability (Storefront-wide)**
   - Never switch or crossfade to an alternate image on card hover. Maintain single-image stability and apply only subtle, composited image zoom (`scale(1.05)` with `cubic-bezier(0.22, 1, 0.36, 1)`).

3. **Curated Gift Edit Presentation (Home Page)**
   - Background image remains sharp overall. Localized espresso gradient scrim and feathered backdrop blur activates strictly behind the text in the lower ~70% of the card. Text glides upward slightly lower than vertical center.

4. **Motion Polish Guidelines**
   - Parallax is applied exclusively to the hero image layer, strictly limited to `<= 8%` vertical travel, disabled on mobile/touch, and disabled under `prefers-reduced-motion`. All buttons provide tactile `:active` feedback. Zero `transition: all` across components.

5. **Product Detail Spacing & Image Stability**
   - In product detail key attributes, label and value must sit close together with `gap-3` and `min-w-14`, never `justify-between` which flings them to opposite ends of the screen.
   - Product gallery must always resolve through `resolveProductGallery(product, variant)` to ensure high-resolution photography is always displayed.
   - Zero `tracking-tight` on Persian headings.

6. **Product Card Geometry & Elements (User Screenshot Correction)**
   - **No wishlist (heart) button:** The card header must omit any floating heart or wishlist button (User marking 1).
   - **No background/passepartout padding behind the photo:** The photo container must sit directly inside the card with `rounded-2xl` without an outer padding box or secondary background frame (User marking 2).
   - **Card structure:**
     - Top row: category label on start (right), review rating with saffron star on end (left).
     - Second row: bold Persian product title.
     - Third row: color swatch dots if variants/colors exist.
     - Fourth row: price on start (right) and circular copper plus button (`size-10 sm:size-11 rounded-full bg-brand-600 text-white flex items-center justify-center hover:scale-105 active:scale-95 shadow-md`) on end (left).

7. **Category Filter Sidebar (User Screenshot Reference & Corrections)**
   - The catalog filter sidebar uses a soft sand container (`rounded-3xl bg-sand/75 p-6 border border-line/70 shadow-sm space-y-5`).
   - All 4 corners possess uniform `rounded-3xl` curvature. No prototype badges (e.g. Pin 5 / 6) or negative positioning.
   - Zero internal scrollbars (`overflow-y-auto` removed) so the sidebar breathes naturally without browser scrollbars.
   - First control: Elevated white card for "فقط کالاهای موجود" with tactile pill toggle switch.
   - Preserves real store values:
     - Categories: Organic pill tags for all store categories.
     - Color attribute: 3-column circular swatches grid with actual store colors (`آبی`, `سفید`, `کرم`, `مشکی`), active checkmark, active ring, and Persian labels directly underneath.
     - Other attributes (e.g. `سایز` / `size`): Organic pill tags that turn espresso on active.
   - Separators between all sections use subtle dotted divider rules (`rule-dots`).

8. **Header Cart Button (User Reference Specification)**
   - Replaces the bare icon with a tactile dark espresso pill button: `rounded-full bg-espresso py-2 px-3.5 sm:py-2.5 sm:pr-4 sm:pl-3 text-xs sm:text-sm font-bold text-cream`.
   - Contains bold Persian label "سبد" alongside `<ShoppingBag size={16} strokeWidth={2} />`.
   - Floating circular copper badge (`bg-brand-600 text-white size-5 rounded-full ring-2 ring-paper shadow-xs`) at the top-left corner (`-top-1.5 -left-1.5`) displaying the live cart count in Persian digits.
