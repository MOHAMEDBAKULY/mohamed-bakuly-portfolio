import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const lines = [
  "Mohamed Rashid Khamis Bakuly",
  "Graphic Designer / Brand Designer / UX/UI Designer / AI Community Builder",
  "Nairobi, Kenya",
  "mohamed.bakuly@gmail.com",
  "",
  "This website is the professional story.",
  "Download the latest CV from the site or request it by email.",
  "",
  "Profiles",
  "X  x.com/mohamedbakuly",
  "LinkedIn  linkedin.com/in/mohamed-bakuly-053b66199",
  "Instagram  instagram.com/mohamed.bakuly",
  "Behance  behance.net/bakulybakulain",
];

function escapePdf(text) {
  return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

const content = [
  "BT",
  "/F1 18 Tf",
  "72 720 Td",
  `(${escapePdf(lines[0])}) Tj`,
  "/F1 11 Tf",
  "0 -28 Td",
  ...lines.slice(1).map((line) => `0 -18 Td (${escapePdf(line)}) Tj`),
  "ET",
].join("\n");

const objects = [
  "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
  "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
  "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj",
  `4 0 obj << /Length ${content.length} >> stream\n${content}\nendstream endobj`,
  "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
];

let pdf = "%PDF-1.4\n";
const offsets = [0];
for (const object of objects) {
  offsets.push(Buffer.byteLength(pdf, "utf8"));
  pdf += `${object}\n`;
}
const xref = offsets.length - 1;
const startxref = Buffer.byteLength(pdf, "utf8");
pdf += `xref\n0 ${offsets.length}\n`;
pdf += "0000000000 65535 f \n";
for (const offset of offsets.slice(1)) {
  pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer << /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${startxref}\n%%EOF\n`;

const outDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "cv");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "mohamed-bakuly-cv.pdf"), pdf);
console.log("Wrote public/cv/mohamed-bakuly-cv.pdf");
