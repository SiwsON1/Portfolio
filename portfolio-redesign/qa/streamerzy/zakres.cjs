// Zrzuty sekcji zakresu: node qa/streamerzy/zakres.cjs <url> <outDir>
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
    const sec = p.locator("#zakres-0").locator("xpath=ancestor::section");
    await sec.scrollIntoViewIfNeeded(); await sec.evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + 40, behavior: "instant" }));
    await p.waitForTimeout(800); await p.screenshot({ path: `${out}/zakres-${w}-a.png` });
    await p.locator("#zakres-3").evaluate((el) => el.click()); await p.waitForTimeout(500);
    await p.locator("#zakres-3").evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - (innerWidth < 768 ? 420 : 300), behavior: "instant" }));
    await p.waitForTimeout(500); await p.screenshot({ path: `${out}/zakres-${w}-b.png` });
    const ow = await p.evaluate(() => [...document.querySelectorAll("section *")].filter((e) => e.getBoundingClientRect().right > innerWidth + 1 && !e.closest("[aria-hidden=true],svg")).length);
    console.log(w, "wystaje:", ow, "bledy:", errs.length ? errs : "brak");
    await p.close();
  }
  await b.close();
})();
