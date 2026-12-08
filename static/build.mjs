// Regenerate the five static pages after updating site-content.js or site.js.
// Usage from the project root: node static/build.mjs (no package installation required).
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";
const staticDirectory = path.dirname(fileURLToPath(import.meta.url));
const directory = path.resolve(staticDirectory, "..");
const pagesDirectory = path.join(directory, "pages");
fs.mkdirSync(pagesDirectory, { recursive: true });
const context = { window: {} };
vm.createContext(context);
for (const file of ["site-content.js", "site-content-en.js", "site.js"]) {
  vm.runInContext(fs.readFileSync(path.join(staticDirectory,file),"utf8"),context,{filename:file});
}
const routes = ["index","about","services","team","contact"];
const descriptions = [
  "桐润文化传媒提供内容与直播运营、新媒体人才培训、达人主播孵化、供应链整合与渠道分销，以异业合作及品牌数字技术支撑项目落地。",
  "了解黑龙江桐润文化传媒的公司定位、经营理念、400㎡品牌运营中心、1700㎡直播基地及专业团队。",
  "四大主营业务：内容与直播运营、新媒体人才培训、达人主播孵化、供应链整合与渠道分销；两大支撑体系：异业合作与农文旅融合、品牌与数字技术赋能。",
  "认识桐润文化传媒核心主播苗苗、吴敏、王睿，了解媒体履历、直播经验、擅长品类与个人业绩。",
  "联系桐润文化传媒：品牌及综合业务陆经理15546005713，直播电商及主播合作杜经理18686821116。"
];
for (const [i,route] of routes.entries()) {
  const html = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${descriptions[i]}">
  <meta name="theme-color" content="#062b64">
  <title>${context.window.SITE_LABELS.zh.titles[i]}</title>
  <link rel="canonical" href="https://www.tongrain.com/pages/${route}.html">
  <link rel="icon" type="image/jpeg" href="../logo.jpg">
  <link rel="stylesheet" href="../static/site.css">
  <script src="../static/site-content.js" defer></script>
  <script src="../static/site-content-en.js" defer></script>
  <script src="../static/site.js" defer></script>
  <noscript><style>.menu-toggle,.language,#contact-topic,.select-wrap,label[for="contact-topic"],#copy-phone{display:none!important}.main-nav{display:flex!important;flex-wrap:wrap}</style></noscript>
</head>
<body data-page="${route}">
  <noscript><div class="no-script">${context.window.SITE_LABELS.zh.noScript}</div></noscript>
  <div id="site-root">${context.window.renderSite(route,"zh")}</div>
</body>
</html>
`;
  fs.writeFileSync(path.join(pagesDirectory,route+".html"),html,"utf8");
  console.log("Built pages/" + route + ".html");
}
// Keep the existing domain entry point while all full pages live in pages/.
fs.writeFileSync(path.join(directory,"index.html"), `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>桐润文化传媒</title>
  <link rel="icon" type="image/jpeg" href="./logo.jpg">
  <link rel="canonical" href="https://www.tongrain.com/pages/index.html">
  <script>
    const oldSection = {about:"about",services:"services",team:"team",contact:"contact"}[location.hash.slice(1)];
    const destination = "./pages/" + (oldSection || "index") + ".html";
    location.replace(destination + location.search + (oldSection ? "" : location.hash));
  </script>
  <noscript><meta http-equiv="refresh" content="0; url=./pages/index.html"></noscript>
</head>
<body><p><a href="./pages/index.html">进入桐润文化传媒网站 / Enter Tongrove Media</a></p></body>
</html>
`, "utf8");
