// Renderuje hero wpisu do public/images/blog/ (WebP).
// Uzycie: node assets/blog/ile-kosztuje-wdrozenie-ai/render.mjs
import puppeteer from 'puppeteer';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const target = path.resolve(here, '../../../public/images/blog/ile-kosztuje-wdrozenie-ai-w-firmie.webp');

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1 });
await page.goto(`file://${path.join(here, 'hero.html')}`, { waitUntil: 'networkidle0' });
await page.evaluate(() => document.fonts.ready);
await (await page.$('.frame')).screenshot({ path: target, type: 'webp', quality: 90 });
await browser.close();
console.log('ok', target);
