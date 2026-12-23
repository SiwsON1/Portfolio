const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  p.on("pageerror", (e) => console.log("PAGEERR", String(e).slice(0, 300)));
  await p.addInitScript(() => localStorage.setItem("cookie-consent", '{"level":"necessary","ts":1}'));
  await p.goto(process.argv[2], { waitUntil: "domcontentloaded" }); await p.waitForTimeout(4000);
  const tabs = p.locator('[aria-label="Koncepcje stron dla różnych kanałów"] [role=tab]');
  await tabs.nth(1).click();
  for (let i = 0; i < 4; i++) {
    await p.waitForTimeout(1500);
    console.log(i, await tabs.evaluateAll((els) => els.map((e) => e.getAttribute("aria-selected")).join(",")), await p.locator("#podglad figure [role=tab]").allInnerTexts(), await p.locator("#podglad figure .animate-pulse").count());
  }
  await b.close();
})();
