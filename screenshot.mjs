import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setViewportSize({ width: 1440, height: 900 });
await page.goto('http://localhost:8080');
await page.waitForTimeout(1500);

// Full page screenshot
await page.screenshot({ path: 'screenshot_full.png', fullPage: true });
console.log('Full page screenshot saved.');

// Top section
await page.screenshot({ path: 'screenshot_top.png', clip: { x: 0, y: 0, width: 1440, height: 900 } });

await browser.close();
