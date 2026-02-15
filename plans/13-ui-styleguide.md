# Phase 13 — UI Style Guide (Modern Minimalist / Linear)

## Objective
Define a distinct, high-quality "Product-Led" aesthetic.
Avoid generic "AI slop" by focusing on precision, typography, and subtle interactions.

## Palette (Zinc Neutral)
- **Background**: `white` / `zinc-950` (dark mode)
- **Foreground**: `zinc-950` / `zinc-50`
- **Surface**: `zinc-50` / `zinc-900`
- **Border**: `zinc-200` / `zinc-800`
- **Primary**: `zinc-900` / `zinc-50` (high contrast)
- **Accent**: `indigo-500` (interactive focus rings, subtle badges)
- **Muted**: `zinc-100` / `zinc-800`

## Typography
- **Font**: Inter (Variable)
- **Weights**: Regular (400), Medium (500), Semibold (600)
- **Tracking**: `-0.025em` for headings, `0` for body.
- **Leading**: `relaxed` (1.625) for readability.

## UI System
- **Base**: shadcn/ui (Zinc theme)
- **Radius**: `0.5rem` (8px) - balanced, not too round, not too sharp.
- **Shadows**: `shadow-sm`, `shadow-lg` (soft, diffuse).
- **Borders**: 1px solid, often with `opacity-40`.

## UI Motifs
- **Cards**: Clean, bordered surfaces with subtle hover lifts (`-translate-y-0.5`).
- **Glass**: `backdrop-blur-md` or `xl` for overlays and sticky headers.
- **Inputs**: Minimalist, no background until focused or filled (or very light gray).
- **Badges**: Pill-shaped but small text (`text-xs`), subtle colors.

## Motion
- **Transitions**: `duration-200 ease-out` (snappy).
- **Hover**: Subtle scale (`scale-[1.02]`) or background shift.
- **Dialogs**: Scale-in + Fade-in (`zoom-in-95`).
