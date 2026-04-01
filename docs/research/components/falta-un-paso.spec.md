# Falta Un Paso - Full Page Specification

## Overview
- **Target URL:** https://importaciones.imporfactory.com/falta-un-paso-ads-mar2026
- **Page type:** Simple landing page (single scroll, no complex interactions)
- **Interaction model:** Static with one CSS pulse animation on the CTA button
- **Platform:** GreatPages page builder

## Page Sections (top to bottom)

### 1. Top Banner
- Blue gradient background (left-to-right, light blue to bright blue)
- "IMPORTANTE" - white, bold, uppercase, ~20px
- Progress bar: dark track (#1a2332 approx) with white fill at 80%, rounded corners, "80%" text centered on bar

### 2. Main CTA Section
- Dark background (~#222222 to #2a2a2a) with warm brown/orange radial glow at edges
- "!FALTA SOLO 1 PASO MAS!" - blue (#2d8cf0), bold, italic, ~36px
- "Unete al grupo oficial de WhatsApp del evento" - white, bold, ~22px
- "Ahi recibiras el enlace de cada clase, materiales y sorteos especiales." - gray (rgba(255,255,255,0.7)), ~16px
- Green CTA button: gradient green bg, white bold text, rounded-full, uppercase
  - PULSE ANIMATION: scale(1) -> scale(1.12) -> scale(1), 1.2s infinite ease-in-out
  - Links to: https://taap.it/GRP-plan-tpir

### 3. Divider
- Thin horizontal line, rgba(255,255,255,0.15), ~60% width, centered

### 4. Support Section
- "Si no logras acceder al grupo, escribele a nuestro equipo de soporte..." - gray text
- "NECESITO AYUDA" - outlined button, blue border (#2d8cf0), blue text, rounded-full, uppercase
  - Links to: https://hi.switchy.io/soporte-plan-tpir

### 5. Footer
- "Copyright 2026 Daniel Bonilla | Todos los derechos reservados" - white, bold, ~14px
- Facebook disclaimer - gray, ~12px

## Behaviors
- Green CTA button has CSS pulse animation (scale 1 -> 1.12)
- No scroll-driven animations
- No hover state changes observed (page is simple)
- Responsive: already single-column, no layout changes needed

## Assets
- No images to download
- No external fonts detected beyond system defaults (appears to use Montserrat or similar geometric sans-serif)
