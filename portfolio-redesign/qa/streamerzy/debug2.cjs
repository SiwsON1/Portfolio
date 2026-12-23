const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  p.on("pageerror", (e) => console.log("PAGEERR", String(e).slice(0, 300)));
  p.on("console", (m) => console.log("CON", m.type(), m.text().slice(0, 150)));
  await p.addInitScript(() => localStorage.setItem("cookie-consent", '{"level":"necessary","ts":1}'));
  await p.goto(process.argv[2], { waitUntil: "domcontentloaded" });
  for (const t of [2000, 6000, 12000]) {
    await p.waitForTimeout(t === 2000 ? 2000 : 4000);
    const st = await p.evaluate(() => {
      const card = document.querySelector('[aria-label="Koncepcje stron dla różnych kanałów"] [role=tab]');
      const keys = card ? Object.keys(card).filter((k) => k.startsWith("__react")) : [];
      const next = document.querySelector("#nk-tab-start, [id$='-tab-start']");
      return { hydrated: keys.length > 0, nowNext: document.querySelector('[aria-live]')?.textContent?.slice(0, 40), najblizszy: [...document.querySelectorAll("p")].find(x => x.textContent.startsWith("Najbliższy"))?.nextElementSibling?.textContent };
    });
    console.log(t, JSON.stringify(st));
  }
  await b.close();
})();
