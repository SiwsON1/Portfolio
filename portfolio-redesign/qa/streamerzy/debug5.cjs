const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  await p.addInitScript(() => localStorage.setItem("cookie-consent", '{"level":"necessary","ts":1}'));
  await p.goto(process.argv[2], { waitUntil: "domcontentloaded" }); await p.waitForTimeout(4000);
  const tabs = p.locator('[aria-label="Koncepcje stron dla różnych kanałów"] [role=tab]');
  const sel = () => tabs.evaluateAll((els) => els.map((e) => e.getAttribute("aria-selected")).join(","));
  const t = tabs.nth(1);
  await t.scrollIntoViewIfNeeded(); await p.waitForTimeout(900);
  console.log("box przed", JSON.stringify(await t.boundingBox()));
  await p.waitForTimeout(1500);
  console.log("box po 1.5s", JSON.stringify(await t.boundingBox()), "scrollY", await p.evaluate(() => scrollY));
  await t.click(); await p.waitForTimeout(1200);
  console.log("po click:", await sel());
  await t.click({ force: true }); await p.waitForTimeout(1200);
  console.log("po force click:", await sel());
  await b.close();
})();
