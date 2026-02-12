const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new'
  });
  const page = await browser.newPage();
  
  // Set viewport to exact screen size
  await page.setViewport({
    width: 1024,
    height: 600,
    deviceScaleFactor: 2 // High quality
  });

  // Load local HTML file
  const htmlPath = path.join(__dirname, 'index.html');
  const fileUrl = 'file://' + htmlPath.replace(/\\/g, '/');
  
  await page.goto(fileUrl, { waitUntil: 'networkidle2' });

  // Take screenshot
  const outputPath = path.join(__dirname, 'SECURE_Home_Security_UI.png');
  await page.screenshot({
    path: outputPath,
    type: 'png',
    quality: 100
  });

  console.log(`Screenshot saved to: ${outputPath}`);
  
  await browser.close();
})();
