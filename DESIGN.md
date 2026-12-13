---
name: PTIT MAD Prep
description: Tactile Interactive Academy for PTIT Mobile Application Development exam mastery
colors:
  ptit-crimson: "#c81e2b"
  ptit-crimson-hover: "#b01824"
  ptit-crimson-edge: "#8d111b"
  ptit-crimson-soft: "#fdf1f2"
  studio-paper: "#f7f6f2"
  sidebar-stone: "#efece6"
  surface-white: "#ffffff"
  subtle-stone: "#efeee9"
  code-obsidian: "#151922"
  ink-primary: "#12161f"
  ink-secondary: "#434c5c"
  ink-muted: "#5c6677"
  border-default: "#e2dfd6"
  border-strong: "#c8c3b6"
  success-emerald: "#147047"
  danger-rose: "#be123c"
  warning-ochre: "#a14d0a"
  info-cobalt: "#1d4ed8"
  pillar-data-teal: "#0f766e"
  dark-canvas: "#0d1117"
  dark-sidebar: "#090c11"
  dark-surface: "#151b24"
  dark-ink: "#f1f4f9"
typography:
  headline:
    fontFamily: "'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  title:
    fontFamily: "'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.4
  body:
    fontFamily: "'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.3
  mono:
    fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.5
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.ptit-crimson}"
    textColor: "{colors.surface-white}"
    rounded: "{rounded.lg}"
    padding: "10px 16px"
  button-primary-hover:
    backgroundColor: "{colors.ptit-crimson-hover}"
  button-secondary:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: "10px 14px"
  card-surface:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.xl}"
    padding: "20px"
---

# Design System: PTIT MAD Prep

## Overview

**Creative North Star: "The Tactile Interactive Academy"**

PTIT MAD Prep is built for focused university exam preparation — pairing the tactile clarity of interactive learning studios (Brilliant.org, Duolingo) with the calm rigor of a modern academic LMS shell. Rather than decorating dashboards with gratuitous gradients or generic KPI grids, surfaces rely on distinct neutral layering, radius-conforming inset tactile edges, animated circular Mastery Rings, and instant state-driven feedback.

The interface operates seamlessly in two ambient scenes: warm academic studio paper for daytime library sessions and deep obsidian studio dark mode for late-night revision, while automatically collapsing its left navigation rail into a whisper-quiet Zen icon strip during active quiz sessions.

**Key Characteristics:**
- Warm academic stone canvas paired with a dedicated recessed sidebar rail and crisp pure-white tactile cards.
- PTIT Crimson reserved strictly for primary actions, active navigation/selection emphasis, and mastery momentum.
- Four disciplined curriculum pillar colors distinguishing the 12 MAD syllabus modules without visual noise.
- Tactile pressable answer cards, physical keyboard keycaps, and dark-studio code blocks in both themes.

## Colors

Restrained academic neutrals anchor dense reading and multi-hour drills, while PTIT Crimson commands primary actions and four pillar hues organize the 12-module curriculum.

### Primary
- **PTIT Crimson** (`ptit-crimson`): Reserved for primary call-to-action buttons, active bank/filter selections, quiz progress rails, and the brand emblem. Never used as decorative wallpaper.
- **PTIT Crimson Soft** (`ptit-crimson-soft`): Tinted background for selected quiz options, active checkpoint banners, and selected syllabus rows.

### Secondary
- **Info Cobalt** (`info-cobalt`): Used for Theory Study Hub actions, learning objective callouts, official open-source citation badges, and UI/Lifecycle curriculum pillar modules (`MAD-UXUI`, `MAD-FLOW`, `MAD-DEVICE`).
- **Pillar Data Teal** (`pillar-data-teal`): Semantic identifier for Network, Storage, and Async modules (`MAD-API`, `MAD-DATA`, `MAD-ASYNC`).
- **Warning Ochre** (`warning-ochre`): Used for Socratic hints, flagged questions, exam tips, low-time warnings, and Security/QA/Release modules (`MAD-SEC`, `MAD-TEST`, `MAD-RELEASE`).

### Tertiary
- **Success Emerald** (`success-emerald`): Exclusively denotes mastered modules, correct answers, and studied theory completion badges.
- **Danger Rose** (`danger-rose`): Reserved for wrong answers, critical timer alerts (`<= 60s`), wrong-bank counters, and destructive confirmation controls.

### Neutral
- **Studio Paper** (`studio-paper`): Primary light-mode viewport ground.
- **Sidebar Stone** (`sidebar-stone`): Dedicated second neutral layer separating the persistent left LMS navigation rail from the main learning workspace.
- **Surface White** (`surface-white`): Tactile cards, quiz option buttons, dialogs, and active sidebar pills.
- **Code Obsidian** (`code-obsidian`): High-contrast dark studio surface used for technical code blocks in both light and dark modes.
- **Ink Primary / Secondary / Muted** (`ink-primary`, `ink-secondary`, `ink-muted`): Three-step high-contrast text hierarchy maintaining >= 4.5:1 WCAG AA contrast.

### Named Rules
**The Earned Accent Rule.** PTIT Crimson appears only on primary actions, active selection states, and progress emphasis — never on inactive badges or decorative headers.
**The Dual-Layer Neutral Rule.** The navigation sidebar always sits on its own recessed neutral layer (`--bg-sidebar`) distinct from both the page canvas (`--bg-canvas`) and interactive cards (`--bg-surface`).

## Typography

**Display & Body Font:** Be Vietnam Pro (Vietnamese-first geometric-humanist sans with full diacritic clarity, fallback `-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`).
**Label/Mono Font:** JetBrains Mono (strictly for code snippets, topic codes such as `MAD-ARCH`, question IDs, timers, numerical readouts, and keyboard shortcut keycaps).

**Character:** Single-family UI discipline keeps dense technical Vietnamese prose crisp and scannable, while tabular monospace numerals prevent jitter during timers and mastery updates.

### Hierarchy
- **Headline** (800, 28px / `1.75rem`, 1.25 line-height, `-0.025em`): One `h1` per view leading directly without eyebrow kickers.
- **Title** (700, 18px / `1.125rem`, 1.4 line-height): Section headings and quiz question stems (`max-width: 68ch`).
- **Body** (400–500, 15px / `0.9375rem`, 1.6 line-height): Explanations, core theory paragraphs, and option labels constrained to `65–75ch`.
- **Label** (600–700, 12px / `0.75rem`, 1.3 line-height): Filter pills, badges, and button captions.
- **Mono** (600–700, 11px–13px, tabular-nums): Topic IDs, countdown timers, accuracy readouts, code blocks, and `<kbd>` caps.

### Named Rules
**The No-Eyebrow Rule.** Headings stand on their own weight; never stack small uppercase kicker labels above section or page headings.

## Layout

Desktop viewports (`>= 1024px`) use a persistent two-zone LMS shell: a `258px` left navigation rail paired with a fluid main workspace (`max-width: 1152px` / `max-w-6xl`, `24px` horizontal padding). Entering Quiz Mode triggers **Zen Focus Mode**, automatically collapsing the sidebar into a `68px` low-prominence icon rail so the Question Stage and sticky Question Navigator command over 90% of horizontal width.

Below `1024px`, the sidebar transforms smoothly into a sticky top brand/utility bar with a 5-tab full-width navigation strip directly beneath, ensuring zero horizontal overflow down to `320px`. Spacing follows a strict `4px` base rhythm (`8px` tight groups, `16px–20px` card interiors, `24px–32px` section separation).

## Elevation & Depth

Surfaces combine crisp `1px` structural borders with radius-conforming inset bottom bevels (`inset 0 -2px 0 var(--border-edge)`) and soft ambient shadows. Interactive cards lift `-1px` on hover; tactile buttons and quiz options depress `+1px` on active press to confirm physical registration.

### Shadow Vocabulary
- **Shadow SM** (`0 1px 2px rgba(18, 22, 31, 0.04), 0 1px 3px rgba(18, 22, 31, 0.03)`): Resting card and button ground contact.
- **Shadow MD** (`0 6px 16px -2px rgba(18, 22, 31, 0.07), 0 2px 6px -1px rgba(18, 22, 31, 0.04)`): Hover lift on interactive module cards and quiz options.
- **Shadow LG** (`0 18px 38px -6px rgba(18, 22, 31, 0.14), 0 6px 14px -4px rgba(18, 22, 31, 0.06)`): Modal dialogs (`TopicPrepModal`, `ShortcutsModal`, `ConfirmDialog`) and mobile slide-over drawers.

### Named Rules
**The Smooth-Bevel Rule.** Tactile 3D button and card bottom edges are rendered via `inset` box-shadows rather than thick directional borders so corners curve cleanly without border-join artifacts.

## Shapes

Consistent corner hierarchy scales with container importance: small keycaps and syllabus keyword chips (`6px`), compact utility controls (`8px`), buttons and quiz option cards (`12px`), primary Bento panels, module cards, and modals (`16px`), and circular Mastery Rings / progress rails (`9999px`).

## Components

### Buttons
- **Shape:** Gently rounded tactile controls (`12px` radius for primary/secondary actions, `8px` for compact toolbar actions).
- **Primary:** PTIT Crimson solid fill, white bold text, inset crimson bottom edge, `10px 16px` padding.
- **Secondary:** Crisp surface fill, `1px` default border, inset stone bottom edge, subtle hover surface shift.
- **Ink CTA:** High-contrast primary-ink button on module cards (`Luyện ngay`) that transitions to PTIT Crimson on hover.

### Tactile Quiz Options
- **Style:** Full-width rounded card (`12px` radius), `1.5px` border, subtle inset bottom bevel, `32px` monospace letter keycap (`A–D`) on the left and keyboard shortcut hint (`1–4`) on the right.
- **States:** Selected highlights with crimson border/tint; checked-correct locks in emerald with checkmark badge; checked-wrong highlights in rose with a brief horizontal nudge (`220ms`, disabled under `prefers-reduced-motion`).

### Mastery Ring (Signature Component)
- **Style:** Precision SVG circular progress indicator (`stroke-linecap="round"`) with smooth `500ms` stroke-dashoffset transition and centered tabular percentage readout. Appears at `96px` in the Dashboard Bento Hero, `110px` in the Exam Summary score card, `64px` in Progress analytics, `46px` in the Sidebar momentum widget, and `40px` on each of the 12 topic cards.

### Navigation
- **Desktop:** `258px` left LMS rail with brand emblem, 5 primary views, live theory progress badge, checkpoint resume CTA, Mastery Ring momentum card, and bottom shortcut/theme utilities. Collapses to `68px` icon rail during Quiz Zen Mode.
- **Mobile:** Compact top brand + utility bar above a 5-column responsive tab strip (`min-w-0` truncated labels).

### Cards / Containers
- **Corner Style:** `16px` (`rounded-2xl`) for major panels and curriculum cards; `12px` (`rounded-xl`) for inner callouts and code blocks.
- **Structure:** Flat divided internal sections (`divide-y`) inside explanation drawers rather than nested bordered cards.

## Do's and Don'ts

### Do:
- **Do** keep `Be Vietnam Pro` for all Vietnamese prose and reserve `JetBrains Mono` strictly for code, IDs, timers, tabular counts, and `<kbd>` caps.
- **Do** preserve zero-mouse keyboard shortcuts (`1–4`, `Enter`, `←/→`, `H`, `F`, `S`, `E`, `G`, `?`) and non-color state indicators (icons + text labels) on every interactive state.
- **Do** pair every new topic or assessment view with `TOPIC_VISUAL_META` pillar icons and semantic CSS custom properties so both light and dark modes stay WCAG AA compliant.

### Don't:
- **Don't** place uppercase eyebrow/kicker labels above headings or use gradient text fills.
- **Don't** use thick colored `border-left` / `border-right` bars (`> 1px`) or hard zero-blur neobrutalist offset shadows on cards and callouts.
- **Don't** nest bordered cards inside bordered cards; separate structured explanation blocks with hairline dividers and subtle tonal fills instead.
