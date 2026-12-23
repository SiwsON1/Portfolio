const { chromium } = require("playwright");
(async () => {
  const [url, out] = process.argv.slice(2);
  const b = await chromium.launch();
  for (const w of [1440, 1024, 768]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    await p.addInitScript(() => localStorage.setItem("cookie-consent", '{"level":"necessary","ts":1}'));
    await p.goto(url, { waitUntil: "domcontentloaded" }); await p.waitForTimeout(3500);
    await p.screenshot({ path: `${out}/hero-${w}.png` });
    if (w === 1440) {
      const a = p.locator('ul[aria-label="Cztery koncepcje stron dla streamerów"] a').nth(2);
      const b1 = await a.boundingBox(); await a.hover(); await p.waitForTimeout(700); const b2 = await a.boundingBox();
      console.log("hover dy", (b2.y - b1.y).toFixed(1));
      await a.click(); await p.waitForTimeout(3500);
      const sel = await p.locator('[aria-label="Koncepcje stron dla różnych kanałów"] [role=tab]').evaluateAll((e) => e.map((x) => x.getAttribute("aria-selected")).join(","));
      console.log("po kliku:", sel, "hash", await p.evaluate(() => location.hash));
      await p.screenshot({ path: `${out}/po-kliku-${w}.png` });
    }
    await p.close();
  }
  await b.close();
})();
