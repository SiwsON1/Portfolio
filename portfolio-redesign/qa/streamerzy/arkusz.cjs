// Arkusz miniatur: node qa/streamerzy/arkusz.cjs <dir> <out.png> [od=1] [ile=12] [kol=3]
const { chromium } = require("playwright");
const fs = require("fs"); const path = require("path");
(async () => {
  const [dir, out, od = "1", ile = "12", kol = "3"] = process.argv.slice(2);
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".png")).sort().slice(+od - 1, +od - 1 + +ile);
  const W = 1800, cw = W / +kol;
  const html = `<body style="margin:0;background:#333;display:grid;grid-template-columns:repeat(${kol},1fr);gap:4px">${files.map((f) => `<div style="position:relative"><img style="width:100%;display:block" src="file:///${path.resolve(dir, f).replace(/\\/g, "/")}"><b style="position:absolute;top:4px;left:4px;background:#ff0;color:#000;font:bold 20px sans-serif;padding:2px 6px">${f}</b></div>`).join("")}</body>`;
  const tmp = path.resolve(dir, "_arkusz.html"); fs.writeFileSync(tmp, html);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: 800 } });
  await p.goto("file:///" + tmp.replace(/\\/g, "/")); await p.waitForTimeout(500);
  await p.screenshot({ path: out, fullPage: true }); await b.close(); fs.unlinkSync(tmp); console.log(out);
})();
