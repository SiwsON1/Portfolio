// Zrzuty 4 koncepcji (karty przelacznika) i sekcji diagnozy w podanych szerokosciach.
// node qa/streamerzy/koncepcje.cjs <url> <outDir> [1440,768,375]
const { chromium } = require("playwright");
const [url, out, w = "1440,768,375"] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch();
  for (const width of w.split(",").map(Number)) {
    const p = await b.newPage({ viewport: { width, height: 1000 } });
    await p.addInitScript(() => localStorage.setItem("cookie-consent", '{"level":"necessary","ts":1}'));
    await p.goto(url, { waitUntil: "networkidle", timeout: 180000 });
    await p.waitForTimeout(1500);
    const tabs = p.locator('[aria-label="Koncepcje stron dla różnych kanałów"] [role=tab]');
    for (let i = 0; i < 4; i++) {
      await tabs.nth(i).click();
      await p.waitForTimeout(2500);
      const fig = p.locator("#podglad figure");
      await fig.scrollIntoViewIfNeeded();
      await p.waitForTimeout(800);
      await fig.screenshot({ path: `${out}/k${i}-${width}.png` });
      // druga zakladka w koncepcji
      const inner = fig.locator("[role=tablist] [role=tab]");
      if (await inner.count()) {
        await inner.nth(1).click();
        await p.waitForTimeout(900);
        await fig.screenshot({ path: `${out}/k${i}-${width}-tab2.png` });
        await inner.nth(0).click();
      }
    }
    const pains = p.locator("section:has(h2) ol").filter({ hasText: "Teraz" }).first();
    await pains.scrollIntoViewIfNeeded();
    await p.waitForTimeout(600);
    await pains.screenshot({ path: `${out}/diagnoza-${width}.png` });
    await p.close();
    console.log("ok", width);
  }
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
