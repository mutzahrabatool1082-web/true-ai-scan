---
name: Cyber Forensic Telemetry
colors:
  surface: '#0a1322'
  surface-dim: '#0a1322'
  surface-bright: '#31394a'
  surface-container-lowest: '#050e1d'
  surface-container-low: '#131c2b'
  surface-container: '#17202f'
  surface-container-high: '#212a3a'
  surface-container-highest: '#2c3545'
  on-surface: '#dae2f8'
  on-surface-variant: '#bcc9cd'
  inverse-surface: '#dae2f8'
  inverse-on-surface: '#283141'
  outline: '#869397'
  outline-variant: '#3d494c'
  surface-tint: '#51d7f4'
  primary: '#51d7f4'
  on-primary: '#003640'
  primary-container: '#20b8d5'
  on-primary-container: '#004450'
  inverse-primary: '#00687a'
  secondary: '#4edea3'
  on-secondary: '#003824'
  secondary-container: '#00a572'
  on-secondary-container: '#00311f'
  tertiary: '#ffb3ad'
  on-tertiary: '#68000a'
  tertiary-container: '#ff857e'
  on-tertiary-container: '#820010'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#abedff'
  primary-fixed-dim: '#51d7f4'
  on-primary-fixed: '#001f26'
  on-primary-fixed-variant: '#004e5c'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#ffdad7'
  tertiary-fixed-dim: '#ffb3ad'
  on-tertiary-fixed: '#410004'
  on-tertiary-fixed-variant: '#930013'
  background: '#0a1322'
  on-background: '#dae2f8'
  surface-variant: '#2c3545'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  title-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-lg: 1.5rem
  margin: 1rem
  margin-md: 1.5rem
  margin-lg: 2.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

This design system establishes a high-trust, mission-critical cybersecurity forensic environment tailored for digital media authentication and synthetic artifact detection. Designed for intelligence analysts, digital forensics teams, and verification platforms, the aesthetic blends utilitarian enterprise discipline with subtle futuristic cyber HUD accents.

The design movement combines **Corporate Modernism** with controlled **Glassmorphic Precision**. Interfaces prioritize cognitive clarity over decorative noise: deep void-like navy canvases minimize eye fatigue during prolonged analysis, while ultra-sharp cyan focal points and semantic telemetry alerts (coral red for synthetic manipulation and emerald green for authentic integrity) guide immediate incident triage. Every container edge, metric readout, and data point conveys authoritative technical rigor.

## Colors

The palette operates on calibrated contrast tiers built specifically for deep dark mode workflows.

- **Primary Cyan (`#20B8D5`)**: The core interactive accent, utilized for active scans, key telemetry indicators, interactive anchors, and HUD bounding boxes.
- **Secondary Emerald (`#10B981`)**: The affirmative verification state, signaling human-generated media, validated cryptographic signatures, and safe integrity scores.
- **Tertiary Coral Alert (`#EF4444`)**: The synthetic detection trigger, strictly reserved for deepfake alerts, manipulation flags, anomalous pixel matrices, and critical thresholds.
- **Surfaces & Canvases (`#0B1220`, `#0E1726`, `#17263A`)**: Structural dark navy tones that build tiered depth without pure-black voids, maintaining optimal contrast ratios with low visual vibration.
- **Structural Outlines (`#22364D`, `rgba(255, 255, 255, 0.08)`)**: Hairline borders defining modular data panels and scan envelopes.

## Typography

Typography relies uniformly on **Inter** to ensure micro-legibility across complex technical telemetry, data tables, and dense analytical modules. 

Numeric readouts, score meters, and cryptographic hash strings maintain tabular layout alignment through font-feature settings (`tnum`, `cv02`, `cv03`). Headings maintain tighter letter tracking (-0.015em) for an authoritative visual weight, while functional labels and telemetry tags deploy uppercase transforms with expansive letter spacing (+0.04em) to deliver instant visual categorization in low-light environments.

## Layout & Spacing

The layout model executes a 12-column responsive fluid grid structured for side-by-side comparative inspection (e.g., source media alongside granular analytical decomposition). 

- **Desktop (1200px+)**: Dual-pane command structure. Primary inspection inputs anchor on the left, while real-time inference telemetry, confidence score gauges, and forensic anomaly details span the right with `1.5rem` gutters.
- **Tablet (768px - 1199px)**: Columns stack gracefully into primary preview blocks followed by modular telemetry panels, switching to `1rem` gutters.
- **Mobile (<768px)**: Strict vertical single-column stack with dynamic full-bleed image viewports and compressed vertical rhythm using `space-sm` and `space-md` gaps.

## Elevation & Depth

Visual hierarchy is constructed through **Tonal Layers** combined with **Low-Contrast Outlines** and tactical glassmorphic glows.

- **Base Canvas**: Depth starts at `#0B1220`, grounding the application.
- **Level 1 Panels (Workspaces & Dashboards)**: Background `#0E1726` enclosed by a 1px border of `rgba(34, 54, 77, 0.8)`. No cast shadow is used; structural boundaries depend on sharp border delineation.
- **Level 2 Modules (Cards & Interactive HUD Components)**: Elevated to `#17263A` with subtle backdrop blur (12px) and a micro-glow outline (`rgba(32, 184, 213, 0.15)` on focused or active states).
- **Active Alerts & Threat Overlays**: Floating modal windows and tooltips employ an ambient, deep-tinted shadow (`0 12px 32px -4px rgba(2, 6, 23, 0.75)`) reinforced by a 1px border tinted in the semantic state color (e.g., `#EF4444` for detected anomalies).

## Shapes

The geometric vocabulary applies a balanced **Rounded (`2`)** radius system (0.5rem base) that tempers technical rigor with modern interface design. 

Panels, forensic viewports, and primary containers leverage an 8px radius (`0.5rem`), transitioning to 16px (`1rem`) on outer modular command groupings. Status badges, confidence meters, and action chips adopt standardized 4px or 8px corners, rejecting full pill radiuses to sustain an enterprise cybersecurity feel rather than a casual consumer product.

## Components

### Buttons
- **Primary Cyber Action**: Filled with `#20B8D5`, text in `#0B1220` (600 weight), 8px border radius. Hover introduces a subtle cyan drop-shadow blur (`0 0 16px rgba(32, 184, 213, 0.4)`).
- **Secondary Ghost**: Transparent background with 1px border in `#22364D`, text in high-contrast neutral slate (`#E2E8F0`). On hover, the surface shifts to `rgba(23, 38, 58, 0.8)` with `#20B8D5` text.
- **Danger Action**: Background tinted in `rgba(239, 68, 68, 0.15)`, 1px border in `#EF4444`, text in `#F87171`.

### Confidence Score Gauges & Meters
- Enclosed horizontal progress tracks (`#0B1220` track background, 8px height, 4px border radius).
- Dynamic progress bar fills mapped semantically: `#10B981` for authentic confidence (>85%), shifting to `#EF4444` when synthetic or manipulated signals exceed threat thresholds.

### Chips & Status Badges
- Compact padding (`0.25rem 0.5rem`), bold label typography (`11px` uppercase).
- **AI Detected**: `rgba(239, 68, 68, 0.12)` fill, 1px border `#EF4444`, text `#F87171`, accompanied by a red hazard icon indicator.
- **Human Verified**: `rgba(16, 185, 129, 0.12)` fill, 1px border `#10B981`, text `#34D399`.

### Input & Dropzone Fields
- Inactive file ingest dropzones use a dashed 1.5px border in `#22364D` over an `#0E1726` surface.
- Drag-hover state transforms the border to `#20B8D5` with an internal linear cyan glow (`rgba(32, 184, 213, 0.05)`).

### Analysis Data Cards
- Background `#17263A` over `#0B1220`, framed by hairline `rgba(255, 255, 255, 0.07)` borders.
- Cards host modular forensic breakdowns: model parameter weights, metadata signatures, and pixel heatmaps partitioned cleanly with `space-md` inner padding.