const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ locale: "en-US" });
  await ctx.addCookies([{ name: "SOCS", value: "CAESEwgDEgk0ODE3Nzk3MjQaAmVuIAEaBgiA_LyaBg", domain: ".youtube.com", path: "/" }]);
  const p = await ctx.newPage();
  await p.goto("https://www.twitch.tv/nokturn", { waitUntil: "domcontentloaded" }); await p.waitForTimeout(7000);
  console.log("TWITCH nokturn:", (await p.title()), "|", (await p.evaluate(() => document.body.innerText.replace(/\s+/g," ").slice(0, 600))));
  for (const h of ["nokturn", "iglairowek", "ostatniperon", "gambitpogodzinach"]) {
    await p.goto(`https://www.youtube.com/@${h}`, { waitUntil: "domcontentloaded" }); await p.waitForTimeout(3000);
    const t = await p.title();
    const subs = await p.evaluate(() => (document.body.innerText.match(/[\d.,]+\s*[KM]?\s*subscribers/i) || [""])[0]);
    console.log("YT", h, "|", t, "|", subs);
  }
  await b.close();
})();
