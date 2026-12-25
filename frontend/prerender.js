import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer';
import express from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// The routes you want to pre-render for SEO
const routes = [
  '/',
  '/ecommerce-development',
  '/about',
  '/services',
  '/services/shopify-development',
  '/services/shopify-b2b-development',
  '/services/shopify-app-development',
  '/services/woocommerce-development',
  '/services/woocommerce-b2b-development',
  '/services/woocommerce-plugin-development',
  '/services/custom-development',
  '/services/seo',
  '/portfolio',
  '/portfolio/cadfour',
  '/case-studies',
  '/contact',
  '/blog',
  '/shopify-apps',
  '/shopify-apps/profit-saver',
  '/shopify-apps/page-booster',
  '/shopify-apps/marginmate',
  '/shopify-apps/variant-image',
  '/shopify-apps/section-kit'
];

const PORT = 5177;
const DIST_DIR = path.resolve(__dirname, 'dist');

async function prerender() {
  console.log('Starting prerender process...');
  
  // 1. Serve the built dist folder locally (always serve fresh dist/index.html for routes, never stale prerendered HTML)
  const app = express();
  app.use((req, res, next) => {
    if (!path.extname(req.path)) {
      return res.sendFile(path.resolve(DIST_DIR, 'index.html'));
    }
    next();
  });
  app.use(express.static(DIST_DIR, { index: false }));
  // Fallback to index.html for client-side routing
  app.use((req, res) => {
    res.sendFile(path.resolve(DIST_DIR, 'index.html'));
  });

  const server = app.listen(PORT, '127.0.0.1', () => {
    console.log(`Prerender server running on http://127.0.0.1:${PORT}`);
  });

  // 2. Launch Puppeteer
  let browser;
  try {
    browser = await puppeteer.launch({ 
      headless: true,
      pipe: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
    });
  } catch (launchErr) {
    console.warn('Could not launch puppeteer, skipping prerender:', launchErr.message);
    server.close();
    return;
  }
  const page = await browser.newPage();
  
  // 3. Visit each route and save HTML
  for (const route of routes) {
    console.log(`Prerendering ${route}...`);
    try {
      await page.goto(`http://127.0.0.1:${PORT}${route}`, { waitUntil: 'networkidle2', timeout: 30000 });
      
      // Wait an extra second to ensure any API calls (like fetching blogs) finish
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Extract the inner HTML of the HTML tag to avoid duplicating the <html> tag
      const html = await page.evaluate(() => document.documentElement.innerHTML);
      
      // Create the directory structure for the route
      const routeDir = path.join(DIST_DIR, route === '/' ? '' : route);
      if (!fs.existsSync(routeDir)) {
        fs.mkdirSync(routeDir, { recursive: true });
      }
      
      // Save the HTML file
      fs.writeFileSync(path.join(routeDir, 'index.html'), `<!DOCTYPE html>\n<html lang="en">\n${html}\n</html>`);
      console.log(`Saved ${routeDir}/index.html`);
    } catch (routeErr) {
      console.warn(`Failed to prerender ${route}:`, routeErr.message);
    }
  }

  // 4. Cleanup
  await browser.close();
  server.close();
  console.log('Prerendering complete!');
}

prerender().catch(err => {
  console.warn('Prerender failed gracefully:', err.message);
});
