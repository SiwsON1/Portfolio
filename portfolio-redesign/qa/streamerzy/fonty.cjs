const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  p.on("requestfailed", (r) => console.log("FAILED", r.url(), r.failure()?.errorText));
  await p.addInitScript(() => localStorage.setItem("cookie-consent", '{"level":"necessary","ts":1}'));
  await p.goto(process.argv[2], { waitUntil: "load" });
  const tabs = p.locator('[aria-label="Koncepcje stron dla różnych kanałów"] [role=tab]');
  for (let i = 1; i < 4; i++) { await tabs.nth(i).click(); await p.waitForTimeout(2500); }
  const st = await p.evaluate(() => [document.fonts.status, ...[...document.fonts].filter(f => f.status !== "unloaded").map(f => `${f.family} ${f.weight} ${f.status}`)]);
  console.log(st.join("\n"));
  await b.close();
})();
