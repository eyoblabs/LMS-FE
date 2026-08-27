import { readFileSync, writeFileSync } from "fs";

const amPath = "src/i18n/locales/am.ts";
let src = readFileSync(amPath, "utf-8");

const NL = src.includes("\r\n") ? "\r\n" : "\n";

const endMarker = "  },\n};\n";
const endMarkerCRLF = "  },\r\n};\r\n";
let insertIdx = src.lastIndexOf(endMarkerCRLF);
if (insertIdx === -1) insertIdx = src.lastIndexOf(endMarker);
if (insertIdx === -1) { console.error("Marker not found"); process.exit(1); }

const usingCRLF = insertIdx !== -1 && src.slice(insertIdx, insertIdx + endMarkerCRLF.length) === endMarkerCRLF;
const nl = usingCRLF ? "\r\n" : "\n";

// Write translations to a temp JSON, then read them back
// This avoids the JSON string limit in tool calls
const p4Json = readFileSync("scripts/am-p4-translations.json", "utf-8");
const p4Obj = JSON.parse(p4Json);

const lines = [];
for (const [section, entries] of Object.entries(p4Obj)) {
  lines.push(`  ${section}: {`);
  for (const [key, val] of Object.entries(entries)) {
    lines.push(`    ${key}: "${val}",`);
  }
  lines.push(`  },`);
}

const p4Block = lines.join(nl);
const insertAt = insertIdx;
src = src.slice(0, insertAt) + p4Block + nl + src.slice(insertAt);
writeFileSync(amPath, src, "utf-8");
console.log(`Inserted P4 keys (${Object.keys(p4Obj).length} sections)`);
