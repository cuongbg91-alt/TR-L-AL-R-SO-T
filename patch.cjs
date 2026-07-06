const fs = require('fs');
let code = fs.readFileSync('src/components/TextView.tsx', 'utf8');

code = code.replace(
`      if (mode === "nd30-report" || mode === "nd30-decision") {
        const matchQuocHieu = noTone.includes("cong hoa xa hoi chu nghia viet nam");
        const matchTieuNgu = noTone.includes("doc lap") && noTone.includes("tu do") && noTone.includes("hanh phuc");
        if (matchQuocHieu || matchTieuNgu) {
          shouldKeepOnSingleLine = true;
        }
      } else if (mode === "hd05") {`,
`      if (mode === "nd30-report" || mode === "nd30-decision") {
        const matchQuocHieu = noTone.includes("cong hoa xa hoi chu nghia viet nam");
        const matchTieuNgu = noTone.includes("doc lap") && noTone.includes("tu do") && noTone.includes("hanh phuc");
        if (matchQuocHieu || matchTieuNgu) {
          shouldKeepOnSingleLine = true;
        }
        if (matchQuocHieu) {
          (el as HTMLElement).style.setProperty("text-align", "center", "important");
          (el as HTMLElement).style.setProperty("display", "block", "important");
          (el as HTMLElement).style.setProperty("width", "100%", "important");
        }
      } else if (mode === "hd05") {`
);

code = code.replace(
`        if (matchDangCS && !el.innerHTML.includes('dang-cs-underline')) {
          el.innerHTML = \`<span class="dang-cs-underline" style="display: inline-block; border-bottom: 1px solid black; padding-bottom: 2px;">\${el.innerHTML}</span>\`;
          (el as HTMLElement).style.setProperty("text-align", "center", "important");
        }`,
`        if (matchDangCS && !el.innerHTML.includes('dang-cs-underline')) {
          el.innerHTML = \`<span class="dang-cs-underline" style="display: inline-block; border-bottom: 1px solid black; padding-bottom: 2px;">\${el.innerHTML}</span>\`;
          (el as HTMLElement).style.setProperty("text-align", "center", "important");
          (el as HTMLElement).style.setProperty("display", "block", "important");
          (el as HTMLElement).style.setProperty("width", "100%", "important");
        }`
);

fs.writeFileSync('src/components/TextView.tsx', code);
