import { mkdir, writeFile } from "node:fs/promises";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const INK = rgb(0.086, 0.067, 0.051);
const SAND = rgb(0.45, 0.39, 0.32);
const BRONZE = rgb(0.55, 0.36, 0.21);
const IVORY = rgb(0.945, 0.913, 0.867);

const name = "Tamim Zia";
const role = "Full-Stack Web Developer";
const email = "hello@tamimzia.dev";
const stack = ["Laravel", "PHP", "JavaScript", "TypeScript", "MySQL"];

const pageWidth = 595.28;
const pageHeight = 841.89;
const margin = 56;

const pdf = await PDFDocument.create();
pdf.setTitle(`${name} — Curriculum Vitae`);
pdf.setAuthor(name);
pdf.setSubject("Full-Stack Web Developer — CV");
pdf.setCreator("Tamim Zia Portfolio");

const page = pdf.addPage([pageWidth, pageHeight]);
const serif = await pdf.embedFont(StandardFonts.TimesRoman);
const serifBold = await pdf.embedFont(StandardFonts.TimesRomanBold);
const sans = await pdf.embedFont(StandardFonts.Helvetica);
const sansBold = await pdf.embedFont(StandardFonts.HelveticaBold);

page.drawRectangle({ x: 0, y: 0, width: pageWidth, height: pageHeight, color: IVORY });
page.drawRectangle({ x: 0, y: pageHeight - 22, width: pageWidth, height: 22, color: INK });
page.drawRectangle({ x: 0, y: 0, width: 6, height: pageHeight, color: BRONZE });

let y = pageHeight - 86;

page.drawRectangle({ x: margin, y: y - 8, width: 42, height: 42, borderColor: BRONZE, borderWidth: 0.8 });
page.drawText("TZ", {
  x: margin + 13,
  y: y + 8,
  size: 15,
  font: serif,
  color: BRONZE,
});

page.drawText(name, {
  x: margin + 58,
  y: y + 4,
  size: 30,
  font: serifBold,
  color: INK,
});

page.drawText(role.toUpperCase(), {
  x: margin + 59,
  y: y - 10,
  size: 7.5,
  font: sansBold,
  color: BRONZE,
});

page.drawText(email, {
  x: pageWidth - margin - sans.widthOfTextAtSize(email, 8.5),
  y: y + 4,
  size: 8.5,
  font: sans,
  color: SAND,
});

page.drawText("PORTFOLIO CV — 2026", {
  x: pageWidth - margin - sansBold.widthOfTextAtSize("PORTFOLIO CV — 2026", 7),
  y: y - 10,
  size: 7,
  font: sansBold,
  color: SAND,
});

y -= 46;
page.drawLine({
  start: { x: margin, y },
  end: { x: pageWidth - margin, y },
  thickness: 0.7,
  color: BRONZE,
  opacity: 0.5,
});

y -= 38;

function sectionTitle(label) {
  page.drawText(label.toUpperCase(), {
    x: margin,
    y,
    size: 7.5,
    font: sansBold,
    color: BRONZE,
  });
  y -= 20;
}

function paragraph(text, size = 9.5, lineHeight = 14, width = pageWidth - margin * 2, color = INK) {
  const words = text.split(" ");
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (serif.widthOfTextAtSize(candidate, size) > width) {
      page.drawText(line, { x: margin, y, size, font: serif, color });
      y -= lineHeight;
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) {
    page.drawText(line, { x: margin, y, size, font: serif, color });
    y -= lineHeight;
  }
}

sectionTitle("Profile");
paragraph(
  "Full-stack web developer working across Laravel, PHP, JavaScript, TypeScript and MySQL. The focus is on considered web products — sound relational foundations, clear application architecture and interfaces that feel effortless to use.",
  10,
  15,
);
y -= 10;

sectionTitle("Core technologies");
let column = margin;
stack.forEach((technology, index) => {
  if (index === 3) {
    column = margin + (pageWidth - margin * 2) / 2;
    y += 18;
  }
  page.drawRectangle({
    x: column,
    y: y - 2,
    width: 3,
    height: 3,
    color: BRONZE,
  });
  page.drawText(technology, {
    x: column + 12,
    y,
    size: 10,
    font: sans,
    color: INK,
  });
  y -= 18;
});
y -= 14;

sectionTitle("Professional experience");
page.drawText("Detailed professional history is available on request.", {
  x: margin,
  y,
  size: 10,
  font: serif,
  color: INK,
});
y -= 15;
paragraph(
  "Verified roles, dates and responsibilities are shared directly and will be published in the online portfolio once confirmed. This document does not speculate or invent experience.",
  9,
  13.5,
  pageWidth - margin * 2,
  SAND,
);
y -= 12;

sectionTitle("Education");
page.drawText("Academic details are available on request.", {
  x: margin,
  y,
  size: 10,
  font: serif,
  color: INK,
});
y -= 30;

sectionTitle("Selected projects");
[
  ["VisiCore", "CRM & Visitor Management"],
  ["ASTHA", "Service Marketplace"],
  ["Boutique", "E-Commerce"],
  ["Aura Collection", "Fashion E-Commerce"],
].forEach(([projectName, category]) => {
  page.drawText(projectName, {
    x: margin,
    y,
    size: 11,
    font: serifBold,
    color: INK,
  });
  page.drawText(category.toUpperCase(), {
    x: margin + 170,
    y: y + 1,
    size: 7.5,
    font: sans,
    color: SAND,
  });
  y -= 19;
});
y -= 12;

page.drawLine({
  start: { x: margin, y: 118 },
  end: { x: pageWidth - margin, y: 118 },
  thickness: 0.5,
  color: BRONZE,
  opacity: 0.35,
});

page.drawText("CONTACT", {
  x: margin,
  y: 96,
  size: 7,
  font: sansBold,
  color: BRONZE,
});
page.drawText(email, {
  x: margin,
  y: 78,
  size: 13,
  font: serif,
  color: INK,
});

page.drawText("This CV contains verified information only.", {
  x: margin,
  y: 44,
  size: 7,
  font: sans,
  color: SAND,
});

page.drawText("Designed & typeset for Tamim Zia", {
  x: pageWidth - margin - sans.widthOfTextAtSize("Designed & typeset for Tamim Zia", 7),
  y: 44,
  size: 7,
  font: sans,
  color: SAND,
});

const bytes = await pdf.save();
await mkdir("public", { recursive: true });
await writeFile("public/Tamim-Zia-CV.pdf", bytes);
console.log("CV written to public/Tamim-Zia-CV.pdf");
