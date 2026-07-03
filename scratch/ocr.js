const fs = require('fs');
const path = require('path');
const { createWorker } = require('tesseract.js');

const pagesDir = 'E:/Web Dev/aroma-menu-edit-webpage/public/menu-pages/';
const outputPath = 'C:/Users/Hbib/.gemini/antigravity-ide/brain/34dae66a-aa69-4e1b-b98e-2b8b4490021d/scratch/ocr_results.txt';

async function main() {
    console.log("Initializing Tesseract worker...");
    const worker = await createWorker('eng');
    
    let allText = [];
    
    for (let i = 1; i <= 8; i++) {
        const imagePath = path.join(pagesDir, `page_${i}.png`);
        console.log(`Performing OCR on ${imagePath}...`);
        try {
            const { data: { text } } = await worker.recognize(imagePath);
            allText.push(`=== PAGE ${i} ===`);
            allText.push(text);
            allText.push("\n\n");
            console.log(`Page ${i} completed!`);
        } catch (err) {
            console.error(`Error on page ${i}:`, err);
        }
    }
    
    await worker.terminate();
    
    fs.writeFileSync(outputPath, allText.join("\n"));
    console.log(`OCR complete! Saved results to ${outputPath}`);
}

main().catch(console.error);
