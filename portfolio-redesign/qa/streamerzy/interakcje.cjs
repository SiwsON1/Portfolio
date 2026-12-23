// Test klikniec w modulach koncepcji + bledy konsoli. node qa/streamerzy/interakcje.cjs <url> <outDir>
const { chromium } = require("playwright");
// Strona ma Lenis (plynne przewijanie): przed kliknieciem przewin i odczekaj, inaczej klik trafia obok.
const klik = async (l, p) => { await l.scrollIntoViewIfNeeded(); await p.waitForTimeout(900); await l.click(); };
const [url, out] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  const errs = [];
  p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  p.on("pageerror", (e) => errs.push(String(e)));
  await p.addInitScript(() => localStorage.setItem("cookie-consent", '{"level":"necessary","ts":1}'));
  await p.goto(url, { waitUntil: "domcontentloaded" }); await p.waitForTimeout(4000);
  const tabs = p.locator('[aria-label="Koncepcje stron dla różnych kanałów"] [role=tab]');
  const fig = p.locator("#podglad figure");
  // Igla: glos na ostatnia plyte
  await klik(tabs.nth(1), p); await p.waitForTimeout(1500);
  await klik(fig.getByRole("tab", { name: "Setlista" }), p); await p.waitForTimeout(400);
  await klik(fig.getByRole("button", { name: "Głosuj: Soul z drugiej strony" }), p); await p.waitForTimeout(900);
  await fig.screenshot({ path: `${out}/i-glos.png` });
  // Peron: Wieden
  await klik(tabs.nth(2), p); await p.waitForTimeout(1500);
  await klik(fig.getByRole("button", { name: "Wiedeń", exact: true }), p); await p.waitForTimeout(1400);
  await fig.screenshot({ path: `${out}/i-wieden.png` });
  // Gambit: mat
  await klik(tabs.nth(3), p); await p.waitForTimeout(1500);
  await klik(fig.getByRole("button", { name: "a1, biały wieża" }), p);
  await klik(fig.getByRole("button", { name: "a8", exact: true }), p); await p.waitForTimeout(400);
  await fig.screenshot({ path: `${out}/i-mat.png` });
  await klik(fig.getByRole("tab", { name: "Kursy" }), p);
  await klik(fig.getByRole("button", { name: "Dodaj" }).first(), p);
  await klik(fig.getByRole("button", { name: "Dodaj" }).first(), p); await p.waitForTimeout(300);
  await fig.screenshot({ path: `${out}/i-koszyk.png` });
  console.log("bledy konsoli:", errs.length ? errs.join("\n") : "brak");
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
