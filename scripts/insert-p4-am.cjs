const { readFileSync, writeFileSync } = require("fs");
const path = require("path");

const amPath = path.join(__dirname, "..", "src", "i18n", "locales", "am.ts");
const jsonPath = path.join(__dirname, "am-p4-translations.json");

let src = readFileSync(amPath, "utf-8");
const NL = src.includes("\r\n") ? "\r\n" : "\n";

// Find insertion point: right before the final "};"
// Must match ONLY the very end of the file, not intermediate section closers
const endPatterns = ["\n};\r\n", "\n};\n"];
let insertIdx = -1;
for (const pat of endPatterns) {
  const i = src.lastIndexOf(pat);
  if (i !== -1) {
    insertIdx = i + 1; // +1 to skip the \n so we insert right before "};"
    break;
  }
}
if (insertIdx === -1) {
  console.error("End marker not found in am.ts");
  process.exit(1);
}

const p4 = JSON.parse(readFileSync(jsonPath, "utf-8"));
const lines = [];
for (const [section, entries] of Object.entries(p4)) {
  lines.push("  " + section + ": {");
  for (const [key, val] of Object.entries(entries)) {
    // Use JSON.stringify to properly escape the value
    lines.push("    " + key + ": " + JSON.stringify(val) + ",");
  }
  lines.push("  },");
}

const p4Block = lines.join(NL);
src = src.slice(0, insertIdx) + p4Block + NL + src.slice(insertIdx);
writeFileSync(amPath, src, "utf-8");
console.log("Inserted " + Object.keys(p4).length + " P4 sections into am.ts");
