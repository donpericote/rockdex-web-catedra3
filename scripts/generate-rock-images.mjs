// Genera imagenes SVG locales para las rocas (no requiere internet).
import { writeFileSync, mkdirSync } from "node:fs";
import { INITIAL_ROCKS, TONES } from "../src/data/rocks.js";

mkdirSync("public/rocks", { recursive: true });

function svg(tone, seed, label) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" role="img" aria-label="${label}">
<defs>
<filter id="t" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="4" seed="${seed}"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.55 0"/></filter>
<filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="${seed + 7}"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.35 0"/></filter>
</defs>
<rect width="400" height="300" fill="#ece8e1"/>
<path d="M60 220 L90 120 L170 70 L270 85 L335 150 L320 225 L230 258 L120 252 Z" fill="${tone}"/>
<path d="M60 220 L90 120 L170 70 L270 85 L335 150 L320 225 L230 258 L120 252 Z" filter="url(#t)"/>
<path d="M60 220 L90 120 L170 70 L270 85 L335 150 L320 225 L230 258 L120 252 Z" filter="url(#g)"/>
<path d="M90 120 L170 70 L215 140 Z" fill="#fff" opacity="0.12"/>
<ellipse cx="200" cy="272" rx="140" ry="10" fill="#000" opacity="0.12"/>
</svg>`;
}

INITIAL_ROCKS.forEach((r, i) => {
  writeFileSync(`public/rocks/rock-${r.id}.svg`, svg(TONES[i], r.id, `Muestra de ${r.name}`));
});
const defaults = { ignea: "#6b5b55", sedimentaria: "#c9a36a", metamorfica: "#7f8f88" };
Object.entries(defaults).forEach(([k, tone], i) => {
  writeFileSync(`public/rocks/default-${k}.svg`, svg(tone, 90 + i, `Roca ${k} sin imagen`));
});
console.log("Imagenes generadas en public/rocks");
