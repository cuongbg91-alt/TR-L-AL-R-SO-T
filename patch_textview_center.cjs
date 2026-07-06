const fs = require('fs');
let code = fs.readFileSync('src/components/TextView.tsx', 'utf8');

code = code.replace(
`        if (matchQuocHieu || matchTieuNgu) {
          shouldKeepOnSingleLine = true;
        }
        if (matchQuocHieu) {
          (el as HTMLElement).style.setProperty("text-align", "center", "important");
          (el as HTMLElement).style.setProperty("display", "block", "important");
          (el as HTMLElement).style.setProperty("width", "100%", "important");
          const parent = el.closest('p, div, h1, h2, h3, h4, h5, h6') || el;
          if (parent && parent.parentNode && parent !== doc.body.firstChild) {
            doc.body.insertBefore(parent, doc.body.firstChild);
          }
        }`,
`        if (matchQuocHieu || matchTieuNgu) {
          shouldKeepOnSingleLine = true;
          (el as HTMLElement).style.setProperty("text-align", "center", "important");
          (el as HTMLElement).style.setProperty("display", "block", "important");
          (el as HTMLElement).style.setProperty("width", "100%", "important");
          const parent = el.closest('p, div, h1, h2, h3, h4, h5, h6, td, th');
          if (parent) {
            (parent as HTMLElement).style.setProperty("text-align", "center", "important");
          }
        }`
);

code = code.replace(
`        if (matchDangCS || matchCoQuanDang) {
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
        }`,
`        if (matchDangCS || matchCoQuanDang) {
          shouldKeepOnSingleLine = true;
        }
        if (matchDangCS) {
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
        }`
);

fs.writeFileSync('src/components/TextView.tsx', code);
