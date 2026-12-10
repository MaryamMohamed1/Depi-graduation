# Guider Design System

The Guider Design System defines the unified Light & Dark Mode visual language, semantic tokens, typography hierarchy, and core UI components (`Button`, `Card`, `Chip`, `Search`) for the **Guider** platform.

## 1. Dual-Theme Color Palette (Light & Dark Mode)

Dark Mode uses layered deep navy-slate surfaces (`#0B131E` to `#28384F`) rather than pure black or inversion, preserving Guider's Navy, Teal, and Warm Sand identity with WCAG AA contrast across every token.

| Semantic Role | Light Hex | Dark Hex | Usage |
| :--- | :--- | :--- | :--- |
| `surface` / `background` | `#FAF8F5` | `#0B131E` | Page canvas |
| `surface-container-lowest` | `#FFFFFF` | `#111B29` | Cards, header, modals, sidebars |
| `surface-container-low` | `#F2F0ED` | `#182435` | Section bands, input wells, disabled states |
| `surface-container` | `#EAE8E5` | `#202E42` | Elevated overlays and menus |
| `on-surface` | `#1B1C1A` | `#F1F4F8` | Primary body & heading ink |
| `on-surface-variant` | `#5B5F64` | `#A8B3C2` | Secondary copy & muted metadata |
| `primary` | `#13293D` | `#5B9BD5` | Links, tertiary accents, focus states |
| `brand-sky` / `brand-azure` | `#13293D` | `#56ADFF` / `#008BF6` (hover) | Dark mode primary CTAs, brand logo, active nav & switcher |
| `on-primary` | `#FFFFFF` | `#061626` | Text on primary / `brand-sky` fill |
| `secondary` | `#1F6777` | `#4CC3D9` | Interactive links, location icons, filter accents |
| `accent` | `#C89B54` | `#E2B76E` | Star ratings, Hidden Gems border highlight |
| `accent-container` | `#FFEEDB` | `#3D2B10` | Hidden Gems editorial highlight background |
| `success` | `#1E7E4E` | `#4ADE80` | Confirmation & accepted states |
| `pending` | `#B45309` | `#FBBF24` | Pending booking / review states |
| `error` | `#BA1A1A` | `#F87171` | Saved heart, destructive & error states |
| `outline-variant` | `#D8D6D2` | `#2B3A4E` | Hairline 1px borders and section dividers |

## 2. Theme Switching (`Light / Dark / System`)

- Theme preference persists in `localStorage` under `'guider-theme'` (`'light' | 'dark' | 'system'`).
- Tailwind v4 `@custom-variant dark (&:where(.dark, .dark *));` toggles all `dark:*` utilities via `<html class="dark">`.
- Photography is preserved unfiltered without dark overlays or CSS dimming.

## 3. UI Components (`src/components/ui/`)

The UI library exports four `.jsx` primitives from `src/components/ui/index.js`:

- **`Button` (`Button.jsx`)**: Variants `primary`, `secondary`, `outline`, `ghost`, `danger`, `accent`; sizes `sm`, `md`, `lg`.
- **`Card` (`Card.jsx`)**: Surface containers (`default`, `action`, `elevated`, `accent`).
- **`Chip` (`Chip.jsx`)**: `CategoryChip`, `FilterChip`, and `Chip`, re-exported from `src/components/ui/index.js`.
- **`Search` (`Search.jsx`)**: `hero` search bar and `sidebar` search input.
