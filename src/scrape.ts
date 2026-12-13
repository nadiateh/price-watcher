import { chromium } from "@playwright/test";
import { parsePrice } from "./parse";

export async function fetchProduct(url: string): Promise<{ title: string; price: number }> {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(url, { timeout: 30_000 });

    // The page title looks like "A Light in the Attic | Books to Scrape - Sandbox".
    const title = (await page.title()).split(" | ")[0].trim();

    // The first element whose whole text is a price is the product's main price.
    const priceText = await page.getByText(/^£\d+(\.\d{2})?$/).first().innerText();

    return { title, price: parsePrice(priceText) };
  } finally {
    await browser.close();
  }
}