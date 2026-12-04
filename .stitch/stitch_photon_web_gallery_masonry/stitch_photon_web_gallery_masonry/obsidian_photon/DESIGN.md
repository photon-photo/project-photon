---
name: Obsidian Photon
colors:
  surface: '#0f131c'
  surface-dim: '#0f131c'
  surface-bright: '#353943'
  surface-container-lowest: '#0a0e17'
  surface-container-low: '#181c25'
  surface-container: '#1c2029'
  surface-container-high: '#262a33'
  surface-container-highest: '#31353f'
  on-surface: '#dfe2ef'
  on-surface-variant: '#c3c6d1'
  inverse-surface: '#dfe2ef'
  inverse-on-surface: '#2c303a'
  outline: '#8d919b'
  outline-variant: '#434750'
  surface-tint: '#a8c8ff'
  primary: '#a8c8ff'
  on-primary: '#003061'
  primary-container: '#6a92d0'
  on-primary-container: '#002955'
  inverse-primary: '#355f9a'
  secondary: '#bdc7d7'
  on-secondary: '#27313d'
  secondary-container: '#3e4855'
  on-secondary-container: '#acb6c5'
  tertiary: '#a5c8ff'
  on-tertiary: '#00315f'
  tertiary-container: '#6f92c7'
  on-tertiary-container: '#002a53'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d5e3ff'
  primary-fixed-dim: '#a8c8ff'
  on-primary-fixed: '#001b3c'
  on-primary-fixed-variant: '#174781'
  secondary-fixed: '#d9e3f4'
  secondary-fixed-dim: '#bdc7d7'
  on-secondary-fixed: '#121c28'
  on-secondary-fixed-variant: '#3e4855'
  tertiary-fixed: '#d4e3ff'
  tertiary-fixed-dim: '#a5c8ff'
  on-tertiary-fixed: '#001c3a'
  on-tertiary-fixed-variant: '#204878'
  background: '#0f131c'
  on-background: '#dfe2ef'
  surface-variant: '#31353f'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 34px
    letterSpacing: -0.015em
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '500'
    lineHeight: 26px
    letterSpacing: -0.005em
  body-lg:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
  label-lg:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.03em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 10px
    fontWeight: '400'
    lineHeight: 12px
    letterSpacing: 0.04em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-compact: 0.5rem
  margin: 1.5rem
  margin-mobile: 0.75rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 0.75rem
  space-lg: 1rem
  space-xl: 1.5rem
---

## Brand & Style
This design system is engineered specifically for pro photography darkrooms, studio post-production suites, and precision photo gallery curations. The interface operates as an invisible optical chassis: it prioritizes image luminescence, wide-gamut chromatic fidelity, and glare-free prolonged exposure for discerning colorists and digital technicians.

The aesthetic fuses **Precision Instrumentalism** with an understated **Minimalist Darkroom** ethos. Visual noise is stripped down to surgical micro-borders, razor-sharp monospaced readouts, and calibrated neutral-density layering that prevents color-cast fatigue. The atmosphere evokes top-tier studio hardware, reference grading monitors, and high-end photographic apparatus.

## Colors
The palette relies on deep, non-crushed, neutral-slate foundations that isolate high dynamic range imagery without perceptual interference:

- **Surface Floor (`#0e1117`):** The foundational viewport backcloth, engineered to absorb peripheral reflection and calibrate pure black point reference.
- **Surface Elevation 1 (`#131720`):** Default panel and docked rail background.
- **Surface Elevation 2 (`#181d28`):** Inspector widgets, segmented controls, and modal card canvases.
- **Surface Elevation 3 (`#1e2433`):** Active interactive overlays, tool popovers, and hovered surface states.
- **Borders & Dividers (`#262d3d`):** Sub-pixel architectural delineation providing crisp structural containment without visual clutter.
- **Primary Accent (`#6088c6`):** Focal slate blue used for active tool selections, histogram accents, and primary confirmation calls.
- **Primary Interactive Hover (`#4f73a6`):** Subdued deeper slate for pressed and stateful feedback.
- **High-Contrast Text (`#f0f3f8`):** Razor-sharp, low-glare white for core metadata, EXIF parameters, and primary labels.
- **Secondary Muted (`#8c96a5`):** Calibrated gray for inactive labels, axis grids, histogram scales, and secondary data.

## Typography
The system balances human-centered interface navigation via **Inter** with the dense, tabular precision of **JetBrains Mono**.

- **Inter** commands all structural titles, modal dialogs, and workspace documentation, delivering clean geometry without idiosyncratic distractions.
- **JetBrains Mono** governs the photographic instrumentation layer: shutter speed fractions (`1/250s`), aperture notation (`ƒ/1.4`), ISO levels, Kelvin white balance scales, color coordinate matrices, and curve inputs. Numerical readouts remain monospaced and strictly aligned to eliminate jitter during active scrub and slider scrubbing.

## Layout & Spacing
A dense, fixed-and-docked workspace layout modeled around professional digital audio and video workstations. 

- **Studio Canvas:** The primary photographic viewport is fluid and maximizes image aspect ratios, anchored by fixed-width side utility rails (320px histogram/inspector rail, 64px rapid-tool bar, 180px bottom contact-strip filmstrip).
- **Responsive Adaptation:**
  - **Desktop (≥ 1280px):** Multi-dock arrangement. Viewport center canvas auto-centers full-bleed images surrounded by pinned tool palettes, inspector panels, and filmstrip.
  - **Tablet (768px - 1279px):** Right-hand inspector transitions to a collapsible slide-over tray; filmstrip shifts into an overlay drawer.
  - **Mobile (< 768px):** Single-column stacked workflow with full-width preview canvas, modular thumb-accessible bottom toolbars, and modal sheet parameter sheets.

## Elevation & Depth
In a professional color evaluation darkroom, heavy drop shadows distort the perceived luminance of visual media. Visual hierarchy is established strictly via **Tonal Stepping** and **Low-Contrast Outlines**:

- **Ground Zero (Base Canvas):** `#0e1117` provides zero-elevation baseline luminance.
- **Docked Panels & Surfaces:** Rendered in `#131720` bordered by a crisp `1px solid #262d3d`.
- **Floating Palettes & Menus:** Lift to `#181d28` using a hairline `1px solid #262d3d` border reinforced only by an ambient, low-spread dark shadow (`box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45)`).
- **Interactive States:** Indicated by stepped tonal shift to `#1e2433` alongside `#6088c6` micro-accents rather than drastic height changes.

## Shapes
Geometry is disciplined and technical. A `Soft` corner profile (`roundedness: 1`, 0.25rem / 4px base radius) is universally applied to preserve an engineered, instrument-grade appearance. 

Input controls, thumbnail frames, histogram containers, and buttons utilize the 4px curvature to remain modern while avoiding the casual feel of pill-shaped or bulbous contours. Gallery asset frames remain sharp or strictly `0.25rem` to prioritize full image boundaries.

## Components

### Buttons & Tool Triggers
- **Primary Action:** Background `#6088c6`, foreground `#f0f3f8`, border `1px solid #6088c6`. Hover shifts to `#4f73a6`.
- **Ghost / Tool Button:** Background transparent, border `1px solid transparent`, icon/text `#8c96a5`. Active/Selected state shifts background to `#1e2433`, border to `#262d3d`, and icon/text to `#6088c6`.
- **Paddings:** Micro-density (`0.375rem 0.625rem`) with `0.25rem` corner radius.

### Input Fields & Scrubbable Numeric Boxes
- Base background `#131720`, border `1px solid #262d3d`, text `#f0f3f8`, font `JetBrains Mono`.
- Active focus state transitions the border to `1px solid #6088c6` with zero glow.
- Numeric drag scrubbers feature horizontal drag indicators rendered in `#8c96a5`.

### Chips & Filter Tags
- Background `#181d28`, border `1px solid #262d3d`, text `#8c96a5`, typography `label-sm`.
- Active state: background `#1e2433`, text `#f0f3f8`, border `1px solid #6088c6`.

### Segmented Controls & Sliders (Exposure, Contrast, Curves)
- Slider track uses a 2px horizontal line `#262d3d`. 
- Draggable thumb is a crisp 12px circular pip `#f0f3f8` centered with a `1px solid #6088c6` accent on scrub.
- Center-zero sliders display a persistent micro-tick at 0 value in `#8c96a5`.

### Checkboxes & Radio Buttons
- Square geometry with 2px corner radius, base border `1px solid #262d3d`, background `#131720`.
- Checked state: `#6088c6` fill with `#f0f3f8` checkmark icon.

### Gallery Cards & Asset Thumbnails
- Background `#181d28` wrapped in `1px solid #262d3d`.
- Asset metadata strip displays badge indicators (RAW, DNG, HDR) rendered in `label-sm` monospaced tags.
- Selected state frames the asset with a persistent `2px solid #6088c6` highlight ring.

### Histograms & Waveform Viewers
- Full-bleed container in `#0e1117` with hairline grid lines in `#1e2433`.
- RGB channel waveforms rendered with translucent overlays blending into a composite slate-white tonal curve.