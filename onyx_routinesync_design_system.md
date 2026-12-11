---
name: "Onyx (Light Mode)"
description: "High-clarity light-mode design system for RoutineSync with crisp rose-crimson accents, warm alabaster surfaces, and Archivo + Geist typography."
---

## Overview

Onyx (Light Mode) brings editorial clarity and crisp contrast to RoutineSync's daily habit, chore, and shared family activity tracking. Built on warm alabaster grounds and pure white elevated cards, it uses a single vibrant crimson primary (`#F6005E`) to anchor commits, active tabs, and key progress figures, while warm amber and deep teal distinguish categories and shared obligations without visual clutter.

## Colors

The palette pairs warm off-white surfaces with deep espresso-charcoal ink and a vivid crimson primary accent.

- **Primary (`#F6005E`):** Reserved for the primary commit action, active navigation tab, links, and key progress figures.
- **Primary Soft (`#FFE7E9`):** Used for tinted chips, selected rows, and soft secondary buttons.
- **Secondary (`#C46300`):** Secondary accent for household chores and supporting actions.
- **Tertiary (`#008F8B`):** Category tags, health/errand indicators, and chart accents.
- **Background (`#FBF7F7`) & Surface (`#FFFFFF`):** Warm alabaster page canvas with pure white cards and `Surface 2` (`#F4EFEF`) for inset panels and form fields.
- **Ink (`#1B1314`) & Ink 2 (`#605758`):** High-contrast primary text and muted secondary metadata.
- **Line (`#E3DADB`):** Crisp 1px hairlines and card borders.
- **Inverse (`#1B1314`):** Dark feature cards, status banners, and toasts.
- **Semantic Status:** `Success` (`#217B44`) for completed habits/tasks, `Warning` (`#AB6C00`) for pending/due items, and `Danger` (`#BE423F`) for errors or destructive actions.

```yaml
colors:
  primary: "#F6005E"
  on-primary: "#121212"
  primary-soft: "#FFE7E9"
  on-primary-soft: "#1B1314"
  secondary: "#C46300"
  on-secondary: "#141414"
  tertiary: "#008F8B"
  on-tertiary: "#171717"
  background: "#FBF7F7"
  on-background: "#1B1314"
  surface: "#FFFFFF"
  on-surface: "#1B1314"
  surface-2: "#F4EFEF"
  on-surface-2: "#1B1314"
  ink: "#1B1314"
  ink-2: "#605758"
  line: "#E3DADB"
  inverse: "#1B1314"
  on-inverse: "#FFFFFF"
  success: "#217B44"
  on-success: "#FFFFFF"
  warning: "#AB6C00"
  on-warning: "#0D0D0D"
  danger: "#BE423F"
  on-danger: "#FFFFFF"
```

## Typography

RoutineSync pairs **Archivo** for structured, confident headings and key metrics with **Geist** for clean, highly legible body copy, metadata, and form controls. Numeric streaks, percentages, and timestamps use `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Archivo"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Archivo"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Archivo"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Archivo"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Archivo"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.1px
  body-lg:
    fontFamily: "Geist"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Geist"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Geist"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Geist"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Geist"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

Mobile-first single-column fluid layout (`390px` target viewport) with `16px` horizontal page padding and a consistent `4px`/`8px` spatial grid. Interactive touch targets maintain a minimum `44px` height, and fixed bottom navigation bars reserve matching bottom padding on `<main>`.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 24px
  page-margin: 16px
```

## Elevation & Depth

Hierarchy is established primarily through surface tonal stepping (`Background` `#FBF7F7` → `Surface` `#FFFFFF` → `Surface 2` `#F4EFEF`) and crisp `1px` `Line` (`#E3DADB`) borders. Floating action buttons and bottom navigation bars use subtle, low-opacity ambient shadows to separate from scrolling content.

## Shapes

Clean, approachable geometry: `8px` (`DEFAULT`) for inputs and small controls, `12px` (`md`) for task rows and inset panels, `16px` (`lg`) for primary cards, and `9999px` (`full`) for filter chips, status pills, avatars, and primary action buttons.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are immediate and tactile. Checkbox ticks, chip selections, and button presses respond within `120ms`, while sheets and modal transitions decelerate smoothly over `220ms`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, practical, and encouraging—never preachy or robotic.
- **Capitalisation:** Sentence case for task titles, descriptions, and form labels; title case for screen headers and category names (`Habits`, `Chores`, `Errands`, `Health`).
- **Terminology:** Use "Task" for one-time or scheduled items, "Habit" for recurring daily trackers, and "Shared with Family and Friends" for collaborative items; "Self (Private)" for private tasks.
- **Button and action labels:** Action-oriented verb phrases (`Sign In`, `Save & Notify Family`, `Add Task`, `View Analytics`).
- **Numbers and dates:** Use `tabular-nums` for streaks, percentages, and times (`08:00 AM`, `14:00`, `12-day streak`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **List** → `@components/list.html` — `list-single`, `list-two-line`, `list-leading-icon`, `list-trailing-action`, `list-interactive`, `list-interactive-2`
