// Zrzuty widoku po kolei przy przewijaniu (content-visibility:auto psuje pelny zrzut).
// node qa/streamerzy/przewin.cjs <url> <outDir> [szer=1440] [wys=900]
const { chromium } = require("playwright");
const fs = require("fs");
(async () => {
  const [url, out, w = "1440", h = "900"] = process.argv.slice(2);
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +w, height: +h } });
  await p.goto(url, { waitUntil: "networkidle" });
  const btn = p.getByRole("button", { name: /tylko niezb/i });
  if (await btn.count()) await btn.first().click();
  await p.addStyleTag({ content: ".z-\\[100\\]{visibility:hidden}" });
  const total = await p.evaluate(() => document.documentElement.scrollHeight);
  let i = 0;
  for (let y = 0; y < total; y += +h - 60) {
    await p.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), y);
    await p.waitForTimeout(900);
    const f = `${out}/v${String(++i).padStart(2, "0")}-${w}.png`;
    await p.screenshot({ path: f });
    console.log(f);
  }
  await b.close();
})();
