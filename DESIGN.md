# Design Brief

## Direction

Cool Serene Professional — Refined optical shop platform combining public landing page trust-building with focused admin dashboard clarity.

## Tone

Sophisticated refinement through cool undertones and layered elevation; avoiding generic medical/corporate clichés while establishing premium business credibility.

## Differentiation

Distinct surface treatments per structural zone (header border, alternating content backgrounds, footer elevation) with curated shadow hierarchy and deliberately paired display+body typography.

## Color Palette

| Token      | OKLCH         | Role                                  |
| ---------- | ------------- | ------------------------------------- |
| background | 0.98 0.008 230 | Main page background (cool off-white) |
| foreground | 0.18 0.015 230 | Primary text, high contrast           |
| card       | 1.0 0.004 230  | Content cards, elevated surfaces      |
| primary    | 0.42 0.14 240  | Deep ocean blue; hero, CTAs, accents  |
| accent     | 0.6 0.15 170   | Teal complement; secondary highlights |
| muted      | 0.94 0.01 230  | Neutral dividers, disabled states     |
| destructive| 0.55 0.22 25   | Warning, delete actions               |

## Typography

- Display: Space Grotesk — Bold headlines, hero text, premium tech-forward positioning
- Body: General Sans — Body text, UI labels, dashboard tables; refined sans with warmth
- Scale: Hero `text-5xl md:text-7xl font-bold`, Section headings `text-3xl md:text-5xl font-bold`, Labels `text-sm font-semibold uppercase tracking-widest`, Body `text-base`

## Elevation & Depth

Shadow hierarchy: subtle (1px, borders), elevated (cards, modals), premium (hero, CTAs). Depth through layered backgrounds—header distinct from content, content sections alternate subtle `bg-muted/10`, footer on `bg-card` with `border-t`.

## Structural Zones

| Zone    | Background         | Border     | Notes                              |
| ------- | ------------------ | ---------- | ---------------------------------- |
| Header  | bg-card            | border-b   | Clean navigation with shadow      |
| Hero    | gradient-primary   | —          | Full-bleed gradient backdrop      |
| Content | bg-background      | —          | Main area; sections alternate     |
| Sections| bg-muted/10        | —          | Every other section for rhythm    |
| Footer  | bg-card            | border-t   | Elevated, distinct from content   |

## Spacing & Rhythm

Spacious density with consistent 1rem gaps between major sections; cards use 1.5rem padding, hero 4-6rem vertical. Micro-spacing: 0.5rem labels, 0.75rem icons, 1rem component internal spacing.

## Component Patterns

- Buttons: Rounded-lg (0.5rem), primary=bg-primary text-primary-foreground, hover=shadow-elevated, secondary=border border-border bg-background
- Cards: Rounded-lg, bg-card, shadow-subtle, hover=shadow-elevated transition-smooth
- Badges: Rounded-full, bg-accent/20 text-accent, uppercase font-semibold text-xs

## Motion

- Entrance: Fade-in + slide-up stagger on page load, 0.4s ease-out
- Hover: shadow-subtle → shadow-elevated on cards, 0.3s smooth transition on buttons
- Decorative: None; focus on functional micro-interactions

## Constraints

- No generic AI gradients; every gradient intentional (primary/accent/subtle only)
- Text always via CSS tokens, never raw hex or arbitrary colors
- Maintain AA+ contrast light/dark modes
- Max 1 animation per interaction; avoid scattered bounce/pulse effects

## Signature Detail

Gradient accents on display headlines and CTA buttons (primary + accent blend) with no opacity shift—cohesive, premium, distinctive from flat SaaS defaults.
