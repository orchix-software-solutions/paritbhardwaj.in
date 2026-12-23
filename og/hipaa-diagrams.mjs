// Draws the hand-drawn diagrams for the HIPAA article into public/blog/hipaa/*.svg.
// Run from the repo root: npm i --no-save roughjs && node og/hipaa-diagrams.mjs
// Same look as Excalidraw: rough.js strokes, its pastel palette and its font (Excalifont, embedded so <img> can use it).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import rough from "roughjs/bundled/rough.cjs.js";

const out = "public/blog/hipaa";
const font = readFileSync(new URL("./excalifont-ascii.woff2", import.meta.url)).toString("base64");
const ink = "#1e1e1e", red = "#e03131", green = "#2f9e44";
const c = { blue: "#a5d8ff", green: "#b2f2bb", yellow: "#ffec99", red: "#ffc9c9", violet: "#d0bfff", orange: "#ffc078", grey: "#dee2e6" };

const gen = rough.generator();
let seed = 1, parts = [];
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const round = (d) => d.replace(/-?\d+\.\d+/g, (n) => String(Math.round(n * 10) / 10));
const draw = (shape) => {
  for (const p of gen.toPaths(shape))
    parts.push(`<path d="${round(p.d)}" stroke="${p.stroke}" stroke-width="${p.strokeWidth}" fill="${p.fill || "none"}"/>`);
};
const o = (x = {}) => ({ seed: seed++, stroke: ink, strokeWidth: 2, roughness: 1.1, bowing: 1, hachureGap: 7, fillWeight: 2.5, ...x });
const fill = (f, x) => o({ ...(f && { fill: f }), ...x });

const path = (d, f, x) => draw(gen.path(d, fill(f, x)));
const line = (x1, y1, x2, y2, x) => draw(gen.line(x1, y1, x2, y2, o(x)));
const oval = (cx, cy, w, h, f, x) => draw(gen.ellipse(cx, cy, w, h, fill(f, x)));
const box = (x, y, w, h, f, opt) => {
  const r = 14;
  path(`M${x + r} ${y} L${x + w - r} ${y} Q${x + w} ${y} ${x + w} ${y + r} L${x + w} ${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} L${x + r} ${y + h} Q${x} ${y + h} ${x} ${y + h - r} L${x} ${y + r} Q${x} ${y} ${x + r} ${y}`, f, opt);
};
const text = (x, y, s, size = 22, color = ink, anchor = "middle") =>
  s.split("\n").forEach((l, i) => parts.push(`<text x="${x}" y="${y + i * size * 1.25}" font-size="${size}" fill="${color}" text-anchor="${anchor}">${esc(l)}</text>`));
const arrow = (x1, y1, x2, y2, x) => {
  line(x1, y1, x2, y2, x);
  const a = Math.atan2(y2 - y1, x2 - x1);
  for (const t of [a + 2.65, a - 2.65]) line(x2, y2, x2 + 14 * Math.cos(t), y2 + 14 * Math.sin(t), { ...x, strokeLineDash: undefined });
};
const cross = (x, y, s = 12) => { line(x - s, y - s, x + s, y + s, { stroke: red, strokeWidth: 3 }); line(x + s, y - s, x - s, y + s, { stroke: red, strokeWidth: 3 }); };
const tick = (x, y) => { line(x - 9, y, x - 2, y + 8, { stroke: green, strokeWidth: 3 }); line(x - 2, y + 8, x + 12, y - 10, { stroke: green, strokeWidth: 3 }); };
const lock = (x, y, s = 1) => { // x,y = centre of the body
  path(`M${x - 13 * s} ${y - 15 * s} L${x - 13 * s} ${y - 26 * s} C${x - 13 * s} ${y - 46 * s} ${x + 13 * s} ${y - 46 * s} ${x + 13 * s} ${y - 26 * s} L${x + 13 * s} ${y - 15 * s}`, null, { strokeWidth: 2.5 });
  draw(gen.rectangle(x - 21 * s, y - 15 * s, 42 * s, 33 * s, fill(c.orange, { fillStyle: "solid" })));
  oval(x, y, 7 * s, 9 * s, ink, { fillStyle: "solid" });
};
const cylinder = (x, y, w, h, f) => {
  path(`M${x} ${y} L${x} ${y + h} C${x} ${y + h + 26} ${x + w} ${y + h + 26} ${x + w} ${y + h} L${x + w} ${y}`, f);
  oval(x + w / 2, y, w, 34, "#ffffff", { fillStyle: "solid" });
  oval(x + w / 2, y, w, 34, f);
};
const person = (x, y, f) => { oval(x, y, 36, 36, f, { fillStyle: "solid" }); path(`M${x - 32} ${y + 66} C${x - 32} ${y + 18} ${x + 32} ${y + 18} ${x + 32} ${y + 66} Z`, f); };

const save = (name, w, h, fn) => {
  parts = [];
  fn();
  writeFileSync(`${out}/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" fill="none" stroke-linecap="round" stroke-linejoin="round"><style>@font-face{font-family:Excalifont;src:url(data:font/woff2;base64,${font})}text{font-family:Excalifont,cursive}</style>${parts.join("")}</svg>\n`);
};
mkdirSync(out, { recursive: true });

save("notebook-to-database", 640, 320, () => {
  box(60, 40, 170, 200, c.yellow);
  for (let y = 65; y < 230; y += 30) oval(60, y, 18, 12, "#ffffff", { fillStyle: "solid" });
  path("M145 122 C125 92 92 112 112 137 L145 168 L178 137 C198 112 165 92 145 122", c.red, { stroke: red, fillStyle: "solid" });
  line(105, 195, 190, 195); line(105, 212, 165, 212);
  text(145, 285, "the doctor's notebook");
  text(312, 110, "today it's");
  arrow(255, 140, 372, 140, { strokeWidth: 3 });
  cylinder(410, 65, 165, 150, c.blue);
  line(440, 120, 545, 120); line(440, 145, 525, 145); line(440, 170, 510, 170);
  lock(572, 218, 1.35);
  text(492, 285, "your database");
});

save("what-is-phi", 640, 340, () => {
  const outline = seed; // redraw the left circle on top, so the right fill does not hide its edge
  oval(225, 140, 370, 230, c.blue, { hachureAngle: -41 });
  oval(415, 140, 370, 230, c.red, { hachureAngle: 41 });
  oval(225, 140, 370, 230, null, { seed: outline });
  oval(320, 140, 116, 66, c.yellow, { fillStyle: "solid", strokeWidth: 2.5 });
  text(320, 152, "PHI", 36);
  text(145, 122, "health info", 24); text(145, 158, "\"a toothache\"", 20);
  text(495, 122, "who it is", 24); text(495, 158, "\"Riya Sharma\"", 20);
  text(320, 305, "put them together and you have a secret to protect");
});

save("three-rules", 640, 300, () => {
  const card = (x, f, t, s) => { box(x, 20, 192, 255, f); text(x + 96, 165, t, 26); text(x + 96, 205, s, 21); };
  card(14, c.blue, "Privacy", "who is allowed\nto look");
  card(224, c.green, "Security", "how to lock\nit up");
  card(434, c.red, "Breach", "who to tell\nif it leaks");
  path("M62 85 C86 50 134 50 158 85 C134 120 86 120 62 85", "#ffffff", { fillStyle: "solid" });
  oval(110, 85, 30, 30, ink, { fillStyle: "solid" });
  lock(320, 98, 1.35);
  path("M488 74 L520 74 L568 48 L568 122 L520 96 L488 96 Z", "#ffffff", { fillStyle: "solid" });
  path("M502 97 L508 124 L522 124 L518 97", c.orange, { fillStyle: "solid" });
  line(580, 70, 598, 60); line(582, 85, 604, 85); line(580, 100, 598, 110);
});

save("house-of-safeguards", 640, 440, () => {
  path("M270 25 L520 170 L20 170 Z", c.violet);
  text(270, 118, "Administrative", 26); text(270, 150, "rules for people", 21);
  draw(gen.rectangle(50, 172, 220, 235, fill(c.green)));
  draw(gen.rectangle(270, 172, 220, 235, fill(c.yellow)));
  text(160, 222, "Physical", 26); text(160, 262, "locked rooms,\nsafe laptops,\nwiped drives", 21);
  text(380, 222, "Technical", 26); text(380, 262, "logins, roles,\nencryption,\naudit log", 21);
  lock(380, 372, 1);
  text(570, 230, "your job!", 24, red);
  arrow(570, 245, 505, 290, { stroke: red, strokeWidth: 2.5 });
});

save("baa-chain", 640, 400, () => {
  person(48, 125, c.yellow); text(48, 225, "patient", 21);
  arrow(88, 160, 122, 160);
  box(130, 105, 122, 110, c.blue); text(191, 143, "Dentist", 24); text(191, 172, "covered\nentity", 20);
  arrow(258, 160, 318, 160, { stroke: green }); text(287, 145, "BAA", 21, green);
  box(326, 105, 128, 110, c.orange); text(390, 143, "Your app", 24); text(390, 172, "business\nassociate", 20);
  const vendor = (y, t) => { box(540, y, 92, 48, c.green); text(586, y + 31, t, 21); arrow(460, 160, 533, y + 24, { stroke: green }); };
  vendor(40, "cloud"); vendor(136, "email"); vendor(232, "AI");
  text(486, 78, "BAA", 21, green);
  arrow(390, 222, 390, 312, { stroke: red, strokeLineDash: [8, 8] });
  cross(390, 262, 14);
  box(300, 320, 180, 52, c.grey); text(390, 353, "error tracker", 22);
  text(290, 343, "no BAA signed,", 21, red, "end"); text(290, 369, "so no patient data", 21, red, "end");
});

save("breach-or-not", 640, 465, () => {
  box(215, 15, 210, 56, c.yellow); text(320, 51, "A laptop is stolen", 22);
  arrow(320, 76, 320, 108);
  path("M320 112 L475 190 L320 268 L165 190 Z", c.blue);
  text(320, 184, "Encrypted, and\nthe key is safe?", 21);
  arrow(168, 194, 125, 300); text(120, 238, "yes", 24, green);
  arrow(472, 194, 500, 300); text(520, 238, "no", 24, red);
  box(15, 308, 260, 120, c.green); text(145, 345, "Write it down", 25); text(145, 378, "usually no breach\nto report", 21);
  box(312, 308, 316, 140, c.red); text(470, 345, "Tell people", 25);
  text(328, 378, "- patients, within 60 days\n- the US government\n- the news, if 500+ people", 21, ink, "start");
});

save("safe-app", 640, 430, () => {
  box(12, 50, 145, 165, c.yellow); line(14, 82, 155, 82); for (const x of [30, 46, 62]) oval(x, 67, 9, 9, ink, { fillStyle: "solid" });
  text(84, 122, "Browser", 24); text(84, 154, "locks itself\nwhen idle", 20);
  arrow(164, 130, 236, 130, { strokeWidth: 2.5 }); text(200, 115, "HTTPS", 20, green);
  box(244, 50, 170, 165, c.violet); text(329, 90, "Your server", 24); text(329, 124, "own login + 2FA\nchecks the role,\nevery request", 20);
  arrow(420, 130, 482, 130, { strokeWidth: 2.5 });
  cylinder(492, 70, 130, 120, c.blue); text(557, 128, "Database", 23); text(557, 158, "encrypted", 20);
  arrow(329, 222, 329, 292); box(224, 300, 210, 105, c.green); text(329, 338, "Audit log", 24); text(329, 368, "who looked, when\nadd only, no edits", 20);
  arrow(557, 222, 557, 292); box(472, 300, 158, 105, c.orange); text(551, 338, "Backups", 24); text(551, 368, "practise\nrestoring", 20);
  arrow(258, 222, 140, 292); box(12, 300, 190, 105, c.grey); text(107, 338, "Everyday logs", 24); text(107, 368, "patient 5521,\nnever the name", 20);
});

save("two-logs", 640, 360, () => {
  const page = (x, f, t, s) => { path(`M${x} 20 L${x + 250} 20 L${x + 290} 60 L${x + 290} 270 L${x} 270 Z`, f); path(`M${x + 250} 20 L${x + 250} 60 L${x + 290} 60`, "#ffffff", { fillStyle: "solid" }); text(x + 20, 62, t, 26, ink, "start"); text(x + 20, 92, s, 20, ink, "start"); };
  page(15, c.grey, "Everyday log", "finds bugs");
  text(35, 150, "save failed", 22, ink, "start"); text(35, 188, "patient 5521", 22, ink, "start"); tick(200, 181);
  text(35, 228, "Riya Sharma", 22, ink, "start"); line(32, 222, 158, 220, { stroke: red, strokeWidth: 3 }); cross(200, 220, 10);
  page(335, c.green, "Audit log", "proves who looked");
  text(355, 150, "10:42", 22, ink, "start"); text(355, 188, "user 17 (front desk)", 22, ink, "start"); text(355, 226, "VIEWED patient 5521", 22, ink, "start");
  text(160, 312, "many people read it", 21); text(480, 312, "locked away,\nnever edited", 21);
});
