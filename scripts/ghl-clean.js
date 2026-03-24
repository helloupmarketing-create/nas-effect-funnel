
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distPath = path.resolve(__dirname, '../dist/index.html');
const outPath = path.resolve(__dirname, '../dist/ghl_embed.html');

try {
    let html = fs.readFileSync(distPath, 'utf-8');

    // Remove the wrapper tags but keep the content
    // We want to remove: <!doctype>, <html>, <head>, <body> and their closing tags
    // And also <meta>, <title>, <link rel="icon"> which aren't needed in GHL

    let content = html;

    // Remove DOCTYPE
    content = content.replace(/<!doctype html>/i, '');

    // Remove html tags (open and close)
    content = content.replace(/<html[^>]*>/i, '').replace(/<\/html>/i, '');

    // Remove head tags (open and close) - keep content
    content = content.replace(/<head[^>]*>/i, '').replace(/<\/head>/i, '');

    // Remove body tags (open and close) - keep content
    content = content.replace(/<body[^>]*>/i, '').replace(/<\/body>/i, '');

    // Remove specific metadata tags that might clutter or conflict
    content = content.replace(/<meta charset="UTF-8" \/>/i, '');
    content = content.replace(/<link rel="icon"[^>]*>/i, '');
    content = content.replace(/<meta name="viewport"[^>]*>/i, '');
    content = content.replace(/<title>.*?<\/title>/i, '');

    // Trim extra whitespace
    content = content.trim();

    fs.writeFileSync(outPath, content);
    console.log('✅ Generated clean GHL embed code at dist/ghl_embed.html');

} catch (e) {
    console.error('Error generating GHL embed:', e);
    process.exit(1);
}
