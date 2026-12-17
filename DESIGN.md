# Design System: Lux Bur (`luxbur-express`)

## Direction & World

- **Concept:** Nocturnal Pucallpa fast-food serving window tailored to **Lux Bur** (`LuxBurExpress`).
- **Mode:** Persuade (immediate menu showcase, studio photography + real *Alitas Mixtas con Tacacho* dish, interactive 5-layer real burger, and direct WhatsApp ordering).

## Palette

- **Ground (`charcoal`):** `#0D0D0D` (`#000000` pure black behind official emblem)
- **Primary Surface (`plancha`):** `#151515`
- **Interactive Surface (`ember`):** `#19120C` / `#1E1A17`
- **Primary Accent (`flame`):** `#FF6B00` (hover `#E05600`)
- **Secondary Accent (`amber-gold`):** `#F5B700`
- **Primary Ink (`warm-white`):** `#FAF8F5`
- **Secondary Ink (`stone`):** `#C8C0B4`

## Typography

- **Display (`--font-display`):** `Barlow Condensed` (600, 700, 800, uppercase)
- **Body / UI (`--font-sans`):** `Work Sans` (400, 500, 600, 700, `.tabular-nums`)

## Key Components & Behaviors

- **Hero:** Full-bleed dark-lit double burger (`hero-bg.jpg`), `LUX BUR` display heading, Pucallpa address/hours rail, and *Alitas Mixtas con Tacacho* specialty pill.
- **Marquee & Promos:** Continuous ticker + asymmetric cards for *Alitas Mixtas con Tacacho*, *Combo Familiar*, *Combo Para Dos*, plus 9 interactive quick-add house favorites alongside the 5-layer photorealistic `AnimatedBurger`.
- **Menu & Gallery:** Category-filtered catalog (`Hamburguesas`, `Broaster y Alitas`, `Salchipapas y Hot Dogs`, `Combos y Promos`, `Frappes y Bebidas`), search, and asymmetric dish gallery.
- **Location & Contact:** Clean black-framed Lux Bur emblem (`luxbur-emblem.jpg` without extra social strip), full address, hours, phone `+51 923 557 633`, email `smneyra060202r@gmail.com`, and Facebook link.
- **Floating WhatsApp & Navigation:** Side floating WhatsApp button auto-hides via `IntersectionObserver` when `#ubicacion` enters view; Back-to-Top (`↑`) button and mobile drawer smooth-scroll with fixed-header offset; GPU-only animations tuned for both high- and low-end phones.
