---
name: menocal.dev
description: The developer drawn as a live entity-relationship diagram on a green-grey drafting ground.
colors:
  drafting-ground: "#eef1ef"
  table-surface: "#f8faf9"
  ink: "#0e1512"
  muted-graphite: "#4b5852"
  faint-graphite: "#59655f"
  hairline: "#ccd5d0"
  header-band: "#e1e8e4"
  grid-dot: "#d2dad5"
  relation-mint: "#0a7a5a"
  accent-ink: "#ffffff"
  live-green: "#3b8a1e"
  dark-ground: "#0a0d0c"
  dark-surface: "#0f1412"
  dark-ink: "#e4ebe7"
  dark-muted: "#a0aca6"
  dark-faint: "#7f8b85"
  dark-hairline: "#222c28"
  dark-header-band: "#141b18"
  dark-grid-dot: "#17201c"
  dark-relation-mint: "#6fdcb4"
  dark-accent-ink: "#0a0d0c"
  dark-live-green: "#9bd65a"
typography:
  display:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.1rem, 8vw, 5.6rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.4vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.03em"
  headline-project:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 3.6vw, 2.75rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  lede:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.4
  data:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 400
    fontFeature: "tnum"
  data-small:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1
    fontFeature: "tnum"
rounded:
  table: "4px"
  focus: "2px"
spacing:
  head-y: "10px"
  cell-y: "12px"
  cell-x: "16px"
  block-gap: "40px"
  block-gap-lg: "48px"
  sub-section: "80px"
  project-gap: "96px"
  section: "clamp(72px, 10vw, 128px)"
  shell-max: "1200px"
  shell-gutter: "20px"
components:
  button:
    backgroundColor: "{colors.table-surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.table}"
    padding: "0 18px"
    height: "44px"
  button-primary:
    backgroundColor: "{colors.relation-mint}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.table}"
    padding: "0 18px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.drafting-ground}"
  button-sm:
    backgroundColor: "{colors.table-surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.table}"
    padding: "0 12px"
    height: "36px"
  button-icon:
    textColor: "{colors.muted-graphite}"
    rounded: "{rounded.table}"
    size: "44px"
  chip:
    backgroundColor: "{colors.table-surface}"
    textColor: "{colors.muted-graphite}"
    typography: "{typography.data-small}"
    rounded: "{rounded.table}"
    padding: "8px 10px"
  entity:
    backgroundColor: "{colors.table-surface}"
    rounded: "{rounded.table}"
  entity-head:
    backgroundColor: "{colors.header-band}"
    textColor: "{colors.ink}"
    typography: "{typography.data}"
    padding: "10px 16px"
  kv-cell:
    textColor: "{colors.ink}"
    padding: "12px 16px"
  link:
    textColor: "{colors.relation-mint}"
  nav-link:
    textColor: "{colors.muted-graphite}"
    typography: "{typography.label}"
    padding: "0 12px"
    height: "44px"
  nav-link-active:
    textColor: "{colors.relation-mint}"
---

# Design System: menocal.dev

## Overview

**Creative North Star: "The Live Schema"**

The site is an entity-relationship diagram of one developer. The hero draws it literally: a `developer` record whose fields fill row by row, then relations that draw out to `experience`, `projects` and `stack` tables, each of which links to its section. Every later section is one of those tables opened up: content sits as records in hairline tables on a dotted green-grey drafting ground, never in floating cards.

Density is calm and technical. A grotesk carries the voice (the name at heavy weight, headings at semibold); every datum (field names, dates, stack, metrics, counts) is monospace. One mint green accent, derived from the site icon, means "this connects": relations, links, the primary action, the current section. A separate, yellower green marks live status only. Everything else is ink and graphite on a pale green-grey ground, near-black in dark mode.

Schema notation is a seasoning, not a wallpaper. Primary/foreign-key markers and crow's-foot relations live in the hero diagram and in one real foreign-key link in Experience; section headers carry only their heading. Depth is hairlines and tone steps, never shadows.

**Key Characteristics:**
- Content blocks are entity tables: a tinted header band with a lowercase mono table name and a plain count, hairline rows beneath.
- 1px hairline borders, 4px corners, flat surfaces, no shadows.
- Grotesk for voice, mono for data; the split is strict.
- One mint green accent for relations, links, the filled primary button and the active nav item; a separate live green for the status dot only.
- Orthogonal relation lines with crow's-foot ends and cardinality labels, reserved for the hero diagram.
- Light and dark themes are full token swaps under `.dark`, not inversions.

## Colors

A near-monochrome green-grey palette (neutrals sit around hue 165) with a single mint green accent taken from the site icon. Every value is a CSS custom property on `:root`, swapped wholesale under `.dark`.

### Primary
- **Relation Mint** (light `relation-mint`, dark `dark-relation-mint`): lit relation paths and the lit table outline in the hero, the `PK` marker and the `FK` marker, text links, the filled primary button, the active nav item, the "view …" link in the schema, focus outlines and text selection. Deliberately darker and cooler than the familiar Supabase green so it reads as this site's own.
- **Accent Ink** (light `accent-ink`, dark `dark-accent-ink`): text on a mint fill (primary button, selection). White in light mode, ground-black in dark mode.

### Tertiary
- **Live Green** (light `live-green`, dark `dark-live-green`): the status dot only, `open to work` in the developer table and `in production` on the flagship project. Never text, never a fill, never a border.

### Neutral
- **Drafting Ground** (`drafting-ground` / `dark-ground`): the page background under the dot grid; the sticky header at 85% opacity; the text colour of the primary button on hover.
- **Table Surface** (`table-surface` / `dark-surface`): the fill of every entity table, screenshot frame, chip and secondary button.
- **Header Band** (`header-band` / `dark-header-band`): the tinted band atop every entity table and the outcomes table's column header row.
- **Ink** (`ink` / `dark-ink`): headings, record values, dates in Experience, the primary button's hover fill.
- **Muted Graphite** (`muted-graphite` / `dark-muted`): running prose, ledes, job titles, chip text, inactive nav and the theme toggle.
- **Faint Graphite** (`faint-graphite` / `dark-faint`): field names, counts, captions, places, struck "before" values, idle relation strokes, bullet and "became" arrows.
- **Hairline** (`hairline` / `dark-hairline`): every border and row separator; the scrollbar thumb.
- **Grid Dot** (`grid-dot` / `dark-grid-dot`): the 1px dots of the 22px background grid.

### Named Rules
**The Relation Colour Rule.** Mint means "this connects": a relation, a link, the primary action, the current section. If an element does not lead somewhere, it is not mint.

**The Two Greens Rule.** Relation Mint and Live Green are different tokens with different jobs. Live Green appears only as the 7-8px status dot; it never substitutes for the accent, and the accent never marks status.

## Typography

**Display Font:** Schibsted Grotesk (next/font, `--font-schibsted`, with ui-sans-serif / system-ui fallback)
**Body Font:** Schibsted Grotesk
**Label/Mono Font:** JetBrains Mono (next/font, `--font-jetbrains`), always with tabular numerals

**Character:** A dense, newsy grotesk with negative tracking gives the person a confident voice; the mono turns every datum into a schema value, so the two faces read as "person" and "record".

### Hierarchy
- **Display** (800, clamp 3.1-5.6rem, 0.92, -0.04em): the name in the hero, and nothing else.
- **Headline** (600, clamp 2-3.25rem, 1.0, -0.03em): section headings, alone in the section header. The contact sign-off is a sibling (600, clamp 2.2-4rem, 1.0, -0.035em).
- **Headline, project** (600, clamp 1.9-2.75rem, 1.0, -0.03em): the flagship project name; the secondary project steps down to clamp 1.7-2.25rem.
- **Title** (600, 1.45rem, 1.25, -0.02em): sub-section headings and employer names (1.5rem); 16px 600 for architecture sub-points.
- **Lede** (400, 18px, 1.6, muted): contact copy and project or About summaries. The hero role line scales clamp 1.1-1.3rem at 1.5; the About opening line is 1.3rem 500 in ink.
- **Body** (400, 16px, 1.6, muted): explanatory prose capped at 68ch. **Body small** (400, 15px, 1.6): bullet points, sub-section notes, task names.
- **Label** (500, 14px): nav links and key/value values (`dd`). Job titles are 16px 500 in muted.
- **Data** (mono 400, 13px): field names (faint), table names (600, ink), counts, dates, hero meta line.
- **Data small** (mono, 12px): chips, figure captions, outcomes column headers, the FK link, the footer line.

Text sizes outside the display clamps sit on a fixed scale: 12, 13, 14, 15, 16, 18px.

### Named Rules
**The Four Weights Rule.** 800 belongs to the hero name alone. Headings are 600; nav links and record values 500; body 400. Buttons, links and table names use 600 as emphasis, never 700 or 800.

**The Data Wears Mono Rule.** Field names, identifiers, numbers, dates, stack names, counts and metrics are JetBrains Mono. Sentences and the names of people, companies and products are Schibsted Grotesk.

**The Lowercase Schema Rule.** Table names, field names and column headers are lowercase as in a database (`fsy_management`, `with the app`), never uppercase-tracked labels.

## Layout

One centred shell (max 1200px, gutter max(20px, safe-area inset)) on a 12-column grid that activates at `lg` (1024px). Typical splits: 5/7 in the hero (copy / schema), 7/5 for the flagship screenshot and its facts, 4/8 for a sub-section heading beside its table, 7/5 in Stack, 3/5/4 in About. Below `lg` everything stacks to one column.

Rhythm: sections open with `section` top space and a 112px scroll margin. The section header is the heading alone with a hairline 20px below it, then clamp(28px, 4vw, 44px) to content. Column gaps are `block-gap`, `block-gap-lg` at `lg`; sub-sections within a project are `sub-section` apart; the two projects are `project-gap` apart, split by a hairline. Experience rows are roomier: 32px vertical, 20-32px horizontal.

The header is sticky, 64px tall, ground at 85% with a light backdrop blur and a hairline below. Below `md` the section links move to a second 44px row under a hairline.

The hero schema has two hand-tuned SVG layouts: wide (developer table left, three joined tables stacked right) from `sm` up, and narrow (developer table on top, joined tables indented off a vertical trunk) below. The outcomes table collapses below `sm` to a stacked list: task, struck "before", faint arrow, mono "after".

## Elevation & Depth

Flat. There is no shadow vocabulary at all. Depth is three tones (ground, surface, header band) and 1px hairlines. The sticky header's translucent ground plus backdrop blur is the only layered material, and it exists for legibility while scrolling.

### Named Rules
**The Hairline Depth Rule.** Separate things with a 1px hairline or a tone step, never a shadow. A table lifts off the ground by its surface fill and border, nothing else.

## Shapes

Small, uniform corners: 4px (`table`) on every table, screenshot frame, chip and button; 2px (`focus`) on the focus outline. Header bands clip to the same 4px top corners. Circles appear only as the status dot. In the hero, relation lines are strictly orthogonal, 1.25px idle and 2px lit, ending in a crow's-foot mark at the target table, with 1..n / n..n cardinality labels.

## Components

### Entity table (signature)
The core container: a record set drawn as a schema table.
- **Shape:** 4px radius, 1px hairline border, table-surface fill.
- **Header band:** header-band fill, hairline below, 10px 16px, mono 13px. Table name 600 ink on the left; a plain count on the right in faint (`5 fields`, `4 layers`, `3 rows`, `1 row`), or a short state for the contact table (`open to work`). No `FK` annotations in the band.
- **Rows:** key/value grid with a `minmax(84px, max-content)` key column. Keys mono 13px faint; values 14px 500 ink (mono when numeric). Cells 12px 16px, hairline separators.
- **Variants:** a list of records (Experience) keeps the shell with 32px rows; a prose record (education, contact) puts padded content straight under the band; a bare key/value table may omit the band.

### Hero schema
An inline SVG built from the same tokens: surface bodies, header-band heads, mono 13px names, 12px rows, mint `PK` marker, live-green status dot, faint 1.25px relation paths with 10px cardinality labels.
- **Entrance:** developer rows slide in 6px and fade (420ms, ease-out, 170ms stagger), relations draw by stroke-dashoffset (760ms), then cardinalities and joined tables fade in. Hero copy rises 10px over 700ms with a 90ms stagger.
- **Interaction:** hovering or focusing a relation or table lights its path and the target table outline in mint at 2px and reveals a mint "view …" link; each joined table links to its section. After the entrance, the path to projects rests lit.
- Reduced motion collapses every animation and transition to 1ms.

### Experience records
Mono 13px date (600 ink) and place (faint) in a 3-column rail; employer as a title, job title beneath in muted 16px 500. Bullets use a faint 14x10 arrow, 1.4px stroke. The one foreign-key link in the system sits under FSY Management: mono 12px faint `projects.fsy_management`, prefixed by a 600 mint `FK`, turning mint on hover and jumping to the project.

### Outcomes table
Before/after results. Mono 12px 500 faint column headers on the header band; 15px cells at 14px 16px with hairline separators. "Before" faint and struck through; "after" mono 600 ink.

### Buttons
- **Shape:** gently squared (4px), min-height 44px, 0 18px, 15px sans 600, 8px gap to a 16px stroke icon.
- **Default:** table-surface fill, hairline border, ink text; hover darkens the border to ink.
- **Primary:** filled mint with mint border and accent-ink text; hover swaps to ink fill and border with ground-coloured text.
- **Small:** 36px, 0 12px, 13px. **Icon:** 44px square, borderless, muted icon turning ink on hover (theme toggle).
- **Press:** scale 0.97 over 160ms on the ease-out curve `cubic-bezier(0.16, 1, 0.3, 1)`; colour changes 180ms.

### Chips
- Mono 12px, 8px 10px, hairline border, 4px radius, surface fill, muted text, no wrap. Stack lists only; static, no selected state.

### Links
- Mint 600 text with a transparent 1px underline (offset 0.22em) that fades to currentColor on hover over 180ms. External links carry a 13-14px up-right arrow. In mono meta lines links drop to 400.

### Screenshot frame
- Hairline border, 4px radius, surface fill, clipped. Captions beneath in mono 12px faint. The flagship pairs a desktop shot with an overlapping phone shot at the lower right.

### Navigation
- Wordmark left (15px 600, tight tracking, ink). Section links 14px 500 muted, ink on hover, mint with `aria-current` when the section is in view, 44px hit height, 0 12px. Theme toggle at the end.
- **Mobile:** links move to a second row under a hairline, 13px, horizontally scrollable.

## Do's and Don'ts

### Do:
- **Do** put new content in an entity table: header band with a lowercase mono table name and a plain count.
- **Do** set every datum (field names, dates, stack, metrics, counts) in JetBrains Mono with tabular numerals, and every sentence in Schibsted Grotesk.
- **Do** keep text on the 12/13/14/15/16/18px scale and weights at 800 (hero name only), 600, 500 and 400.
- **Do** use Relation Mint for relations, links, the filled primary button and the active nav item; use Live Green only for the status dot.
- **Do** separate surfaces with 1px hairlines and the ground / surface / header-band tone steps.
- **Do** keep corners at 4px everywhere and hero relation lines orthogonal with crow's-foot ends.
- **Do** keep tap targets at 44px and the 2px mint focus outline at 3px offset.
- **Do** define every colour as a token that swaps under `.dark`.

### Don't:
- **Don't** use drop shadows or glows anywhere; depth is hairlines and tone.
- **Don't** wrap content in floating cards or a project-card grid; records go in tables.
- **Don't** add captions, eyebrows or kickers to section headers (no `table x · n rows`); the h2 stands alone.
- **Don't** spread PK/FK markers or crow's-foot relations beyond the hero diagram and the single real FK link in Experience.
- **Don't** colour job titles or bullet arrows with the accent; titles are muted, arrows faint.
- **Don't** add gradients other than the background dot grid, or a second accent hue.
