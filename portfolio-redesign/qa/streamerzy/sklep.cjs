const { chromium } = require("playwright");
const klik = async (l, p) => { await l.scrollIntoViewIfNeeded(); await p.waitForTimeout(900); await l.click(); };
(async () => {
  const [url, out] = process.argv.slice(2);
  const b = await chromium.launch();
  const errs = [];
  for (const w of [1440, 768, 375]) {
    const p = await b.newPage({ viewport: { width: w, height: 1000 } });
    p.on("pageerror", (e) => errs.push(String(e)));
    await p.addInitScript(() => localStorage.setItem("cookie-consent", '{"level":"necessary","ts":1}'));
    await p.goto(url, { waitUntil: "domcontentloaded" }); await p.waitForTimeout(3500);
    if (w !== 375) await p.screenshot({ path: `${out}/hero-${w}.png` });
    const fig = p.locator("#podglad figure");
    await klik(fig.getByRole("tab", { name: "Sklep" }), p);
    await p.waitForTimeout(600);
    await klik(fig.getByRole("button", { name: "L", exact: true }).first(), p);
    await klik(fig.getByRole("button", { name: /^Do koszyka/ }).first(), p);
    await klik(fig.getByRole("button", { name: /^Do koszyka/ }).nth(2), p);
    await klik(fig.getByRole("button", { name: "Zamawiam" }), p);
    await p.waitForTimeout(500);
    await fig.screenshot({ path: `${out}/sklep-${w}.png` });
    await p.close();
  }
  console.log("bledy:", errs.length ? errs : "brak");
  await b.close();
})();
