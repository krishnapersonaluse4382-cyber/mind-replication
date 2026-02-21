# VISUAL MATHEMATICS PROTOCOL (Proportionality & Shadow Physics)

## 1. THE NO-PIXEL LAW
- **Constraint**: NEVER use absolute units (px, pt, in) in prompts.
- **Rule**: Use **Relational Ratios** based on the Canvas Width (CW) and Canvas Height (CH).
- **Benefit**: Ensures the prompt works identically on Google Gemini, Grok, Midjourney, and local Stable Diffusion.

## 2. SHADOW PHYSICS (The "Realism" Invariant)
- **Ambient Occlusion (Contact Line)**: 
    - Color: #080808 (near black).
    - Scale: 0.2% of object width.
    - Behavior: Pin to the exact contact point between object and surface.
- **Atmospheric Bloom (The Falloff)**:
    - Color: Transparent Gray.
    - Scale: 10% of object width.
    - Decay: Apply an "Inverse-Square" falloff (blur doubling every 2% of distance).
- **Light Consistency**: 
    - All objects must derive shadows from a single Global Light Point (e.g., [x:0, y:0, z:100]).

## 3. TYPOGRAPHY HIERARCHY
- **Main Title**: Height = 1/6th of CH.
- **Metadata**: Height = 1/4th of Main Title height.
- **Alignment**: Use "Anchors" (e.g., "Pin '2026' to the 2-o'clock exterior curve of the 'O'").

## 5. Z-INDEX & LAYERING CONSTRAINTS
- **The Legibility Wall**: AI models prioritize "Text Visibility" over "Physics." 
- **Rule**: If a design requires text to be partially obscured by an object, standard prompts will fail 80% of the time. 
- **Solution**: Use "Physical Interaction" language (e.g., "The object is dropped onto the printed ink") rather than "software layer" language.
- **Protocol**: If the prompt fails 3 times, redirect to the **Node.js Hybrid Compiler** for 100% Z-index accuracy.
