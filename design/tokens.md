---
name: "LeafCare Sunlight Field System"
description: "High-contrast, earthy mobile-first design system built for outdoor readability, large touch targets, and low-literacy plant health scanning."
---

## Overview

LeafCare is a calm, trustworthy field companion for small-scale farmers and home gardeners. Because the app is used outdoors in bright sunlight—often by people with low literacy or slow internet—clarity and high contrast come before ornament. Every screen uses a warm cream canvas that reduces glare, deep forest green for primary actions, soft earth brown for secondary accents, and generous rounded cards with outline icons paired beside every label. Amber and red are strictly reserved for medium and high urgency warnings.

## Colors

The palette pairs a deep forest green primary (`#00450D` / `#1B5E20`) with a warm sun-friendly cream surface (`#FDF9F1`) and soft earth brown secondary (`#76593B`). Status tokens (`success`, `warning`, `error`) are used exclusively for urgency badges and diagnostic alerts—never decoratively.

- **Primary:** Deep forest green for the main scan action, active navigation, and key headings.
- **Secondary:** Soft earth brown for supporting tips, secondary badges, and natural warmth.
- **Surface:** Warm cream background with crisp white elevated cards (`surface-container-lowest`) for maximum legibility in bright daylight.
- **Status (Urgency):** Green (`success`) for low urgency, amber (`warning`) for medium urgency, and red (`error`) for high urgency.

```yaml
colors:
  success: "#1B5E20"
  on-success: "#FFFFFF"
  success-container: "#DDF3DD"
  on-success-container: "#0B3B10"
  warning: "#9A5B00"
  on-warning: "#FFFFFF"
  warning-container: "#FFF0D4"
  on-warning-container: "#5C3400"
  light:
    primary: "#00450D"
    on-primary: "#FFFFFF"
    primary-container: "#1B5E20"
    on-primary-container: "#90D689"
    secondary: "#76593B"
    on-secondary: "#FFFFFF"
    secondary-container: "#FED6B0"
    on-secondary-container: "#432B11"
    tertiary: "#6B1D3D"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#883454"
    on-tertiary-container: "#FFAEC6"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FDF9F1"
    on-background: "#1C1C17"
    surface: "#FDF9F1"
    surface-dim: "#DDDAD2"
    surface-bright: "#FDF9F1"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F7F3EB"
    surface-container: "#F1EDE6"
    surface-container-high: "#ECE8E0"
    surface-container-highest: "#E6E2DA"
    on-surface: "#1C1C17"
    surface-variant: "#DCE5D6"
    on-surface-variant: "#41493E"
    outline: "#586155"
    outline-variant: "#C0C9BB"
    inverse-surface: "#31302B"
    inverse-on-surface: "#F4F0E8"
    inverse-primary: "#91D78A"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

**Instrument Sans** brings clear, friendly structure to headings and action labels, while **Alata** provides wide, open letterforms for body copy at a minimum of 16px for effortless outdoor reading. **Red Hat Mono** is reserved for percentages, dates, and technical metrics.

```yaml
typography:
  display-lg:
    fontFamily: "Instrument Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Instrument Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Instrument Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Instrument Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Alata"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Alata"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.1px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 22px
    letterSpacing: 0px
```

## Layout & Spacing

A mobile-first single-column **Fluid Grid** (390px target viewport) built on an 8px spacing scale with a 4px half-step. Page margins are 20px (`page-margin`) with generous 16px–24px vertical gaps so cards breathe and touch targets never crowd each other. All interactive controls meet a minimum 48px height or tap area.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 20px
```

## Elevation & Depth

Hierarchy relies on **Tonal layers** and crisp **Low-contrast outlines** (`outline-variant`) rather than heavy drop shadows, which wash out in bright sunlight. Primary cards sit on `surface-container-lowest` (`#FFFFFF`) over the warm `surface` (`#FDF9F1`) canvas with a subtle 1px `outline-variant` border.

## Shapes

Generous, friendly rounded corners soften every touch target and container: `lg` (`16px`) for cards and primary buttons, `xl` (`24px`) for hero scan cards and photo frames, and `full` (`9999px`) for language pills and urgency badges.

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is calm, purposeful, and lightweight for slow connections and low-end phones. State transitions land in 120ms, while scanning feedback uses a gentle, continuous pulse on the leaf frame without layout shifts.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, encouraging, and plain-spoken. Avoid botanical jargon; say "Yellow spots on lower leaves" instead of "Chlorotic foliar lesions."
- **Capitalisation:** Sentence case everywhere ("Scan leaf", "See treatment", "Check your plant's health in seconds").
- **Icon-first clarity:** Every button, tip, urgency badge, and navigation item pairs a simple outline icon with a short 1–3 word label.
- **Urgency & numbers:** Percentages and dates use `tabular-nums` (`mono-md` or `label-lg`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
