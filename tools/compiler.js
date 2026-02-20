const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

/**
 * MIND REPLICATION COMPILER (v2.0 - AKIM FIX)
 * 
 * IMPROVEMENTS:
 * 1. Normalization: Forces 1920x1080 to prevent overflow.
 * 2. Spatial Logic: Absolute pixel mapping.
 * 3. Optical Blur: Improved SVG Gradient Mask.
 * 4. Ambient Occlusion: Multi-stage shadow depth.
 */

async function compilePortfolioAesthetic() {
    const assetsDir = path.join(__dirname, 'Assets');
    const outputDir = path.join(__dirname, 'output');

    if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir);

    console.log('--- COMPILER ACTIVE (v2.0) ---');

    const background_path = path.join(assetsDir, 'Gemini_Generated_Image_a4d8xwa4d8xwa4d8.png');
    const polaroid_1_path = path.join(assetsDir, 'Gemini_Generated_Image_g33wnug33wnug33w.png');
    const polaroid_2_path = path.join(assetsDir, 'Gemini_Generated_Image_inj7a1inj7a1inj7.png');
    const polaroid_3_path = path.join(assetsDir, 'Gemini_Generated_Image_s256n3s256n3s256.png');

    try {
        // NORMALIZATION: Standard 1080p Canvas
        const W = 1920;
        const H = 1080;

        // 1. PRE-PROCESS ASSETS (Resize & Fix Scale)
        const bgBuffer = await sharp(background_path).resize(W, H, { fit: 'fill' }).toBuffer();

        // 2. SVG OVERLAY (Text, Stars, Metadata)
        // Note: Using Tighter Kerning and Gradient Mask
        const svgContent = `
        <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
            <defs>
                <filter id="opticalBlur" x="-10%" y="-10%" width="120%" height="120%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="0" result="base"/>
                    <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blurred"/>
                    <feImage xlink:href="data:image/svg+xml;base64,${Buffer.from(`
                        <svg width="${W}" height="${H}">
                            <defs>
                                <linearGradient id="mask" x1="0" y1="0" x2="1" y2="0">
                                    <stop offset="0" stop-color="white" stop-opacity="1"/>
                                    <stop offset="0.35" stop-color="white" stop-opacity="0"/>
                                    <stop offset="0.65" stop-color="white" stop-opacity="0"/>
                                    <stop offset="1" stop-color="white" stop-opacity="1"/>
                                </linearGradient>
                            </defs>
                            <rect width="100%" height="100%" fill="url(#mask)"/>
                        </svg>`).toString('base64')}" result="mask"/>
                    <feComposite in="blurred" in2="mask" operator="in" result="edges"/>
                    <feMerge><feMergeNode in="base"/><feMergeNode in="edges"/></feMerge>
                </filter>
            </defs>

            <!-- MAIN TITLE: Tight Kerning, Precise Blur -->
            <text x="50%" y="670" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-weight="900" font-size="280" fill="#5078B5" filter="url(#opticalBlur)" letter-spacing="-8">PORTFOLIO</text>
            
            <!-- 2026: Pinned to curve -->
            <text x="1560" y="585" font-family="Arial" font-weight="bold" font-size="45" fill="#333">2026</text>

            <!-- CORNER LABELS -->
            <text x="80" y="80" font-family="Arial" font-size="38" fill="#333" letter-spacing="4">VIDEOMAKER</text>
            <text x="1840" y="80" text-anchor="end" font-family="Arial" font-size="38" fill="#333" letter-spacing="4">AKIM ERROR</text>

            <!-- CONTACT BLOCK (Bottom Left) -->
            <g transform="translate(80, 880)">
                <text y="0" font-family="Arial" font-size="28" fill="#444">akim.error13@gmail.com</text>
                <text y="35" font-family="Arial" font-size="28" fill="#444">@akim.error</text>
                <text y="70" font-family="Arial" font-size="28" fill="#444">@akimerror</text>
            </g>

            <!-- STAR RATING (Bottom Right) -->
            <g transform="translate(1550, 930) scale(0.4)">
                ${[0, 100, 200, 300, 400].map(x => `<path d="M ${x} 0 L ${x + 20} 60 L ${x + 80} 60 L ${x + 30} 100 L ${x + 50} 160 L ${x} 120 L ${x - 50} 160 L ${x - 30} 100 L ${x - 80} 60 L ${x - 20} 60 Z" fill="#222" />`).join('')}
            </g>
        </svg>`;

        // 3. SHADOW PRIMITIVES (Ambient Occlusion style)
        const frameShadow = (x, y, r) => ({
            input: Buffer.from(`<svg width="${W}" height="${H}"><rect x="${x}%" y="${y}%" width="22%" height="32%" fill="black" opacity="0.12" filter="blur(20px)" transform="rotate(${r}, ${W * (x / 100 + 0.11)}, ${H * (y / 100 + 0.16)})" /></svg>`),
            top: 0, left: 0
        });

        // 4. COMPOSITE FINAL STACK
        await sharp(bgBuffer)
            .composite([
                // Shadow Layer
                frameShadow(16, 23, -13),
                frameShadow(40, 15, 0),
                frameShadow(64, 23, 10),

                // Asset Layer (Scaled correctly for 1080p)
                { input: await sharp(polaroid_1_path).resize(520).rotate(-13, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer(), top: 220, left: 280 },
                { input: await sharp(polaroid_3_path).resize(520).toBuffer(), top: 130, left: 700 }, // Center image in the back? No, let's follow the cluster.
                { input: await sharp(polaroid_2_path).resize(520).rotate(10, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer(), top: 230, left: 1120 },

                // Graphics Layer
                { input: Buffer.from(svgContent), top: 0, left: 0 }
            ])
            .toFile(path.join(outputDir, 'v2_portfolio_master.png'));

        console.log('SUCCESS: v2 Master Compiled. Location: /tools/output/v2_portfolio_master.png');

    } catch (error) {
        console.error('Compiler Error:', error);
    }
}

compilePortfolioAesthetic();
