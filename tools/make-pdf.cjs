// Render the portfolio to an A4 PDF using the site's print layout (styles.css → @media print).
//
// Usage:  python3 -m http.server 5173 &                       (serve the site)
//         node tools/make-pdf.cjs [url] [out.pdf]
// Needs playwright-core; set PLAYWRIGHT_CORE to its path if it isn't resolvable, e.g.
//   PLAYWRIGHT_CORE=~/.local/lib/node_modules/dembrandt/node_modules/playwright-core node tools/make-pdf.cjs
const { chromium } = require(process.env.PLAYWRIGHT_CORE || "playwright-core");

const url = process.argv[2] || "http://localhost:5173/";
const out = process.argv[3] || "Vankaa-Portfolio.pdf";

(async () => {
  const browser = await chromium.launch();
  // A4 at 96 dpi = 794 × 1123 CSS px, so the hero's fit-to-width text is measured at page width
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  await page.addInitScript(() => {
    try { sessionStorage.setItem("handsLoader:seen", "1"); } catch {} // skip the intro animation
  });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(async () => {
    await document.fonts.ready;
    window.dispatchEvent(new Event("beforeprint")); // opens accordions, reveals sections
    await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => (i.onload = i.onerror = r)))));
  });
  await page.waitForTimeout(600); // let the loader fade finish
  await page.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true });
  await browser.close();
  console.log(`saved ${out}`);
})();
