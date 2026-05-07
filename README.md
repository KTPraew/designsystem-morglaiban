# Morglaiban Design System

Healthcare UI component library for the Morglaiban patient app and clinical desktop system. Built on trust, clarity, and accessibility.

---

## Stack

| Tool | Purpose |
|---|---|
| Next.js 15 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling via design tokens |
| Storybook 8 | Component development & docs |
| Sarabun | Primary typeface (Thai + Latin) |

---

## Getting Started

```bash
npm install
```

### Run the design system reference page

```bash
npm run dev
```

Opens at `http://localhost:3000` — a full-page reference showing all colors, typography, spacing, border radius, and component variants.

### Run Storybook

```bash
npm run storybook
```

Opens at `http://localhost:6006` — isolated component stories for Button, Card, Chip, and Input.

### Build for production

```bash
npm run build
npm run start
```

---

## Design Tokens

Tokens are defined in [`DESIGN.md`](./DESIGN.md) and exported to [`tailwind.config.js`](./tailwind.config.js).

To lint the design file:

```bash
npm run lint:design
```

To re-export tokens to Tailwind format:

```bash
npx @google/design.md export DESIGN.md --format tailwind
```

### Colors

| Token | Hex | Usage |
|---|---|---|
| `primary` | `#166EA8` | Primary actions, links, active states |
| `primary-dark` | `#0F4F7A` | Hover/pressed on primary |
| `primary-light` | `#E8F3FB` | Backgrounds, selected states |
| `secondary` | `#419DA2` | Accents, health-themed elements |
| `secondary-dark` | `#2D7277` | Text on secondary-light backgrounds |
| `secondary-light` | `#EAF6F6` | Health tip cards, info surfaces |
| `neutral-900` | `#1A2332` | Default body text |
| `neutral-700` | `#3D4F60` | Secondary text, labels |
| `neutral-500` | `#7A8A99` | Placeholder, muted text |
| `neutral-200` | `#E8ECF0` | Borders, dividers |
| `neutral` | `#F5F7FA` | Page background |
| `surface` | `#FFFFFF` | Card and container backgrounds |
| `error` | `#C0392B` | Validation errors, destructive actions |
| `success` | `#1E7E4E` | Confirmed states |
| `warning` | `#8B5700` | Alerts requiring attention |

### Typography Scale

All text uses **Sarabun** at the following scales:

| Token | Size | Weight |
|---|---|---|
| `display` | 36px | 700 |
| `headline-lg` | 28px | 700 |
| `headline-md` | 22px | 600 |
| `headline-sm` | 18px | 600 |
| `body-lg` | 18px | 400 |
| `body-md` | 16px | 400 |
| `body-sm` | 14px | 400 |
| `label-lg` | 16px | 500 |
| `label-md` | 14px | 500 |
| `label-sm` | 12px | 500 |
| `caption` | 12px | 400 |

---

## Components

### Button

```tsx
import { Button } from '@/components/Button/Button'

<Button variant="primary">Book Appointment</Button>
<Button variant="secondary">View Records</Button>
<Button variant="ghost">Cancel</Button>
<Button variant="danger">Cancel Appointment</Button>
<Button variant="primary" size="sm">Small</Button>
<Button variant="primary" disabled>Disabled</Button>
```

**Props:** `variant` · `size` (sm / md / lg) · `fullWidth` · all native `<button>` attributes

---

### Chip

```tsx
import { Chip } from '@/components/Chip/Chip'

<Chip variant="success">Confirmed</Chip>
<Chip variant="warning">Action Required</Chip>
<Chip variant="error">Cancelled</Chip>
<Chip variant="primary">Upcoming</Chip>
<Chip variant="secondary">Health Check</Chip>
```

**Props:** `variant` (default / primary / secondary / success / warning / error)

---

### Card

```tsx
import { Card } from '@/components/Card/Card'

<Card>Static content</Card>
<Card interactive onClick={() => {}}>Clickable card</Card>
<Card accent>Health tip or info card</Card>
```

**Props:** `interactive` · `accent` · `onClick`

---

### Input

```tsx
import { Input } from '@/components/Input/Input'

<Input label="Full Name" placeholder="Enter your full name" required />
<Input label="Phone" helperText="For appointment reminders." />
<Input label="HN Number" error="HN number not found." />
<Input label="Patient ID" value="PT-2024-00123" disabled />
```

**Props:** `label` · `helperText` · `error` · all native `<input>` attributes

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, Sarabun font, metadata
│   ├── page.tsx            # Design system reference page
│   └── globals.css         # Tailwind directives
├── components/
│   ├── Button/
│   ├── Card/
│   ├── Chip/
│   ├── DesignSystemPage/   # Full reference page component
│   └── Input/
└── stories/
    └── DesignSystem.stories.tsx
.storybook/
public/
  logo.svg
DESIGN.md                   # Source of truth for design tokens
tailwind.config.js          # Tokens wired as Tailwind classes
```

---

## Contexts

This design system serves two surfaces that share the same visual language:

- **Patient app** — mobile-first, single-column, bottom navigation. Focused on reassurance and ease of use.
- **Clinical desktop** — multi-column, sidebar navigation, information-dense. Focused on fast scanning and precise data entry.

---

## Accessibility

- WCAG AA contrast maintained across all component states (verified via `@google/design.md lint`)
- All interactive elements have `focus-visible` ring styles
- Form inputs use persistent above-field labels — never placeholder-only
- Status information is never conveyed by color alone

---

## License

Private — Morglaiban Health Platform
