// node qa/streamerzy/nazwy-check.cjs handle1 handle2 ... (sprawdza Twitch, YouTube, DNS .tv/.pl)
const { chromium } = require("playwright");
const dns = require("dns").promises;
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ locale: "en-US" });
  await ctx.addCookies([{ name: "SOCS", value: "CAESEwgDEgk0ODE3Nzk3MjQaAmVuIAEaBgiA_LyaBg", domain: ".youtube.com", path: "/" }]);
  const p = await ctx.newPage();
  for (const h of process.argv.slice(2)) {
    await p.goto(`https://www.twitch.tv/${h}`, { waitUntil: "domcontentloaded" }); await p.waitForTimeout(6000);
    const tw = await p.evaluate(() => /time machine|isn't available|unavailable/i.test(document.body.innerText) ? "brak" : document.title);
    await p.goto(`https://www.youtube.com/@${h}`, { waitUntil: "domcontentloaded" }); await p.waitForTimeout(2500);
    const yt = await p.title();
    const d = [];
    for (const tld of ["tv", "pl"]) { try { await dns.resolve(`${h}.${tld}`); d.push(`${tld}:ZAJETA`); } catch { d.push(`${tld}:wolna`); } }
    console.log(h, "| twitch:", tw, "| yt:", yt, "|", d.join(" "));
  }
  await b.close();
})();
