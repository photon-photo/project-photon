---
name: Photon Precision Slate
colors:
  surface: '#f9f9ff'
  surface-dim: '#d7dae3'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f3fd'
  surface-container: '#ebeef7'
  surface-container-high: '#e5e8f2'
  surface-container-highest: '#dfe2ec'
  on-surface: '#181c23'
  on-surface-variant: '#43474f'
  inverse-surface: '#2d3138'
  inverse-on-surface: '#eef0fa'
  outline: '#737780'
  outline-variant: '#c3c6d0'
  surface-tint: '#3b6091'
  primary: '#355a8c'
  on-primary: '#ffffff'
  primary-container: '#4f73a6'
  on-primary-container: '#f6f7ff'
  inverse-primary: '#a5c8ff'
  secondary: '#5b5f65'
  on-secondary: '#ffffff'
  secondary-container: '#dfe2ea'
  on-secondary-container: '#61656b'
  tertiary: '#90422c'
  on-tertiary: '#ffffff'
  tertiary-container: '#ae5a41'
  on-tertiary-container: '#fff6f4'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d4e3ff'
  primary-fixed-dim: '#a5c8ff'
  on-primary-fixed: '#001c3a'
  on-primary-fixed-variant: '#204878'
  secondary-fixed: '#dfe2ea'
  secondary-fixed-dim: '#c3c6ce'
  on-secondary-fixed: '#181c21'
  on-secondary-fixed-variant: '#43474d'
  tertiary-fixed: '#ffdbd1'
  tertiary-fixed-dim: '#ffb5a0'
  on-tertiary-fixed: '#3b0900'
  on-tertiary-fixed-variant: '#78311b'
  background: '#f9f9ff'
  on-background: '#181c23'
  surface-variant: '#dfe2ec'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 26px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 22px
    letterSpacing: -0.005em
  body-lg:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: -0.005em
  body-md:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
    letterSpacing: 0em
  mono-lg:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: -0.01em
  mono-md:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0em
  mono-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '400'
    lineHeight: 14px
    letterSpacing: 0.01em
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 10px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.08em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-dense: 0.5rem
  margin: 1.5rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 0.75rem
  space-lg: 1rem
  space-xl: 1.5rem
  space-2xl: 2rem
---

## Brand & Style

This design system targets optical engineering teams, computational photographers, and technical curators navigating high-density web assets and sensor datasets. The visual aesthetic fuses high-precision instrumentation with editorial gallery presentation. Drawing directly from modern technical workstation interfaces and Swiss rationalist grids, the aesthetic relies on sharp hairline delineation, disciplined structural density, and quiet mechanical precision rather than synthetic decoration.

The experience should evoke the calibrated confidence of an optical bench: rigorous, noise-free, exact, and utilitarian. Every component is measured down to crisp 1px hairbars and monospaced telemetry values. Focus states, selected tabs, and critical commits cut through slate neutrals with a disciplined, cool cobalt accent, ensuring images and computational artifacts remain the undisputed focal point.

## Colors

The palette is engineered around clean slate tones and optical neutral surfaces, establishing clear luminance differentiation without high-glare eye strain.

### Palette Architecture
- **Primary (`#4F73A6`)**: Used purposefully for active navigational tabs, focal commit anchors, hyperlink selections, and verified telemetry markers. Must always meet minimum 4.5:1 contrast against white surfaces; text rendered over this color must strictly use On Primary (`#FFFFFF`).
- **Primary Soft (`#EBF3FF`)**: Low-luminance tinted fill reserved for active row highlights, chip selection fills, focused state backings, and multi-selection bounding boxes.
- **Secondary (`#2D3137`)**: Deep charcoal graphite used for rigid structure headers, secondary action triggers, dark pill counters, and active viewport tool palettes.
- **Tertiary (`#C96F55`)**: Warm terracotta rust applied strictly to destructive annotations, specialized spectral flags, aperture warnings, or secondary focal markers that require separation from standard system states.
- **Background (`#FAFBFD`)**: Off-white canvas with cool blue-slate undertones to preserve visual contrast for floating image frames.
- **Surface (`#FFFFFF`)**: Primary inspection panels, modal bodies, popover menus, and asset cards.
- **Surface 2 (`#F4F5F8`)**: Track beds, table headers, breadcrumbs ribbons, sidebars, and nested metadata blocks.
- **Ink (`#1E2229`)**: Core typography, active icons, and primary tabular numbers.
- **Ink 2 (`#62666D`)**: Auxiliary attributes, technical labels, breadcrumbs, unselected metadata, and unit notations.
- **Line (`#DEE1E6`)**: Rigid 1px hairline separation grid, panel divides, table borders, and slot markers.
- **Inverse Surface (`#22262D`)**: Dark viewer backdrop, code inspection views, tooltips, and floating floating viewport HUD overlays.

### Semantic Accents
- **Success (`#217B44`)**: Render status, color-calibrated passes, metadata validation.
- **Warning (`#AB6C00`)**: Chromatic aberration limits, clipping alerts, buffer warnings.
- **Danger (`#BE423F`)**: Missing RAW references, corrupted EXIF profiles, uncommitted purge actions.

## Typography

The typographic hierarchy establishes clear technical rigor through an intentional pairing: `Inter` controls UI navigation, context headers, narrative data, and dialogs, while `JetBrains Mono` commands telemetry fields, EXIF metadata, hash digests, spatial dimensions, and data readouts.

### Guidelines
- Standardize all tabular data, image coordinates `(x, y, w, h)`, color spaces, shutter speeds, and commit IDs to `JetBrains Mono`.
- Apply `label-caps` exclusively in uppercase for metadata category badges, input descriptor headers, panel headers, and inspector group toggles.
- Avoid large, loud titles. Headings lean slightly smaller and tighter than typical marketing sites, reinforcing the utility-first, instrument-panel aesthetic.
- Preserve zero-margin baseline alignment when pairing `Inter` inline with `JetBrains Mono` badges or tags.

## Layout & Spacing

The layout model employs a strictly disciplined fluid container system constrained within crisp 1px borders.

### Grid & Density Hierarchy
- **Desktop (>= 1280px)**: 12-column variable fluid grid framed by persistent inspection sidebars (`280px` or `320px` fixed width) with `gutter: 1rem`. High-density views (e.g., asset matrices, contact sheets) collapse gutters to `gutter-dense: 0.5rem`.
- **Tablet (768px - 1279px)**: 8-column layout. Technical inspection rails collapse into slide-out drawer panels or bottom-docked sheets.
- **Mobile (< 768px)**: 4-column layout with `margin-mobile: 1rem`. Complex multi-axis telemetry tables transform into vertical key-value lists.

### Structural Rhythms
- Spacing follows a compact 4px base module (`space-xs` = 4px, `space-sm` = 8px, `space-md` = 12px, `space-lg` = 16px, `space-xl` = 24px).
- Internal component paddings lean dense: buttons use `space-sm` vertical by `space-md` horizontal. 
- Avoid arbitrary decorative margins; separate content through structural 1px lines (`Line: #DEE1E6`) and purposeful tone shifts (`Surface` against `Surface 2`) rather than expansive blank space.

## Elevation & Depth

Visual hierarchy does not rely on prominent blur-heavy drop shadows. In keeping with the instrument-panel philosophy, depth is established via tonal surfaces, hairbars, and subtle, low-spread ambient borders.

### Surface Tiers
- **Base Canvas (`Background`)**: Host canvas behind all primary paneling.
- **Level 1 (`Surface`)**: Ground-level panels, sidebars, gallery canvas partitions. Separated by a 1px border (`#DEE1E6`).
- **Level 2 (`Surface 2`)**: Sunken tracks, header strips, embedded technical metrics, code panels, and unselected tab regions.
- **Floating Overlays**: Modals, filter menus, command palettes, and floating contextual HUDs use `Surface` with a crisp outline (`1px solid #DEE1E6`) paired with a tight, high-attenuation ambient drop shadow: `0 4px 12px -2px rgba(30, 34, 41, 0.08), 0 2px 4px -1px rgba(30, 34, 41, 0.04)`.
- **Dark Optical Workspace (`Inverse: #22262D`)**: Used for high-fidelity image inspection viewports, full-screen canvas modes, and live color grading scopes to isolate photos from ambient light bounce.

## Shapes

The design language selects a Soft (`1`) roundedness profile: base controls, buttons, tool items, and input elements take a restrained `0.25rem` (`4px`) radius.

### Detailed Corner Rules
- **Base Components (Inputs, Buttons, Badges, Tabs)**: `4px` (`rounded-sm`). Imparts micro-softness while sustaining strict architectural geometry.
- **Containment Units (Cards, Modals, Canvas Drawers)**: `8px` (`rounded-lg`) maximum to keep large blocks aligned with the rigid structural grid.
- **Data Indicator Nodes & Status Bullets**: Pure circles (`9999px`) reserved only for camera aperture diagrams, active commit nodes on tree diagrams, or status dots.
- **Tab Connectors & Segmented Controls**: Crisp zero-radius internal dividers within unified `4px` outer frames.

## Components

All components leverage Material Symbols Outlined icons (`20px` or `16px`, `1.5px` stroke weight), perfectly centered with exact baseline parity to font metrics.

### Buttons
- **Primary Button**: Solid fill `#4F73A6`, text `#FFFFFF`, 4px radius. Height `32px` (dense) or `36px` (regular). Hover: `#42618D`. Active: `#385277`. Focus: 2px offset outline using `#4F73A6`.
- **Secondary Button**: Solid fill `#FFFFFF`, border `1px solid #DEE1E6`, text `#1E2229`. Hover: background `#F4F5F8`, border `#62666D`.
- **Subtle / Ghost Button**: Transparent fill, text `#62666D`. Hover: background `#F4F5F8`, text `#1E2229`.
- **Destructive Button**: Solid fill `#BE423F`, text `#FFFFFF`. Hover: `#A53735`.

### Chips & Badges
- **Technical Metadata Chip**: Background `#F4F5F8`, border `1px solid #DEE1E6`, text `#1E2229`, typography `mono-sm`, height `22px`, internal padding `0 6px`.
- **Active Filter Chip**: Background `#EBF3FF`, border `1px solid #4F73A6`, text `#4F73A6`, typography `mono-sm`, with trailing dismiss icon (`close` at 14px).

### Input Fields & Controls
- **Text & Telemetry Inputs**: Surface `#FFFFFF`, border `1px solid #DEE1E6`, text `#1E2229`, placeholder `#62666D`. Height `32px`, typography `body-md` (or `mono-md` for numerical parameters). Focus: border `1px solid #4F73A6`, box-shadow `0 0 0 1px #4F73A6`.
- **Checkboxes & Radios**: 16x16px frame, border `1px solid #DEE1E6`, surface `#FFFFFF`. Checked: background `#4F73A6`, border `#4F73A6`, with white check indicator. Radios use 50% border-radius with a centered 6px dot.

### Cards & Asset Tiles
- **Gallery Asset Card**: Surface `#FFFFFF`, border `1px solid #DEE1E6`, `rounded-lg` (8px), zero decorative shadow. Image thumbnail fills top with a subtle 1px internal inner border. Bottom metadata strip sits on `#F4F5F8` with `JetBrains Mono` readout of file format, dimensions, and lens spec. Selected card state replaces standard border with `2px solid #4F73A6`.

### Segmented View Switchers & Tabs
- Flat tabs bounded inside a persistent `Line: #DEE1E6` bottom border. The active tab draws a distinct bottom border (`2px solid #4F73A6`) with text `#4F73A6`, typography `headline-sm`. Unselected tabs use text `#62666D`.

### Domain-Specific Components
- **Histogram & Waveform Strip**: Embedded `#22262D` dark container within inspection panels, bordered with `#DEE1E6`. Overlaid with RGB channels and EV reference lines rendered in hairbars.
- **Commit / Version Anchor**: Visual diff node timeline using a vertical hairline (`1px solid #DEE1E6`) connecting `10px` circular points. The active commit uses fill `#4F73A6` with an outer `#EBF3FF` ring.
- **EXIF Parameter Matrix**: Dense key-value table utilizing alternating rows (`#FFFFFF` and `#FAFBFD`), separated by 1px hairlines. Key column rendered in `label-caps` (`#62666D`), value column rendered in `mono-md` (`#1E2229`).