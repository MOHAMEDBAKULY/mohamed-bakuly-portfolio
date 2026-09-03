import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const projects = [
  { slug: "aws-pwani", title: "AWS PWANI", color: "#1a2332" },
  { slug: "pycon-africa", title: "PYCON AFRICA", color: "#1e3a2f" },
  { slug: "fotoally", title: "FOTOALLY", color: "#2a2420" },
  { slug: "taylar", title: "TAYLAR", color: "#231d28" },
  { slug: "city-mobility", title: "CITY MOBILITY", color: "#1c2830" },
  { slug: "savannah-pay", title: "SAVANNAH PAY", color: "#1f2a22" },
  { slug: "flare", title: "FLARE", color: "#2c1814" },
  { slug: "loose-cut", title: "LOOSE CUT", color: "#26221c" },
  { slug: "the-veridian-axis", title: "THE VERIDIAN AXIS", color: "#15261f" },
];

function svg(title, color, caption, width = 1600, height = 1000) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${title} visual placeholder">
  <rect width="${width}" height="${height}" fill="${color}"/>
  <rect x="64" y="64" width="${width - 128}" height="${height - 128}" fill="none" stroke="#f4f0e8" stroke-opacity="0.18"/>
  <text x="96" y="${height - 168}" fill="#c24a1a" font-family="Georgia, serif" font-size="28">${caption}</text>
  <text x="96" y="${height - 96}" fill="#f4f0e8" font-family="Arial, Helvetica, sans-serif" font-size="64" font-weight="600">${title}</text>
</svg>
`;
}

for (const project of projects) {
  const dir = join(root, "public", "projects", project.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "hero.svg"), svg(project.title, project.color, "Project visual forthcoming"));
  writeFileSync(
    join(dir, "thumbnail.svg"),
    svg(project.title, project.color, "Project visual forthcoming", 1600, 1100),
  );
  writeFileSync(join(dir, "01.svg"), svg(project.title, project.color, "Supporting visual forthcoming"));
  writeFileSync(join(dir, "02.svg"), svg(project.title, project.color, "Supporting visual forthcoming"));
}

console.log(`Wrote placeholders for ${projects.length} projects.`);
