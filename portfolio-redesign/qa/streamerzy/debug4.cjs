const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  await p.addInitScript(() => localStorage.setItem("cookie-consent", '{"level":"necessary","ts":1}'));
  await p.goto(process.argv[2], { waitUntil: "domcontentloaded" }); await p.waitForTimeout(4000);
  const tab = p.locator('[aria-label="Koncepcje stron dla różnych kanałów"] [role=tab]').nth(1);
  await tab.scrollIntoViewIfNeeded();
  const box = await tab.boundingBox();
  const top = await p.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e ? e.outerHTML.slice(0, 160) : null; }, [box.x + box.width / 2, box.y + box.height / 2]);
  console.log("na srodku karty:", top);
  await p.mouse.click(box.x + box.width / 2, box.y + box.height / 2); await p.waitForTimeout(1500);
  console.log("po el.click:", await p.locator('[aria-label="Koncepcje stron dla różnych kanałów"] [role=tab]').evaluateAll((els) => els.map((e) => e.getAttribute("aria-selected")).join(",")));
  await b.close();
})();
