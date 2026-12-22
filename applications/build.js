// Prints applications/<name>/resume.html to a PDF beside it. Usage: node applications/build.js scispot
const path = require("path");
const { chromium } = require("playwright");
(async () => {
  const dir = path.join(__dirname, process.argv[2]);
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto("file://" + path.join(dir, "resume.html"), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  console.log("web fonts loaded:", await page.evaluate(() => [...document.fonts].filter(f => f.status === "loaded").length));
  await page.pdf({ path: path.join(dir, "Abhishek_Gupta_Resume.pdf"), preferCSSPageSize: true, printBackground: true, tagged: true });
  await browser.close();
})();
