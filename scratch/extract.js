const fs = require('fs');
const { PDFParse } = require('pdf-parse');

const pdfPath = 'E:/Web Dev/aroma-menu-edit-webpage/public/Aroma-3.pdf';
const outputPath = 'C:/Users/Hbib/.gemini/antigravity-ide/brain/34dae66a-aa69-4e1b-b98e-2b8b4490021d/scratch/menu_text.txt';

async function main() {
    const parser = new PDFParse({ url: pdfPath });
    console.log("Loading PDF...");
    await parser.load();
    console.log("Getting text...");
    const result = await parser.getText();
    fs.writeFileSync(outputPath, result.text);
    console.log("PDF parsed successfully!");
    console.log("Saved text to:", outputPath);
    console.log("Length of text:", result.text.length);
    parser.destroy();
}

main().catch(console.error);
