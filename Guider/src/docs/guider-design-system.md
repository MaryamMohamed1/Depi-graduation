# Design System & Usage Guide

## Typography

**Font Family**: `Plus Jakarta Sans`
**Script Font**: `Caveat` (class `font-script`)
**Usage**: Automatically applied to the `body`.
**Class**: `font-sans`

## Brand Colors

| Color Name         | Hex       | Usage                        | Tailwind Class                             |
| :----------------- | :-------- | :--------------------------- | :----------------------------------------- |
| **Primary Green**  | `#006B5A` | Solid Buttons, Links, Prices | `bg-primary`, `text-primary`               |
| **Primary Ink**    | `#002425` | Headings, Button Hover       | `text-primary-ink`, `hover:bg-primary-ink` |
| **Primary Mint**   | `#86F3D8` | Light accents, Footer titles | `bg-primary-container`                     |
| **Secondary Teal** | `#14967F` | Teal accent                  | `bg-teal`, `text-teal`                     |
| **Deep Green**     | `#0B3B3C` | Dark Hero banner             | `bg-deep`                                  |
| **Footer Green**   | `#0B4044` | Footer background            | `bg-footer`                                |
| **Gold**           | `#F4B446` | Badges, Stars                | `bg-gold`, `text-gold`                     |
| **Surface**        | `#FBF9F6` | Page background              | `bg-surface`, `bg-background`              |
| **Card**           | `#FFFFFF` | Cards and Inputs             | `bg-card`                                  |
| **Muted**          | `#F5F3F0` | Soft Buttons, Bot bubble     | `bg-muted`                                 |
| **Muted 2**        | `#EFEEEB` | Borders and lines            | `border-muted2`                            |
| **Ink**            | `#1B1C1A` | Main text                    | `text-ink`, `text-foreground`              |
| **Ink Soft**       | `#404848` | Secondary text, Labels       | `text-ink-soft`                            |
| **Ink Muted**      | `#7AA5A6` | Placeholders                 | `text-ink-muted`                           |
| **Outline**        | `#C0C8C8` | Input and outline borders    | `border-outline`                           |
| **Danger**         | `#BA1A1A` | Errors                       | `text-danger`, `bg-danger`                 |

## Radius & Shadows

### Radius

- **Controls and inputs**: `12px` gives `rounded-lg` (`--radius: 0.75rem`)
- **Cards**: `16px` gives `rounded-xl`
- **Buttons, chips, badges**: `999px` gives `rounded-full`

### Shadows

- **Card**: `0 1px 2px rgba(0, 0, 0, 0.05)` gives `shadow-card`
- **Hover**: `0 4px 6px -1px rgba(0, 0, 0, 0.1)` gives `shadow-hover`
- **Primary button**: `0 4px 6px -1px rgba(0, 107, 90, 0.2)` gives `shadow-brand`

## Icons

The project uses **Lucide React** for interface icons. Keep one consistent outline style across the product.

### Installation

```bash
npm install lucide-react
npm install react-icons
```

### Rules

| Use | Class / value |
| :-- | :-- |
| Default icon | `icon` (`20px`) |
| Small icon | `icon-sm` (`16px`) |
| Large icon | `icon-lg` (`24px`) |
| Hero/action icon | `icon-xl` (`32px`) |
| Default stroke | `2` |
| Strong stroke | `icon-strong` or `strokeWidth={2.25}` |
| Main icon color | `text-primary` |
| Secondary icon color | `text-ink-soft` |
| Muted icon color | `text-ink-muted` |

Icon colors should come from Tailwind text classes so Lucide can inherit `currentColor`. Use `react-icons` only for brand marks such as Google or Facebook, and do not mix it with regular interface icons.

### React example

```jsx
import { Eye, MapPin, ArrowRight } from 'lucide-react';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebook } from 'react-icons/fa';

export function IconExample() {
  return (
    <div className="flex items-center gap-4">
      <MapPin className="icon text-primary" aria-hidden="true" />
      <Eye className="icon-sm text-ink-muted" aria-label="Show password" />
      <button className="bg-primary text-white rounded-full px-5 py-3">
        Explore
        <ArrowRight className="icon-sm ml-2 inline-block" aria-hidden="true" />
      </button>
      <FcGoogle className="icon" aria-label="Google" />
      <FaFacebook className="icon text-[#1877F2]" aria-label="Facebook" />
    </div>
  );
}
```

The shared `.icon` utilities are defined in `src/index.css`. They control size and stroke only; the `text-*` class controls the color.

## Usage Examples

### Primary Button

```tsx
<button className="bg-primary text-white px-6 py-3 rounded-full font-bold shadow-brand hover:bg-primary-ink transition">
  Get Started
</button>
```

### Featured Badge

```tsx
<span className="bg-gold text-primary-ink px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide">
  Popular
</span>
```

### Card

```tsx
<div className="bg-card border border-muted2 rounded-xl shadow-card p-4 transition hover:shadow-hover">
  <h3 className="text-primary-ink text-[17px] font-bold">Pyramids of Giza</h3>
  <p className="text-ink-soft text-sm">Giza</p>
</div>
```

### Input

```tsx
<input
  className="w-full bg-white border border-outline rounded-lg px-4 py-3 text-base text-ink placeholder:text-ink-muted outline-none focus:border-primary"
  placeholder="Email"
/>
```

### Dark Banner

```tsx
<div className="bg-deep text-white rounded-3xl px-8 py-12">
  <span className="text-primary-container text-xs font-bold uppercase tracking-widest">Explore</span>
  <h1 className="text-white text-3xl md:text-5xl font-extrabold">Discover Egypt</h1>
</div>
```
