---
version: alpha
name: Morglaiban Health Design System
description: A healthcare design system serving patients on mobile and doctors on desktop, built on trust, clarity, and accessibility.
colors:
  primary: "#166EA8"
  primary-light: "#E8F3FB"
  primary-dark: "#0F4F7A"
  secondary: "#419DA2"
  secondary-light: "#EAF6F6"
  secondary-dark: "#2D7277"
  neutral: "#F5F7FA"
  neutral-200: "#E8ECF0"
  neutral-300: "#C8D0DA"
  neutral-500: "#7A8A99"
  neutral-700: "#3D4F60"
  neutral-900: "#1A2332"
  surface: "#FFFFFF"
  on-surface: "#1A2332"
  error: "#C0392B"
  error-light: "#FDECEA"
  success: "#1E7E4E"
  success-light: "#E9F7EF"
  warning: "#8B5700"
  warning-light: "#FEF6E4"
typography:
  display:
    fontFamily: Sarabun
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Sarabun
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Sarabun
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.3
  headline-sm:
    fontFamily: Sarabun
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
  body-lg:
    fontFamily: Sarabun
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Sarabun
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Sarabun
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
  label-lg:
    fontFamily: Sarabun
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.4
  label-md:
    fontFamily: Sarabun
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
  label-sm:
    fontFamily: Sarabun
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0.02em
  caption:
    fontFamily: Sarabun
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  base: 8px
  gutter: 16px
  section: 32px
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 12px
  xl: 16px
  2xl: 24px
  full: 9999px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.md}"
    padding: 12px 24px
    height: 48px
  button-primary-hover:
    backgroundColor: "{colors.primary-dark}"
  button-primary-disabled:
    backgroundColor: "{colors.neutral-200}"
    textColor: "{colors.neutral-700}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
    padding: 12px 24px
    height: 48px
  button-secondary-hover:
    backgroundColor: "{colors.primary-light}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
    padding: 12px 24px
  button-danger:
    backgroundColor: "{colors.error}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: 12px 24px
    height: 48px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 12px 16px
    height: 48px
  input-focus:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
  input-error:
    backgroundColor: "{colors.error-light}"
    textColor: "{colors.on-surface}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 20px
  card-interactive:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 20px
  chip-default:
    backgroundColor: "{colors.neutral-200}"
    textColor: "{colors.neutral-700}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 4px 12px
  chip-primary:
    backgroundColor: "{colors.primary-light}"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
    padding: 4px 12px
  chip-success:
    backgroundColor: "{colors.success-light}"
    textColor: "{colors.success}"
    rounded: "{rounded.full}"
    padding: 4px 12px
  chip-warning:
    backgroundColor: "{colors.warning-light}"
    textColor: "{colors.warning}"
    rounded: "{rounded.full}"
    padding: 4px 12px
  chip-error:
    backgroundColor: "{colors.error-light}"
    textColor: "{colors.error}"
    rounded: "{rounded.full}"
    padding: 4px 12px
  navigation-bar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.neutral-700}"
  navigation-bar-active:
    textColor: "{colors.primary}"
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.neutral-900}"
  card-accent:
    backgroundColor: "{colors.secondary-light}"
    textColor: "{colors.secondary-dark}"
    rounded: "{rounded.lg}"
    padding: 20px
  chip-secondary:
    backgroundColor: "{colors.secondary-light}"
    textColor: "{colors.secondary-dark}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 4px 12px
  badge-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 2px 8px
  divider:
    backgroundColor: "{colors.neutral-300}"
  progress-track:
    backgroundColor: "{colors.neutral-500}"
    rounded: "{rounded.full}"
    height: 4px
---

# Morglaiban Health Design System

## Overview

Morglaiban is a healthcare platform designed to build trust between patients and medical professionals. The system serves two distinct contexts: a **mobile-first patient app** focused on accessibility, reassurance, and ease of navigation for everyday users managing their health; and a **desktop clinical system** for doctors that prioritizes information density, fast scanning, and precise data entry.

Both surfaces share the same design language — the same colors, typeface, and component vocabulary — so that visual consistency reinforces the sense of a unified, trustworthy platform, even when the layouts and interaction patterns differ.

The overarching design character is **calm, clear, and clinical without being cold**. Interfaces should feel organized and confident, reducing anxiety for patients and cognitive load for clinicians. Whitespace, clear hierarchy, and restrained use of color are central to achieving this.

## Colors

The palette is anchored in two complementary blues that convey expertise, calm, and health. Semantic colors (error, success, warning) are used exclusively to communicate system states — never decoratively.

- **Primary (#166EA8):** A medium-depth blue that carries the brand and conveys medical authority and trust. Used for primary actions, active navigation states, links, and key interactive elements.
- **Primary Light (#E8F3FB):** A near-white tint of Primary, used as a background for highlighted content, selected states, and information banners.
- **Primary Dark (#0F4F7A):** A deeper shade for hover and pressed states on Primary elements.
- **Secondary (#419DA2):** A calm teal that pairs with Primary to suggest health and wellbeing. Used for secondary actions, supporting UI elements, and illustrative accents.
- **Secondary Light (#EAF6F6):** A soft tint of Secondary for backgrounds and subtle highlights.
- **Neutral (#F5F7FA):** The application background. A cool near-white that keeps pages feeling airy and clinical.
- **Neutral 900 (#1A2332):** The default text color. A near-black with a slight blue cast to harmonize with the brand palette.
- **Surface (#FFFFFF):** Pure white used for cards, modals, and elevated containers.
- **Error (#C0392B):** Reserved strictly for validation errors, destructive actions, and critical alerts.
- **Success (#1E7E4E):** Confirmation states — completed appointments, successful submissions.
- **Warning (#8B5700):** Soft alerts that require attention but are not critical — upcoming expiry, incomplete profiles.

## Typography

All text is set in **Sarabun**, a humanist sans-serif with native Thai and Latin support, making it well-suited for a healthcare system that serves Thai-speaking patients and clinicians. The typeface's open letterforms and generous x-height promote legibility at small sizes and in clinical data-heavy contexts.

- **Display / Headline:** Sarabun Bold used for page titles and major section headers. Letter spacing is slightly tightened to give headlines presence and stability.
- **Body:** Sarabun Regular at 1.6 line height ensures comfortable reading for instructions, medical guidance, and appointment details. Minimum body size is 14px to maintain accessibility.
- **Labels:** Sarabun Medium used for interactive element labels (buttons, form labels, navigation) where weight distinction clarifies affordance.
- **Caption:** 12px Regular for supporting metadata — timestamps, record IDs, secondary details — never used for primary content.

The typeface scale is intentionally conservative, favoring readability over expressiveness. Avoid decorative weight mixing within a single screen.

## Layout

The patient app follows a **single-column, mobile-first layout** with a maximum content width of 480px. A fixed bottom navigation bar is used for primary wayfinding. Content sections are separated by 32px vertical spacing to prevent visual crowding on small screens.

The doctor desktop system follows a **multi-column layout** with a persistent left sidebar for navigation, a main content area (min 640px), and an optional right panel for contextual details (patient summary, related records). A 12-column grid with 24px gutters is used at 1280px and above.

Both contexts use an **8px base grid**. All spacing values are multiples of 8px (with a 4px half-step for compact/inline adjustments). This ensures visual rhythm is maintained across components regardless of context.

Cards are the primary content containers in both surfaces. Group related information within a card; avoid placing heterogeneous content types in a single card.

## Elevation & Depth

Elevation is expressed through **subtle shadow and background layering**, not strong drop shadows. Healthcare UIs benefit from visual flatness to reduce distraction and keep focus on content.

- **Level 0 (Flat):** Neutral background (#F5F7FA). No shadow. Used for page backgrounds.
- **Level 1 (Card):** White surface (#FFFFFF) with a 1px neutral-200 border. Used for cards and inline containers.
- **Level 2 (Floating):** White surface with a soft shadow (`0 2px 8px rgba(26,35,50,0.10)`). Used for dropdowns, popovers, and tooltips.
- **Level 3 (Modal):** White surface with a medium shadow (`0 8px 32px rgba(26,35,50,0.16)`) and a dimmed backdrop. Used for dialogs and modal sheets.

Do not use colored shadows or large blur radii. Healthcare contexts demand restraint.

## Shapes

Shape language is **gently rounded** — enough softness to feel approachable to anxious patients, but not so playful that it undermines clinical credibility.

- **Small radius (4px):** Chips, badges, inline tags.
- **Medium radius (8px):** Buttons, input fields, small cards.
- **Large radius (12px):** Standard cards, containers, bottom sheets.
- **Full radius (9999px):** Pill chips only — use sparingly for status badges.

Avoid sharp (0px) corners on interactive elements in patient-facing screens. Avoid very large radii (24px+) on components that contain dense information, as they waste usable space.

## Components

### Buttons

The button hierarchy enforces a **one primary action per screen** rule to guide patients and clinicians clearly.

- **Primary Button:** #166EA8 fill, white label. Used for the single most important action per screen (e.g., "Book Appointment", "Confirm", "Submit"). Height 48px on mobile for tap targets; acceptable at 40px on desktop.
- **Secondary Button:** White fill with a 1.5px #166EA8 border, primary-colored label. Used for supporting actions alongside a primary button.
- **Ghost Button:** No fill, no border, primary-colored label. Used for tertiary actions (e.g., "Cancel", "Skip") where visual weight must be minimal.
- **Danger Button:** #C0392B fill, white label. Used only for irreversible destructive actions (e.g., "Delete Record", "Cancel Appointment"). Always pair with a confirmation dialog.

Button labels use Sarabun Medium 16px. Never use icons alone as buttons without a visible label in patient-facing UI.

### Input Fields

All inputs are 48px tall (mobile) or 40px (desktop) with 8px radius. Labels sit above the field, never inside it as placeholder-only text. Helper text appears below the field in 12px caption style. Error state turns the border #C0392B and displays a red error message below.

### Cards

Cards are the primary grouping mechanism. Each card should represent a single, coherent unit of information (e.g., one appointment, one test result, one medication). Do not stack cards within cards. Use a 20px internal padding as the default.

Interactive cards (tappable/clickable) must have a visible hover/press state — either a neutral-200 background shift or a primary-light highlight — to confirm interactivity.

### Status Chips

Status chips communicate appointment, prescription, and health record states. Use semantic color chips only (never Primary Blue for status). Common states:

- **Confirmed / Active:** Success chip (green)
- **Pending / Upcoming:** Primary chip (blue)
- **Action Required:** Warning chip (amber)
- **Cancelled / Rejected:** Error chip (red)

### Navigation

- **Patient app:** Fixed bottom navigation bar with 4–5 icon + label items. Active item uses Primary color. Inactive items use neutral-500.
- **Doctor desktop:** Persistent left sidebar with grouped navigation sections. Active item uses Primary Light background with Primary text. Section headers use label-sm in neutral-500.

## Do's and Don'ts

- Do use Primary Blue (#166EA8) only for the single most important interactive element per screen
- Do maintain WCAG AA contrast ratios — 4.5:1 for body text, 3:1 for large text and UI components
- Do use Sarabun for all text; never substitute another typeface
- Do label every form field with a persistent above-field label — never rely on placeholder text alone
- Do use status chips for appointment and record states; never use raw color fills on text to convey status
- Don't use the error color (#C0392B) for decorative or brand purposes — it must only signal a problem state
- Don't mix rounded and sharp corners in the same component
- Don't display more than one Primary Button per screen
- Don't use color as the only differentiator for important information — always pair with an icon or label (critical for color-blind users)
- Don't reduce body text below 14px on any patient-facing surface
