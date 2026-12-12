---
name: syahreza.my.id
description: Personal engineering portfolio and technical case-study archive for Syahreza Fisti Ferdian.
colors:
  signal-amber: "#f5a524"
  signal-amber-hover: "#ffb840"
  obsidian-canvas: "#0b0c0e"
  graphite-surface: "#101215"
  slate-raised: "#16191d"
  hairline: "#22262c"
  control-border: "#545d69"
  chalk-ink: "#e8ebee"
  steel-mute: "#9ba4ae"
  slate-dim: "#8b95a1"
  confirm-emerald: "#5fd08a"
typography:
  display:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.35rem, 7.2vw, 5.25rem)"
    fontWeight: 600
    lineHeight: 0.96
    letterSpacing: "-0.035em"
  section-heading:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  sub-heading:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "0em"
  body:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.01em"
  mono-meta:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
rounded:
  sharp: "2px"
spacing:
  xs: "0.375rem"
  sm: "0.75rem"
  md: "1.5rem"
  lg: "2.5rem"
  xl: "7rem"
components:
  button-primary:
    backgroundColor: "{colors.signal-amber}"
    textColor: "{colors.obsidian-canvas}"
    typography: "{typography.mono-meta}"
    rounded: "{rounded.sharp}"
    padding: "0.65rem 1.1rem"
  button-primary-hover:
    backgroundColor: "{colors.signal-amber-hover}"
    textColor: "{colors.obsidian-canvas}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.chalk-ink}"
    typography: "{typography.mono-meta}"
    rounded: "{rounded.sharp}"
    padding: "0.65rem 1.1rem"
  button-ghost-hover:
    backgroundColor: "transparent"
    textColor: "{colors.signal-amber}"
  tag:
    backgroundColor: "{colors.graphite-surface}"
    textColor: "{colors.steel-mute}"
    typography: "{typography.mono-meta}"
    rounded: "{rounded.sharp}"
    padding: "0.125rem 0.5rem"
  input:
    backgroundColor: "{colors.obsidian-canvas}"
    textColor: "{colors.chalk-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sharp}"
    padding: "0.75rem 0.875rem"
---

# Design System: syahreza.my.id

## Overview

**Creative North Star: "The Technical Monograph"**

The interface is designed like a calm, authoritative engineering document written by a senior engineer: restrained, precise, and free of ornamental noise. Hierarchy is carried by typographic scale, generous whitespace, and a 65-character reading measure rather than nested boxes, decorative numbering, or synthetic terminal chrome.

Every surface stays dark and low-glare so long-form technical case studies and tabular metadata read comfortably, while a single warm accent marks primary actions and clickable navigation. Motion is limited to subtle scroll-reveal entrances and a reading progress indicator, honoring `prefers-reduced-motion` everywhere.

**Key Characteristics:**
- Dark, flat tonal surfaces separated by 1px hairlines and generous vertical rhythm.
- Strict separation between clickable amber action cues and quiet reading-focus hover states.
- Monospace reserved exclusively for technical content (stack tags, dates, email, filenames, status).
- Minimum 11px floor for all functional text and `>= 44×44px` touch targets on mobile.

## Colors

A dark, neutral-led palette anchored by one warm action hue and one semantic confirmation hue.

### Primary
- **Signal Amber** (`#f5a524`): Primary CTAs, active navigation indicators, keyboard focus rings, current-role highlights, and clickable link accents.
- **Signal Amber Hover** (`#ffb840`): Hover state for filled primary buttons.

### Neutral
- **Obsidian Canvas** (`#0b0c0e`): Page background and primary input canvas.
- **Graphite Surface** (`#101215`): Elevated modal panels (`CvModal`), stack tags, and hover surfaces on clickable `prev`/`next` project cards.
- **Slate Raised** (`#16191d`): Recessed document preview wells (`<object>` PDF container).
- **Chalk Ink** (`#e8ebee`): Primary headings, body emphasis, and active controls (16.35:1 on Obsidian Canvas).
- **Steel Mute** (`#9ba4ae`): Body prose and secondary text (7.75:1 on Obsidian Canvas).
- **Slate Dim** (`#8b95a1`): Metadata keys, dates, and form placeholders (5.8:1+ across surfaces).
- **Hairline** (`#22262c`): Subtle structural row dividers (`SPEC`, `Education`, `Capabilities`, `Archive`).
- **Control Border** (`#545d69`): Interactive boundaries on inputs, ghost buttons, filter pills, and modal dialogs (`>= 3:1` WCAG 1.4.11 contrast on Obsidian Canvas).

### Semantic
- **Confirm Emerald** (`#5fd08a`): Availability indicator dot, email copy confirmation, and form success status.

### Named Rules
**The Action-Color Rule.** Reserve Signal Amber text and underline/arrow motion strictly for interactive, clickable targets (links, buttons, active tabs). Non-interactive reading blocks (`Capabilities`, `Key features`, `Experience` items) may brighten their top hairline or body contrast on hover, never their heading text to Signal Amber.

**The Contrast-Boundary Rule.** Decorative row dividers use Hairline; interactive controls (inputs, buttons, filter toggles, modal close buttons) must use Control Border (`>= 3:1` against Obsidian Canvas).

## Typography

**Display / Body / Label Font:** `IBM Plex Sans` (fallback `ui-sans-serif, system-ui, sans-serif`) for all prose, headings, navigation, and UI labels.
**Technical / Data Font:** `IBM Plex Mono` (fallback `ui-monospace, SFMono-Regular, monospace`) reserved for dates, stack tags, email/URLs, filenames, and status badges.

### Hierarchy
- **Display** (`600`, `clamp(2.35rem, 7.2vw, 5.25rem)`, `0.96` line-height, `-0.035em` tracking): Hero name only (`text-wrap: balance`).
- **Section Heading** (`600`, `1.875rem–2.5rem`, `1.2` line-height, `-0.025em` tracking): Top-level section `<h2>` titles (`About`, `Experience`, `Projects`, `Contact`).
- **Sub-heading** (`500`, `1.125rem–1.75rem`, `1.35` line-height): Sub-section `<h3>` headings (`Education`, `Capabilities`, `Highlighted`, `Archive`) and case-study block titles.
- **Body** (`400`, `1rem–1.0625rem`, `1.6` line-height, `max-w-[65ch]`): Long-form prose and project descriptions (`text-wrap: pretty`).
- **Label** (`500`, `0.75rem`, `0.01em` tracking, sentence-case sans): Key-value metadata labels (`SPEC`, `Education` highlights, form labels).
- **Mono Meta** (`400`, `0.6875rem–0.8125rem`): Tech stack tags (`11px` floor), dates (`Mon YYYY` format), and button labels.

## Layout

Content sits inside a centered `1180px` container (`.container-x`) with `1.25rem` horizontal padding on mobile and `2rem` on `sm:` (`640px+`), respecting `env(safe-area-inset-left/right)`. Each section uses a distinct structural topology rather than repeating one template:

- **Hero (`Landing`):** Full-viewport (`min-h-[calc(100svh-3.5rem)]`) 2-column split (`lg:col-span-7` headline, `lg:col-span-5` value + CTAs + availability/location), fitting within `390×844` on mobile without clipping.
- **About:** 12-column bio + `SPEC` left (`lg:col-span-7`) paired with portrait + `Elsewhere` right (`lg:col-span-5`), followed by `Education` and a 2-column `Capabilities` matrix (`sm:grid-cols-2`).
- **Experience:** Sticky split (`lg:col-span-4` sticky heading + CV actions, `lg:col-span-8` chronological spine).
- **Projects:** List-led hierarchy with larger `Highlighted` editorial entries (`py-8 sm:py-10`) above a compact `Archive` list (`md:grid-cols-[9rem_1fr_auto]`).
- **Contact:** Compact 2-column closing block (`lg:col-span-5` direct email + inline metadata, `lg:col-span-7` 3-field form).

**Spacing Rhythm:** Generous `py-28 sm:py-36 lg:py-40` between sections; tighter `mb-8 sm:mb-10` and `py-4`–`py-8` inside sections.

## Elevation & Depth

**Flat tonal layering with 1px hairlines (no drop shadows).** Hierarchy is established by surface steps (`Obsidian Canvas` → `Graphite Surface` → `Slate Raised`) and 1px borders rather than box shadows. Overlays (`Navbar`, `CvModal`, `Lightbox`) use dark translucent scrims (`bg-black/80`–`bg-black/90`) with `backdrop-blur-sm/md`.

## Shapes

Sharp, technical geometry (`2px` radius on buttons, tags, and `:focus-visible` outlines; `0px` on structural containers and image frames). No decorative corner crop-marks, angled cuts, or rounded pill cards.

## Components

- **Buttons (`.btn`):** Sharp `2px` radius, monospace `0.8125rem`, `0.65rem 1.1rem` padding, `min-h-11` (`44px`) on touch.
  - *Primary (`.btn-primary`):* Signal Amber fill with Obsidian Canvas text; lightens to `#ffb840` on hover, shifts `translateY(1px)` on active, drops to `0.45` opacity when disabled.
  - *Ghost (`.btn-ghost`):* Transparent fill with Control Border; border and text shift to Signal Amber on hover.
- **Stack Tags (`.tag`):** `2px` radius, Graphite Surface fill, Hairline border, Steel Mute `11px` mono text, `0.125rem 0.5rem` padding. Inside `Capabilities`, parent hover sharpens the tag border to Control Border and text to Chalk Ink.
- **Inputs (`FIELD`):** Obsidian Canvas fill, Control Border (`>= 3:1`), `0.75rem 0.875rem` padding, Slate Dim placeholders, Signal Amber border on focus, and global `2px` Signal Amber `:focus-visible` ring (`3px` offset).
- **Navigation (`Navbar`):** Sticky `h-14` (`56px`) bar with top `3px` Signal Amber `.scroll-progress` indicator, plain-text `syahreza.my.id` wordmark, 4 sans-serif section links with animated bottom hairline, and an always-visible `CV` button (`min-h-11` on mobile) opening `CvModal`.
- **Modals (`CvModal`, `Lightbox`):** Managed via `useDialogFocus` (traps `Tab`/`Shift+Tab`, locks body scroll, closes on `Escape`, restores focus to trigger on close). `CvModal` provides `Open PDF in new tab` + `Download` fallback; `Lightbox` supports keyboard arrows and touch swipe.

## Do's and Don'ts

### Do:
- **Do** keep all functional UI text at `>= 11px` (`0.6875rem`) and all interactive touch targets at `>= 44×44px` on touch viewports.
- **Do** cap prose and description containers at `max-w-[65ch]` with `text-wrap: pretty`, and apply `text-wrap: balance` to headings.
- **Do** format all dates consistently as `Mon YYYY` (e.g., `Apr 2026 - Present`).
- **Do** keep modal focus trapped and restored to the trigger element via `useDialogFocus`.

### Don't:
- **Don't** add tracked-caps kickers or decorative numbering (`01 / ABOUT`, `F-01`, `FIG.01`, `SF-01`) above headings or images.
- **Don't** wrap static content blocks (portraits, contact forms, feature lists) in uniform bordered boxes or `.crop-marks`.
- **Don't** use always-on animations (blinking carets, pulsing/pinging dots, or staggered hero blur choreography).
- **Don't** turn non-interactive headings to Signal Amber on hover or strip `:focus-visible` outlines with `outline-none`.
