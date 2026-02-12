import asyncio
from playwright.async_api import async_playwright
import os

async def take_screenshot():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={"width": 1024, "height": 600})
        
        # Get the absolute path to the HTML file
        html_path = os.path.join(os.path.dirname(__file__), 'index.html')
        file_url = 'file:///' + html_path.replace('\\', '/')
        
        await page.goto(file_url, wait_until='networkidle')
        
        # Take screenshot with high quality
        output_path = os.path.join(os.path.dirname(__file__), 'SECURE_Home_Security_UI.png')
        await page.screenshot(path=output_path, scale='css')
        
        print(f"Screenshot saved to: {output_path}")
        
        await browser.close()

# Run the async function
asyncio.run(take_screenshot())
