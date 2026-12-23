const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  await p.addInitScript(() => localStorage.setItem("cookie-consent", '{"level":"necessary","ts":1}'));
  const pending = new Map(); let n = 0;
  p.on("request", (r) => { n++; pending.set(r, Date.now()); });
  p.on("requestfinished", (r) => pending.delete(r)); p.on("requestfailed", (r) => { console.log("FAIL", r.url().slice(-80), r.failure()?.errorText); pending.delete(r); });
  await p.goto(process.argv[2], { waitUntil: "domcontentloaded" });
  await p.waitForTimeout(15000);
  console.log("zadan:", n, "wiszacych:", pending.size);
  for (const [r] of pending) console.log("WISI", r.resourceType(), r.url().slice(-100));
  console.log("readyState", await p.evaluate(() => document.readyState));
  await b.close();
})();
