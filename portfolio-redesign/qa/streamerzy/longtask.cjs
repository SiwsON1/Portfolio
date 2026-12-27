// Suma dlugich zadan (TBT-like) przy 4x CPU, warianty CSS wstrzykniete przed renderem.
// node qa/streamerzy/longtask.cjs <url> [powtorzen=3]
const { chromium } = require("playwright");
const VARIANTS = JSON.parse(process.env.WARIANTY || "null") || {
  bazowy: "",
  bez_backdrop: "*,*::before,*::after{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}",
  bez_filter: "*,*::before,*::after{filter:none!important}",
};
(async () => {
  const [url, n = "3"] = process.argv.slice(2);
  const b = await chromium.launch();
  for (const [name, css] of Object.entries(VARIANTS)) {
    const res = [];
    for (let i = 0; i < +n; i++) {
      const ctx = await b.newContext({ viewport: { width: 412, height: 823 }, deviceScaleFactor: 1.75, isMobile: true });
      const p = await ctx.newPage();
      const cdp = await ctx.newCDPSession(p);
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      await p.addInitScript((css) => {
        window.__lt = [];
        new PerformanceObserver((l) => l.getEntries().forEach((e) => window.__lt.push(e.duration))).observe({ type: "longtask", buffered: true });
        if (css) document.addEventListener("DOMContentLoaded", () => { const s = document.createElement("style"); s.textContent = css; document.head.appendChild(s); });
      }, css);
      await p.goto(url, { waitUntil: "load" });
      await p.waitForTimeout(5000);
      const lt = await p.evaluate(() => window.__lt);
      res.push(Math.round(lt.reduce((a, d) => a + Math.max(0, d - 50), 0)) + "/" + Math.round(Math.max(0, ...lt)));
      await ctx.close();
    }
    console.log(name.padEnd(14), "blokowanie/najdluzsze:", res.join("  "));
  }
  await b.close();
})();
