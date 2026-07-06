const fs = require('fs');
let code = fs.readFileSync('src/components/TextView.tsx', 'utf8');

const t1 = `        if (matchDangCS || matchCoQuanDang) {
          shouldKeepOnSingleLine = true;
        }
        if (matchDangCS && !el.innerHTML.includes('dang-cs-underline')) {
          el.innerHTML = \`<span class="dang-cs-underline" style="display: inline-block; border-bottom: 1px solid black; padding-bottom: 2px;">\${el.innerHTML}</span>\`;
          (el as HTMLElement).style.setProperty("text-align", "center", "important");
          (el as HTMLElement).style.setProperty("display", "block", "important");
          (el as HTMLElement).style.setProperty("width", "100%", "important");
          const parent = el.closest('p, div, h1, h2, h3, h4, h5, h6') || el;
          if (parent && parent.parentNode && parent !== doc.body.firstChild) {
            doc.body.insertBefore(parent, doc.body.firstChild);
          }
        }`;

// Let's just find the start and end indices
const startStr = "if (matchDangCS && !el.innerHTML.includes('dang-cs-underline')) {";
const endStr = "          if (parent && parent.parentNode && parent !== doc.body.firstChild) {\n            doc.body.insertBefore(parent, doc.body.firstChild);\n          }\n        }";

const startIndex = code.indexOf(startStr);
const endIndex = code.indexOf(endStr);
if (startIndex !== -1 && endIndex !== -1) {
  const replacement = `if (matchDangCS) {
          if (!el.innerHTML.includes('dang-cs-underline')) {
            el.innerHTML = \`<span class="dang-cs-underline" style="display: inline-block; border-bottom: 1px solid black; padding-bottom: 2px;">\${el.innerHTML}</span>\`;
          }
          (el as HTMLElement).style.setProperty("text-align", "center", "important");
          (el as HTMLElement).style.setProperty("display", "block", "important");
          (el as HTMLElement).style.setProperty("width", "100%", "important");
          const parent = el.closest('p, div, h1, h2, h3, h4, h5, h6, td, th');
          if (parent) {
            (parent as HTMLElement).style.setProperty("text-align", "center", "important");
          }
        }`;
  code = code.substring(0, startIndex) + replacement + code.substring(endIndex + endStr.length);
  fs.writeFileSync('src/components/TextView.tsx', code);
  console.log("Replaced");
} else {
  console.log(startIndex, endIndex);
}
