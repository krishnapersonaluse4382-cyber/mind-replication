const axios = require('axios');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const API_KEY = process.env.GEMINI_API_KEY;
const OUTPUT_DIR = path.join(__dirname, '..', 'output');

if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR);

/**
 * MIND REPLICATION: ZERO-WORK IMAGE ENGINE (v1.0)
 * This script sends the DNA Master Prompt directly to the API and saves the result.
 */
async function generateAkimStyle(customPrompt) {
    console.log('--- TRIGGERING ONE-SHOT GENERATION ---');

    // THE MASTER DNA PROMPT (Hardcoded for Step 1 verification)
    const masterPrompt = customPrompt || `A high-fidelity minimalist editorial flat-lay. Background: Heavy cold-pressed watercolor paper, visible organic fibers, off-white #F2F2F2. CENTER: Three vintage 1970s white-border Polaroids scattered in a tight cluster. Inside Polaroids: Cinematic BTS film set shots. TEXT: 'PORTFOLIO' in bold storm-blue sans-serif below the cluster. CRITICAL: Apply a horizontal linear gradient blur to the text where 'POR' and 'LIO' are out of focus (15px gaussian) and 'TF' is razor-sharp. METADATA: Small '2026' text touching the top-right curve of the 'O'. CORNERS: Minimalist wide-tracked text 'VIDEOMAKER' and 'AKIM ERROR'. BOTTOM: Standard 5-star matte black rating icon and contact email. SHADOWS: High-density, zero-offset contact shadows only. LIGHTING: Flat neutral studio lighting, no digital glow, no specular highlights, 8k raw photo scan aesthetic.`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-001:predict?key=${API_KEY}`;

    const data = {
        instances: [
            { prompt: masterPrompt }
        ],
        parameters: {
            sampleCount: 1,
            aspectRatio: "16:9",
            outputMimeType: "image/png"
        }
    };

    try {
        console.log('Sending request to Gemini Imagen Engine...');
        const response = await axios.post(url, data);

        if (response.data && response.data.predictions && response.data.predictions[0]) {
            const base64Image = response.data.predictions[0].bytesBase64Encoded;
            const timestamp = Date.now();
            const fileName = `akim_oneshot_${timestamp}.png`;
            const filePath = path.join(OUTPUT_DIR, fileName);

            fs.writeFileSync(filePath, Buffer.from(base64Image, 'base64'));
            console.log(`SUCCESS: Masterpiece generated and saved at: ${filePath}`);
            return filePath;
        } else {
            console.error('API Error: No predictions returned. Check if Imagen 3 is enabled for this API Key.');
            console.log('Response Data:', JSON.stringify(response.data, null, 2));
        }
    } catch (error) {
        console.error('Connection Error:', error.response ? error.response.data : error.message);
        console.log('\nPRO-TIP: If Gemini returns 404, it means the Imagen 3 endpoint is not yet enabled for your specific API key region. We can fallback to the "Logic Compiler" if this happens.');
    }
}

// EXECUTE
const userInstruction = process.argv[2];
generateAkimStyle(userInstruction);
