---
name: PTIT MAD Prep
description: Swiss Technical Manual & Editorial Grid for PTIT Mobile Application Development exam mastery
colors:
  cobalt-architect: "#1d4ed8"
  cobalt-hover: "#1e40af"
  cobalt-soft: "#eff6ff"
  ptit-vermilion: "#d92d20"
  studio-white: "#ffffff"
  editorial-band: "#f8f9fb"
  subtle-mist: "#f2f4f7"
  code-carbon: "#0f1117"
  ink-primary: "#0b0e14"
  ink-secondary: "#475467"
  ink-muted: "#5f6c80"
  hairline-default: "#e4e7ec"
  hairline-strong: "#c8cfd9"
  success-emerald: "#047857"
  danger-crimson: "#c81e2b"
  warning-amber: "#b45309"
  pillar-data-teal: "#0f766e"
  carbon-canvas: "#09090b"
  carbon-surface: "#111114"
  carbon-ink: "#f4f4f5"
typography:
  display:
    fontFamily: "'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 700
    lineHeight: 1.5
  body:
    fontFamily: "'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: "'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
  micro:
    fontFamily: "'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.3
  nano:
    fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "0.625rem"
    fontWeight: 600
    lineHeight: 1.2
  mono:
    fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "0.7rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  xs: "2px"
  sm: "4px"
  brand: "5px"
  md: "6px"
  lg: "8px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.ink-primary}"
    textColor: "{colors.studio-white}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-architect}"
  button-accent:
    backgroundColor: "{colors.cobalt-architect}"
    textColor: "{colors.studio-white}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  button-secondary:
    backgroundColor: "{colors.studio-white}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
---

# Design System: PTIT MAD Prep

## Overview

**Creative North Star: "The Swiss Technical Manual"**

PTIT MAD Prep is an uncluttered, daylight-first study instrument modeled after high-craft engineering documentation and Swiss editorial grids (Stripe Docs, Apple Developer, Linear). Rather than stacking shadowed `rounded-2xl` cards or repeating metrics across redundant charts, the interface organizes 777 exam questions and 12 architecture chapters with razor-thin `1px` hairlines, full-bleed soft header bands, disciplined typographic hierarchy, and single-purpose interactive controls.

Default light mode opens on crisp pure studio white (`#FFFFFF`) so daytime library and desktop sessions feel clean and authoritative; toggling dark mode shifts to pure neutral carbon (`#09090B`) with zero muddy navy-slate haze.

**Key Characteristics:**
- Single-row `56px` sticky top navigation bar across all views — eliminates double sidebars on Theory pages and collapses mobile chrome completely during active Quiz sessions.
- Flat architectural `1px` hairline grid for the 12-module curriculum with smart 5-keyword progressive disclosure (`+N`) to prevent pill overload.
- High-contrast obsidian primary actions paired with Cobalt Architect (`#1D4ED8`) active indicators and a compact PTIT Vermilion (`#D92D20`) brand monogram.
- Pure carbon code surfaces (`#0F1117`) in both light and dark modes for crisp technical legibility.

## Colors

Pure studio neutrals carry 90%+ of every viewport; Cobalt Architect marks active navigation, selection, and progress while semantic feedback hues appear strictly on verified states.

### Primary
- **Ink Primary** (`ink-primary`): Deep neutral ink for headlines, primary action buttons, and active navigation labels.
- **Cobalt Architect** (`cobalt-architect`): Interactive focus, active navigation underline, selected quiz options, progress hairlines, and theory links.
- **PTIT Vermilion** (`ptit-vermilion`): Reserved strictly for the compact `MAD` brand monogram.

### Secondary
- **Success Emerald** (`success-emerald`): Verified correct answers, mastered counts, and studied theory completion tags.
- **Danger Crimson** (`danger-crimson`): Incorrect options, wrong-bank alerts, critical exam countdown (`<= 60s`), and destructive actions.
- **Warning Amber** (`warning-amber`): Socratic hints, flagged questions, exam tips, and low-time warnings.

### Neutral
- **Studio White** (`studio-white`): Primary canvas and flat grid surfaces.
- **Editorial Band** (`editorial-band`): Full-bleed top summary bands and recessed technical panels.
- **Subtle Mist** (`subtle-mist`): Keyword chips, keycaps, table headers, and progress tracks.
- **Hairline Default / Strong** (`hairline-default`, `hairline-strong`): `1px` structural grid dividers and control borders.
- **Carbon Canvas / Surface** (`carbon-canvas`, `carbon-surface`): Neutral dark-mode layers (`#09090B` / `#111114`).

### Named Rules
**The Flat-By-Default Rule.** Content panels, syllabus rows, and segmented bars sit completely flat on the canvas separated by `1px` hairlines — drop shadows are reserved strictly for modal dialogs and mobile slide-over drawers.
**The Single-Indicator Rule.** Every metric or module displays at most one progress visualization (a single `2px–3px` progress line or tabular readout, never both a ring and a bar for the same number).

## Typography

**Display & Body Font:** Be Vietnam Pro (Vietnamese-first crisp sans, fallback `-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`).
**Mono Font:** JetBrains Mono (strictly for code snippets, topic codes `MAD-MVP`, question IDs, countdown timers, tabular stats, and keyboard keycaps).

**Character:** Swiss editorial clarity — tight display tracking (`-0.03em`) on `h1` titles, comfortable `68ch–72ch` prose reading measure, and tabular numerals across all counters.

### Hierarchy
- **Display** (800, `2rem` / 32px, 1.2 line-height, `-0.03em`): Primary `h1` page heading, leading directly without eyebrows.
- **Headline** (700, `1.1875rem` / 19px, 1.5 line-height): Quiz question stems and major section headings.
- **Body** (400–500, `0.9375rem` / 15px, 1.6 line-height): Answer options, explanations, and theory content.
- **Caption / Micro** (500–600, `11px–13px`): Filter pills, metadata, and collapsed keyword chips.
- **Mono** (600–700, `10px–13px`, tabular-nums): IDs, timers, accuracy metrics, code blocks, and `<kbd>` caps.

### Named Rules
**The No-Eyebrow Rule.** Never place small uppercase kicker labels above headings; headings establish hierarchy by scale and weight alone.

## Layout

All views align to a single `max-w-[1220px]` container beneath a single-row `56px` sticky top navigation bar (`Header.tsx`).
- **Dashboard:** Full-bleed command band with inline 3-column hairline telemetry strip, seamless 3-segment bank bar, compact filter strip, and a `1px` hairline-divided 2-column grid for the 12 MAD modules.
- **Theory Study:** Single left `260px` sticky chapter TOC rail (`lg:col-span-3`) beside a spacious reading column (`lg:col-span-9`) — zero double sidebars.
- **Quiz Focus:** Full-bleed compact single-row session bar (`48px` on mobile, with mobile global nav hidden during Quiz) + 2px progress line + 2-column desktop Question Stage & hairline-separated sticky Navigator.

## Elevation & Depth

Surfaces are flat by default and establish structure through `1px` hairline borders and subtle background banding (`--bg-canvas` vs `--bg-band`). Elevation shadows (`--shadow-lg`) appear only on modal overlays (`TopicPrepModal`, `ShortcutsModal`, `ConfirmDialog`) and the mobile Navigator drawer.

## Shapes

Sharp, disciplined corner scale: `2px` progress segments, `4px` keycaps and inline badges, `5px` brand monogram, `6px` buttons/inputs/chips, and `8px` panels/option rows/modals. Bloated `16px+` (`rounded-2xl`) corners are prohibited.

## Components

### Buttons
- **Primary (`btn-primary`):** Solid obsidian ink fill, white text, `6px` radius, transitions cleanly to Cobalt Architect on hover.
- **Accent (`btn-accent`):** Solid Cobalt Architect fill for in-session check/resume/submit actions.
- **Secondary (`btn-secondary`):** White surface with `1px` default border, subtle mist hover.

### Quiz Options
- Flat `1px` bordered `8px`-radius rows with sharp `28px` monospace letter squares (`A–D`), right-aligned `1–4` keycaps, crisp Cobalt active ring, Emerald correct lock, and Crimson error highlight with a subtle `200ms` horizontal nudge.

### Navigation
- Single-row `56px` sticky bar on desktop with flush `2px` active bottom indicator; slim horizontal strip on mobile that automatically hides during active Quiz sessions to maximize vertical reading room.

## Do's and Don'ts

### Do:
- **Do** separate adjacent modules and metrics with `1px` hairlines and subtle full-bleed tonal bands rather than floating shadowed cards.
- **Do** collapse long keyword lists to 5 items with a `+N` toggle on overview grids to preserve scannability.
- **Do** keep zero-mouse keyboard ergonomics (`1–4`, `Enter`, `H`, `F`, `S`, `E`, `←/→`, `G`, `?`) and WCAG AA contrast intact across both light and dark modes.

### Don't:
- **Don't** render two vertical sidebars side-by-side on any screen.
- **Don't** duplicate the same progress percentage in both a circular ring and a linear bar on the same card.
- **Don't** use thick colored `border-left` / `border-right` bars (`> 1px`), gradient text, or uppercase eyebrows above headings.
