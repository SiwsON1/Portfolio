// Zrzuty KAZDEJ zakladki kazdej koncepcji. node qa/streamerzy/wszystkie.cjs <url> <outDir> [1440,375]
const { chromium } = require("playwright");
const fs = require("fs");
const klik = async (l, p) => { await l.scrollIntoViewIfNeeded(); await p.waitForTimeout(900); await l.click(); };
const [url, out, w = "1440,375", only = "0123"] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
(async () => {
  const b = await chromium.launch();
  const errs = [];
  for (const width of w.split(",").map(Number)) {
    const p = await b.newPage({ viewport: { width, height: 1000 } });
    p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
    p.on("pageerror", (e) => errs.push(String(e)));
    await p.addInitScript(() => localStorage.setItem("cookie-consent", '{"level":"necessary","ts":1}'));
    await p.goto(url, { waitUntil: "domcontentloaded", timeout: 180000 }); await p.waitForTimeout(5000);
    await p.addStyleTag({ content: "header{visibility:hidden!important}" });
    const tabs = p.locator('[aria-label="Koncepcje stron dla różnych kanałów"] [role=tab]');
    for (let i = 0; i < 4; i++) {
      if (!only.includes(String(i))) continue;
      for (let t = 0; t < 4; t++) { await klik(tabs.nth(i), p); await p.waitForTimeout(2500); if ((await tabs.nth(i).getAttribute("aria-selected")) === "true") break; }
      if ((await tabs.nth(i).getAttribute("aria-selected")) !== "true") { console.log("NIE PRZELACZONO", width, "k" + i); continue; }
      const fig = p.locator("#podglad figure");
      const inner = fig.locator("[role=tablist] [role=tab]");
      const n = await inner.count();
      for (let j = 0; j < n; j++) {
        await klik(inner.nth(j), p); await p.waitForTimeout(1200);
        await fig.screenshot({ path: `${out}/k${i}-t${j}-${width}.png` });
        const sw = await p.evaluate(() => { const f = document.querySelector("#podglad figure"); const fr = f.getBoundingClientRect(); return [...f.querySelectorAll("*")].filter(e => { if (e.closest("[aria-hidden=true],.pointer-events-none,[inert],svg")) return false; const r = e.getBoundingClientRect(); return r.width && (r.right > fr.right + 1 || r.left < fr.left - 1); }).slice(0, 5).map(e => e.tagName + " " + (e.textContent || "").slice(0, 30)); });
        if (sw.length) console.log("WYSTAJE", width, "k" + i, "t" + j, sw);
      }
    }
    await p.close(); console.log("ok", width);
  }
  console.log("bledy konsoli:", errs.length ? errs : "brak");
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
