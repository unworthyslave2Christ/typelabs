---
name: design-system
description: CSS-variable tokens, light/dark/system themes, 65-char measure, split view, reduced motion
metadata:
  type: user
---

# Design System

## CSS Variable Tokens

All styling uses CSS custom properties defined in `:root` (light) and `[data-theme="dark"]` (dark).

### Color Tokens

| Token | Light | Dark | Usage |
| :--- | :---: | :---: | :--- |
| `--color-bg` | `#f8fafc` | `#0f172a` | Page background |
| `--color-fg` | `#1e293b` | `#f1f5f9` | Main text color |
| `--color-muted` | `#64748b` | `#94a3b8` | Secondary text |
| `--color-accent` | `#3b82f6` | `#60a5fa` | Links, active states |
| `--color-error` | `#ef4444` | `#f87171` | Error messages |
| `--color-success` | `#22c55e` | `#4ade80` | Success states |

### Typography Tokens

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--font-family-base` | `'Inter', system-ui, sans-serif` | Body text |
| `--font-family-mono` | `'JetBrains Mono', 'Source Code Pro', monospace` | Code display |
| `--font-size-base` | `1rem` (16px) | Base font size |
| `--font-size-sm` | `0.875rem` (14px) | Small text |
| `--font-size-lg` | `1.125rem` (18px) | Large text |
| `--line-height-base` | `1.6` | Body line height |
| `--code-bg` | `#f1f5f9` (light) / `#1e293b` (dark) | Code block background |

### Layout Tokens

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--max-width-content` | `65ch` | Maximum content width (readability) |
| `--spacing-xs` | `0.25rem` (4px) | Minimal spacing |
| `--spacing-sm` | `0.5rem` (8px) | Small spacing |
| `--spacing-md` | `1rem` (16px) | Medium spacing |
| `--spacing-lg` | `1.5rem` (24px) | Large spacing |
| `--radius-sm` | `0.125rem` (2px) | Small border radius |
| `--radius-md` | `0.25rem` (4px) | Medium border radius |

### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0s !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0s !important;
  }
}
```

## Theme System

### Light Mode (default)
- `[data-theme]` attribute omitted or set to `light`
- Uses `--color-bg` from `:root`

### Dark Mode
- Set `[data-theme="dark"]` on `<html>` (via system preference or user toggle)
- Colors shift to `[data-theme="dark"]` definitions

### System Preference
```js
// In app/layout.tsx or root component
if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
  document.documentElement.setAttribute('data-theme', 'dark');
}
```

### Color Scheme Toggle
- Persisted in `localStorage` (key: `theme`)
- UI button to switch between light/dark/system
- Respects `prefers-reduced-motion`

## Split View Layout

### Desktop (side-by-side)
- Layout: sidebar (navigation) | main content
- Sidebar: collapsed on mobile, expanded on desktop
- Main content area: `flex: 1`, max-width `65ch`
- Gap between sidebar and content: `var(--spacing-md)`

### Phone (stacked)
- Layout: main content | sidebar (below on larger phones)
- Sidebar: `order: -1` on phone to appear above content
- Full-width content on narrow screens

### Breakpoints
- `max-width: 640px` → phone layout (stacked)
- `min-width: 641px` and `max-width: 1024px` → tablet layout
- `min-width: 1025px` → desktop layout (split view)

## Component Approach

### Shared Components (in `components/`)
- `Exercise.tsx` — inline exercise display with hint system
- `BuyButton.tsx` — pricing page call-to-action
- `ThemeToggle.tsx` — light/dark/system theme switch
- `Sidebar.tsx` — navigation split/stacked
- `LoadingSkeleton.tsx` — placeholder during code execution

### Composition
- Components accept `className` prop for styling overrides
- No inline styles (except temporary/animated states)
- All styles flow through CSS variables

### Accessibility
- Focus-visible styles on all interactive elements
- Color contrast: minimum 4.5:1 for normal text, 3:1 for large text
- Reduced motion respected globally
- ARIA labels on dynamic content