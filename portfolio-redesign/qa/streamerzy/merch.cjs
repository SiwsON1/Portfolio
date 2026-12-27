// Zrzuty bloku „Sklep z merchem”: node qa/streamerzy/merch.cjs <url> <outDir>
const { chromium } = require("playwright");
const fs = require("fs");
(async () => {
  const [url, out] = process.argv.slice(2);
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  for (const [w, h] of [[1440, 900], [768, 1024], [375, 812]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    const errs = []; p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
    await p.goto(url, { waitUntil: "load" });
    const c = p.getByRole("button", { name: /tylko niezb/i }); if (await c.count()) await c.first().click();
    await p.addStyleTag({ content: ".z-\\[100\\]{visibility:hidden}" });
    for (const id of ["sklep", "druk", "wsparcie", "wlasny", "zamowienie"]) {
      const t = p.locator(`#merch-tab-${id}`);
      await t.evaluate((el) => el.click()); await p.waitForTimeout(400);
      const anchor = w < 768 ? `#merch-panel-${id}` : "#merch-tab-sklep";
      await p.locator(anchor).evaluate((el, m) => window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - m, behavior: "instant" }), w < 768 ? 120 : 260);
      await p.waitForTimeout(900); await p.screenshot({ path: `${out}/merch-${w}-${id}.png` });
    }
    const ow = await p.evaluate(() => [...document.querySelectorAll("section *")].filter((e) => e.getBoundingClientRect().right > innerWidth + 1 && !e.closest("[aria-hidden=true],svg")).length);
    console.log(w, "wystaje:", ow, "bledy:", errs.length ? errs : "brak");
    await p.close();
  }
  await b.close();
})();
