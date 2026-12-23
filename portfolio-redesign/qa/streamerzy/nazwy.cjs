// Czy nazwy fikcyjnych kanalow sa zajete: Twitch, YouTube, DNS domen z paska adresu.
const { chromium } = require("playwright");
const dns = require("dns").promises;
const handles = ["nokturn", "iglairowek", "ostatniperon", "gambitpogodzinach"];
const domains = ["nokturn.tv", "iglairowek.live", "ostatniperon.tv", "gambitpogodzinach.pl"];
(async () => {
  for (const d of domains) {
    try { const a = await dns.resolve(d); console.log("DNS", d, "ISTNIEJE", a.join(",")); }
    catch (e) { console.log("DNS", d, "brak", e.code); }
  }
  const b = await chromium.launch();
  const p = await b.newPage({ locale: "pl-PL" });
  for (const h of handles) {
    await p.goto(`https://www.twitch.tv/${h}`, { waitUntil: "domcontentloaded" });
    await p.waitForTimeout(6000);
    const t = await p.evaluate(() => document.body.innerText.slice(0, 4000));
    const missing = /time machine|niedostępn|unavailable|nie istnieje/i.test(t);
    const followers = (t.match(/[\d.,]+\s*(K|tys\.)?\s*(obserwuj|followers)/i) || [""])[0];
    console.log("TWITCH", h, missing ? "brak kanalu" : "MOZE ISTNIEC", followers);
    const r = await p.goto(`https://www.youtube.com/@${h}`, { waitUntil: "domcontentloaded" });
    console.log("YOUTUBE", h, r.status());
  }
  await b.close();
})();
