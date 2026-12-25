// Renders the static profile SVGs: header and project cards.
// Usage: node scripts/build.mjs
import {
  P, svgDoc, write, rng, f1, desk, stipple, sketchLine, sketchRect, sketchCircle, sketchArrow, inked,
  mono, hardText, note, win, monoWidth
} from "./lib.mjs";

// ---------- header ----------
function header() {
  const W = 830, H = 192;
  // FormulaEdge: two cars chasing round a stadium track; the pink one keeps overtaking
  const track = "M575 92H715A38 38 0 0 1 715 168H575A38 38 0 0 1 575 92Z";
  const car = (fill, dur, begin) => `<g><rect x="-7" y="-4" width="14" height="8" rx="1.5" fill="${fill}" stroke="${P.ink}"/><rect x="2" y="-3" width="3" height="6" fill="${P.win}" opacity=".8"/><animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" rotate="auto"><mpath href="#track"/></animateMotion></g>`;
  const formulaEdge = `<path id="track" d="${track}" fill="none" stroke="${P.track}" stroke-width="16"/>
<path d="${track}" fill="none" stroke="${P.ink}" stroke-dasharray="3 5" opacity=".55"/>
<path d="M645 84v16" stroke="${P.ink}" stroke-width="2" stroke-dasharray="2 2"/>
${car(P.ink, 5.4, 0)}${car(P.pink, 5, -0.6)}
${mono(504, 200, 12.5, "Autonomous racing · Macau 2024", P.muted)}`;


  const body = `${desk(W,H)}
${stipple([[460, -12, 95, 0.75], [828, 190, 84], [-10, 190, 62]], 11)}
${hardText(30, 58, 42, "Tingyang Xie")}
${note(335, 52, 24, "Macau", { rot: -5 })}
${mono(32, 91, 19, "Computer Science undergraduate")}
${mono(32, 115, 16, "Macau University of Science and Technology")}
${note(32, 165, 24, "Open a repository", { rot: -2 })}
${inked(sketchArrow(207, 151, 235, 147, 240, 178))}
<g transform="translate(0,-38)">${win(492, 52, 306, 158, "FormulaEdge", formulaEdge)}</g>`;
  return svgDoc({ w: W, h: H, label: "Tingyang Xie · Computer Science at Macau University of Science and Technology", body });
}

// ---------- project cards ----------
const ICONS = {
  camera: R => sketchRect(8, 14, 48, 34, R, 1) + sketchRect(20, 7, 16, 8, R, 0.8) + sketchCircle(32, 31, 10, R) + sketchCircle(32, 31, 4, R),
  car: R => sketchLine(6, 34, 58, 34, R, 0.8) + sketchLine(10, 34, 16, 22, R, 0.8) + sketchLine(16, 22, 44, 22, R, 0.8) + sketchLine(44, 22, 54, 34, R, 0.8) +
    sketchCircle(18, 38, 6, R) + sketchCircle(46, 38, 6, R) + sketchLine(24, 14, 38, 14, R, 0.6) + sketchLine(31, 14, 31, 22, R, 0.6),
  phone: R => sketchRect(10, 2, 32, 60, R, 0.8) + sketchLine(20, 8, 31, 8, R, 0.5) +
    sketchLine(22, 56, 30, 56, R, 0.5) + sketchCircle(25, 36, 8, R) + sketchArrow(60, 9, 48, 12, 27, 34)
};
export const PROJECTS = [
  { slug: "pointherear", file: "01 / Browser AR", name: "PointHereAr", icon: "phone", desc: ["Point to an object", "on a live video call."], tags: ["WebRTC", "AR"], note: "Live demo!" },
  { slug: "foodshutter", file: "02 / Nutrition", name: "FoodShutter", icon: "camera", desc: ["Get nutrition facts", "from a meal photo."], tags: ["iOS", "SwiftUI"], note: "160+ stars" },
  { slug: "formulaedge", file: "03 / Robotics", name: "FormulaEdge", icon: "car", desc: ["A self-driving car", "on a Jetson Nano."], tags: ["PyTorch", "Jetson"], note: "2nd in Macau" }
];
function card(p, seed) {
  const W = 270, H = 176, R = rng(seed);
  let tx = 16, tags = "";
  for (const t of p.tags) {
    const w = monoWidth(t, 12) + 12;
    tags += `<rect x="${tx}" y="136" width="${f1(w)}" height="17" fill="${P.ink}"/>${mono(tx + 6, 149, 12, t, P.win)}`;
    tx += w + 5;
  }
  const body = `${desk(W, H)}
${win(8, 8, 250, 156, p.file)}
<path d="M239 21l8-8m-7 0h7v7" fill="none" stroke="white" stroke-width="1.5"/>
<g transform="translate(16,38)">${inked(ICONS[p.icon](R), 1.5)}</g>
${mono(90, 62, 19, p.name)}
${mono(90, 86, 13.5, p.desc[0], "#524D46")}${mono(90, 104, 13.5, p.desc[1], "#524D46")}
${tags}
${note(250, 152, 19, p.note, { anchor: "end", rot: -4 })}`;
  return svgDoc({ w: W, h: H, label: `${p.name} — ${p.desc.join(" ")} ${p.tags.join(", ")}`, body });
}

write("assets/header.svg", header());
PROJECTS.forEach((p, i) => write(`assets/card-${p.slug}.svg`, card(p, 20 + i)));
