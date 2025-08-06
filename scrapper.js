const axios = require('axios');
const puppeteer = require('puppeteer');
const { variables } = require('./environ');
const sysLog = require('./sysLog').log;
variables('./.env');



const GOOGLE_CSE_API_KEY = process.env.GOOGLE_PSE_KEY;
const GOOGLE_CSE_ID = process.env.GOOGLE_PSE_CODE;

// Step 1: Get product links from Google CSE
async function googleSearch(query, num = 5) {
  const url = `https://www.googleapis.com/customsearch/v1?key=${GOOGLE_CSE_API_KEY}&cx=${GOOGLE_CSE_ID}&q=${encodeURIComponent(query)}&num=${num}`;
  const res = await axios.get(url);
  return res.data.items?.map(i => i.link) || [];
}

// Step 2: Scrape each product page
async function scrapeProduct(url) {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();

  try {
    await page.goto(url, { timeout: 30000, waitUntil: 'domcontentloaded' });

    // Handle cookie popup if present
    try {
      const cookieBtnSelector = 'button#accept-cookies, button[data-qa="accept-cta"], button[class*="cookie"], button[class*="Accept"]';
      await page.waitForSelector(cookieBtnSelector, { timeout: 5000 });
      await page.click(cookieBtnSelector);
      await page.waitForSelector(cookieBtnSelector, { hidden: true, timeout: 2000 });
    } catch (_) {
      // Cookie popup not found
    }

    const data = await page.evaluate(() => {
      const getText = (selector) =>
        document.querySelector(selector)?.innerText?.trim() || null;

      const getAttr = (selector, attr) =>
        document.querySelector(selector)?.getAttribute(attr) || null;

      const getBestImageUrl = () => {
        const imgTags = Array.from(document.querySelectorAll('img'));
        const candidates = imgTags
          .map(img => img.getAttribute('src') || img.getAttribute('data-src') || img.getAttribute('data-original'))
          .filter(src =>
            src &&
            /\.(jpg|jpeg|png|webp)/i.test(src) &&
            !src.includes('logo') &&
            !src.includes('sprite') &&
            !src.includes('icon') &&
            !src.includes('placeholder') &&
            !src.includes('favicon') &&
            !src.includes('blank')
          )
          .map(src => src.startsWith('https') ? src : `https:${src}`)
          .sort((a, b) => b.length - a.length);
        return candidates[0] || null;
      };

      const getContent = () => {
        const ps = Array.from(document.querySelectorAll('p'))
          .map(p => p.innerText?.trim())
          .filter(p => p && !p.toLowerCase().includes('cookies')) // <== skip cookie notices
        return ps.sort((a, b) => b.length - a.length)[0] || '';
      };
      

      return {
        title: document.title || null,
        content:getContent()?.trim().replace(/\s+/g, ' ').slice(0, 3000) || '',
        price:
        getText('[class*="price"]') ||
        getText('[data-testid*="price"]') ||
        getText('.-b') || // common Jumia price class
        getText('.price-box') ||
        'N/A',
        image: getBestImageUrl(),
        email: document.body.innerText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/)?.[0] || null,
        phone: document.body.innerText.match(/(\+234|0)[789][01]\d{8}/)?.[0] || null,
        location:
        getText('[itemprop=address]') ||
        getText('[class*=store]') ||
        getText('[class*=seller]') ||
        getText('footer')?.match(/(Lagos|Abuja|Kano|Port Harcourt|Ibadan)/i)?.[0] || null,
        url: window.location.href,
        platform: window.location.hostname.includes('jumia') ? 'Jumia'
                : window.location.hostname.includes('konga') ? 'Konga'
                : window.location.hostname.includes('jiji') ? 'Jiji'
                : 'Unknown',
      };
    });

    return { status: 'ok', ...data };
  } catch (err) {
    sysLog('[scrapper error]', err.message);
    return { status: 'error', url, error: err.message };
  } finally {
    await browser.close();
  }
}

// Step 3: Runner function 'site:jumia.com.ng iphone 13'
exports.start = async function(query) {
  sysLog(` Searching: ${"site:jumia.com.ng "+query}`);
  const productUrls = await googleSearch(query, 5);

  const results = [];
  for (const url of productUrls) {
    sysLog('Scraping:', url);
    const scraped = await scrapeProduct(url);
    results.push(scraped);
  }

  sysLog('\n Scraping Complete:\n');
  return JSON.stringify(results, null, 2);
}





