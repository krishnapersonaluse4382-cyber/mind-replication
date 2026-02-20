# COMPILER PREVENTION RULES (Visual DNA Invariants)

These rules are hard-coded into the Mind Replication system to prevent generic AI "collage" errors and maintain 99%+ accuracy.

## 1. GEOMETRY & SPACE (The Normalization Pillar)
- **Constraint**: All background textures MUST be normalized to a standard `1920x1080` (or `3840x2160`) canvas before compositing.
- **Rule**: Never use relative percentages for critical metadata. Use absolute pixel offsets calculated from the center of the focal assets.
- **Error Source**: Aspect ratio mismatch causing overflow.

## 2. SHADOW PHYSICS (The Depth Pillar)
- **Constraint**: No simple "Drop Shadow" filters allowed.
- **Rule**: Use "Dynamic Multi-Layer Shadows." 
    - Layer A: 1px offset, 0.4 opacity (Contact Line).
    - Layer B: 20px offset, 0.1 opacity (Ambient Bloom).
- **Error Source**: Floating "sticker" effect.

## 3. TYPOGRAPHY (The Authority Pillar)
- **Constraint**: "PORTFOLIO" title must use **Optical Gradient Blurring**.
- **Rule**: The transition from Blur to Sharp must be 40% of the letter's total width. 
- **Rule**: Negative tracking (Letter-spacing: -2% to -5%) is mandatory for high-energy editorial looks.
- **Error Source**: Generic digital blur or "hallucinated" font faces.

## 4. ASSET CLEANING (The Purity Pillar)
- **Constraint**: Detect and remove "AI Checkerboards."
- **Rule**: If an asset has a repeating checkered pattern in the alpha channel, the script MUST throw a warning or execute a color-keyed background removal.
- **Error Source**: "Faked" transparency from AI generators.

## 5. RECOVERY & SYNC
- **Location**: This logic is stored in `tools/compiler.js` and described here in `invariants/`.
- **GitHub Strategy**: Push these rules every session to the repository to ensure the "Mind" is identical on both PC and Laptop.
