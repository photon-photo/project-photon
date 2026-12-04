# Product Requirements Document (PRD): Photon Web Gallery & Studio Engine

**Document Version:** 1.0.0  
**Status:** Approved for Implementation  
**Product Lead:** Design Systems & Optical Engineering  
**Target Platform:** Desktop Web (Chromium / WebKit / Gecko — Pro Displays & Color-Calibrated Reference Monitors)

---

## 1. Executive Summary & Vision

**Photon** is an instrument-grade computational photography gallery and raw asset inspection platform built for professional photographers, colorists, retouchers, and visual archivists.

Unlike conventional social photography networks that heavily compress imagery and strip optical metadata, Photon treats every photograph as an uncompressed, scientific capture. The platform blends an aesthetic community curation gallery with professional digital darkroom telemetry: calibrated color-space rendering (sRGB D65, Display P3, ACEScc), 1:1 / 200% pixel-level inspection loupe, RGB parade waveforms, and hardware sensor telemetry.

---

## 2. Problem Statement & User Personas

### 2.1 The Problem
- **Loss of Raw Radiometric Fidelity:** Existing web galleries compress RAW files into heavily quantised JPEGs/WebPs, discarding dynamic range and clipping highlights/shadows.
- **Stripped Metadata:** Retouchers and optical enthusiasts cannot audit true sensor exposure parameters (exact EV stops, sensor readout pitch, shutter mechanics, color science profiles).
- **Environment Inconsistency:** Daylight web interfaces cause pupil dilation shifts and chromatic glare, rendering them unsuitable for low-ambient color grading suites or darkroom editing setups.

### 2.2 Core Personas
1. **The Technical Photographer / Camera Enthusiast (e.g., Leica / Phase One / Hasselblad shooter):** Demands exact exposure inspection, lens serial profiling, sensor architecture specs, and uncompressed DNG downloads.
2. **The Colorist / Retoucher:** Needs studio dark mode with 18% neutral grey reference patches, RGB parade histogram, false-color exposure zebras, and ACEScc wide-gamut workflows.
3. **The Visual Curator / Art Director:** Needs clean, editorial 6-column masonry browsing with fast keyboard shortcuts, dense grid toggles, and multi-sensor filtering.

---

## 3. Product Principles

1. **Zero-Loss Visual Fidelity:** All renders must respect native bit depth, color space tags, and uncompressed sensor profiles without perceptual clipping.
2. **Instrument-Grade Telemetry:** Every asset must expose its complete optical provenance—from lens elements and shutter actuation down to geotag coordinates and pixel values.
3. **Ergonomic Studio Workflows:** Seamless toggle between daylight curation mode (Slate) and low-light grading mode (Obsidian Photon with 18% grey reference).
4. **Keyboard-First Precision:** High-frequency actions (`⌘K` search, `SPACE` pagination, `ESC` modal dismiss, loupe zoom toggles) must operate without latency.

---

## 4. Feature Specifications & Core Modules

### 4.1 Global Navigation & Platform Chrome
- **Header Topnav:**
  - Brand Mark: Minimalist technical wordmark (`Photon`).
  - Route Tabs: `Explore` (Active), `Community`, `RAW`, `Grading Suites`, `Pricing`.
  - Global Command Search: Integrated omnibar (`⌘K`) indexing >50,000 uncompressed captures, tags, camera bodies, and focal lengths.
  - Telemetry Bar: Live stream indicators showing indexed uncompressed asset count, active color calibration pipeline (`sRGB D65 // ACEScc Wide-Gamut`), throughput bandwidth (`1.42 GB/s`), and synchronized bench clock (UTC).
  - Quick Calibration Indicator: Embedded D65 18% Neutral Grey reference pill for visual white-point calibration.
  - User Actions: "Sign In" and primary high-accent "Upload RAW" CTA button.

### 4.2 Explore Gallery Engine (Masonry Grid)
- **6-Column Masonry Matrix:**
  - Dynamic fluid columns adapting to vertical aspect ratios (3:4, 2:3), panoramic compositions (16:9, 21:9), and square medium-format frames (1:1).
  - Dense grid mode toggle (`Standard` vs `Dense 6-Col`) for varying monitor resolutions.
- **Filter Ribbon & Curation Categories:**
  - Fast-filtering chips: `Trending`, `Editorial Picks`, `Monochrome High-EV`, `Street & Nocturne`, `Brutalists`, `Portraits (Unretouched)`, `Alpine & Terrestrial`, `Analog & 35mm Emulsion`.
  - Sensor filter dropdown: Full-frame 35mm, Medium Format (44×33 / 54×40), APS-C, Monochrome CMOS, BSI Stacked Sensors.
- **Card Metadata Layer:**
  - Photographer avatar, handle, and like counter.
  - Hover triggers for immediate optical summary.
  - Infinite stream with manual trigger: "Load More Captures" button with keyboard hotkey (`SPACE`) and real-time server latency telemetry (`22ms`).

### 4.3 Studio Dark Mode (`Obsidian Photon`)
- **Darkroom-Calibrated Palette:**
  - Background surface luminance kept strictly under 15 nits (`#0a0e17` to `#0f131c`) to avoid desensitizing rod and cone photoreceptors in darkened suites.
  - High-legibility mono numerals (JetBrains Mono) and subtle hairline dividers (`#222938`) eliminating harsh boundary contrast.

### 4.4 EXIF Inspector & Optical Diagnostic Modal
Triggered upon selecting any capture within the Studio Dark Mode stream:
- **Header & File Identity:**
  - Asset filename (e.g. `RAW_9824_ACEScc_D65.DNG`), calibration verification badge, raw bit-depth (`14-BIT UNCOMPRESSED`), color gamut tag, and pixel resolution (`9504 × 6336 · 60.2 MP`).
  - Action Suite: `Copy JSON` (standardized EXIF 2.32 schema), `Grading Suite` export, and `Download DNG`.
- **Diagnostic Canvas & Loupe:**
  - Interactive stage with zoom scales: `FIT`, `100% (1:1)`, and `200% LOUPE`.
  - Real-time Loupe Reticle: Follows cursor displaying exact 8-bit / 10-bit integer RGB code values (e.g. `RGB: 42, 188, 214`).
  - Diagnostic Overlays: Zebra stripes for highlight blowout warnings, false-color exposure gradient, and focus distance telemetry.
  - RGB Parade & Histogram: Live waveform showing EV latitude spread (14.8+ stops) and shadow/highlight clip percentages.
- **Telemetry Inspector Panel (Tabulated Spec):**
  1. *Optical Exposure:* Shutter speed, f-number, base ISO, EV compensation, lens focal length, 35mm equivalent, metering profile.
  2. *Sensor & Hardware Spec:* Camera body system, lens assembly nomenclature, sensor architecture (e.g., BSI CMOS Dual-Gain), pixel pitch / size, shutter mechanism type.
  3. *Color Science & Radiometry:* Color space profile IDT, correlated color temperature / white balance tint, captured dynamic range latitude (EV stops), noise floor SNR at base ISO.
  4. *Spatial Geotag & Timecode:* High-precision decimal coordinates, geographic sub-district, altitude, and UTC capture timecode.

---

## 5. Design Systems & Tokens

| Token Category | Slate (Light Mode) | Obsidian Photon (Dark Mode) |
| :--- | :--- | :--- |
| **Page Surface** | `#FAFBFD` | `#0a0e17` |
| **Container Surface** | `#FFFFFF` | `#0f131c` |
| **Elevated Panel** | `#F4F5F8` | `#181c25` |
| **Border / Hairline** | `#DEE1E6` | `#222938` / `#353943` |
| **Primary Accent** | `#4F73A6` (Slate Blue) | `#6088C6` (Electric Slate) |
| **Positive / Calibrated** | `#217B44` | `#34D399` |
| **Warning / Clip** | `#AB6C00` | `#FBBF24` |
| **Danger / High Clip** | `#BE423F` | `#F87171` |
| **Typography** | `Inter` (UI), `JetBrains Mono` (Telemetry) | `Inter` (UI), `JetBrains Mono` (Telemetry) |

---

## 6. Technical Architecture & Non-Functional Requirements

- **Color Management Pipeline:** Native browser color space management enforcing `color-profile: display-p3` and WebGL-accelerated ACEScc tone mapping.
- **Performance Benchmarks:**
  - First Contentful Paint (FCP) < 0.8s on fiber connection.
  - Loupe magnification latency < 16ms (60 FPS fluid pan/zoom).
  - Max image grid DOM footprint: Virtualized rendering with recycled image nodes beyond 48 active elements.
- **Accessibility:** Full WCAG AAA contrast compliance across all mono telemetry figures and badge indicators in both dark and light modes. Keyboard navigation for all modal actions.

---

## 7. Release Roadmap

- **Phase 1 (Delivered):**
  - High-Fidelity Light Mode Explore Gallery with 6-column masonry grid.
  - Studio Dark Mode with darkroom-grade contrast and 18% neutral grey calibration targets.
  - Optical EXIF Inspector Modal featuring 100% loupe spot readout, RGB parade waveform, and hardware telemetry panel.
- **Phase 2 (Next Milestone):**
  - RAW file drag-and-drop batch upload processing with instant client-side EXIF parsing.
  - Split-screen comparison view (A/B exposure bracket comparison).
  - WebGL-powered 3D Color Gamut Volume Visualizer (CIE 1931 xy / ACES AP0/AP1).
- **Phase 3 (Future):**
  - Direct DaVinci Resolve & Lightroom Classic cloud catalog integration via JSON / DNG sync.
