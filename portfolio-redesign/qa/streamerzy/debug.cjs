const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  p.on("console", (m) => m.type() === "error" && console.log("CONSOLE", m.text().slice(0, 200)));
  p.on("pageerror", (e) => console.log("PAGEERR", String(e).slice(0, 300)));
  p.on("requestfailed", (r) => console.log("FAIL", r.url().slice(-80)));
  await p.addInitScript(() => localStorage.setItem("cookie-consent", '{"level":"necessary","ts":1}'));
  await p.goto(process.argv[2], { waitUntil: "domcontentloaded" }); await p.waitForTimeout(4000);
  const tabs = p.locator('[aria-label="Koncepcje stron dla różnych kanałów"] [role=tab]');
  console.log("kart:", await tabs.count());
  await tabs.nth(1).click(); await p.waitForTimeout(6000);
  const fig = p.locator("#podglad figure");
  console.log("zakladek w figure:", await fig.locator("[role=tab]").count(), await fig.locator("[role=tab]").allInnerTexts());
  await fig.screenshot({ path: "plans/streamerzy-2026-12-23/it5/debug.png", timeout: 60000 }).catch((e) => console.log("shot", e.message.slice(0, 80)));
  await b.close();
})();
