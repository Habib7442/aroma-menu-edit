const fs = require('fs');
const { PDFParse } = require('pdf-parse');

const pdfPath = 'E:/Web Dev/aroma-menu-edit-webpage/public/Aroma-3.pdf';
const outputDir = 'E:/Web Dev/aroma-menu-edit-webpage/public/menu-pages/';

async function main() {
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }
    const parser = new PDFParse({ url: pdfPath });
    console.log("Loading PDF...");
    await parser.load();
    console.log("Generating screenshots...");
    const screenshots = await parser.getScreenshot({ imageBuffer: true });
    console.log(`Total pages rendered: ${screenshots.pages.length}`);
    for (const page of screenshots.pages) {
        const outPath = `${outputDir}page_${page.pageNumber}.png`;
        fs.writeFileSync(outPath, Buffer.from(page.data));
        console.log(`Saved page ${page.pageNumber} to ${outPath}`);
    }
    console.log("Successfully extracted PDF pages as PNGs!");
    parser.destroy();
}

main().catch(console.error);
