import Link from "next/link";
import { ocean } from "@/content/now";

/**
 * One signal that changes shape as it runs: square, sawtooth, triangle, then a
 * sine that keeps going as an ocean swell. Each stretch is labelled like a scope trace.
 */
const HI = 12, LO = 40;
const WAVES = [
  { name: "Square", note: "digital logic" },
  { name: "Sawtooth", note: "sweep" },
  { name: "Triangle", note: "ramp" },
  { name: "Sine", note: "ocean swell" },
];

function signalPath() {
  const p: string[] = [`M0 ${LO}`];
  // Square, 0–130
  for (let x = 0; x < 130; x += 52) p.push(`H${x + 13} V${HI} H${x + 39} V${LO}`);
  p.push("H130");
  // Sawtooth, 130–260
  for (let x = 130; x < 260; x += 32.5) p.push(`L${x + 32.5} ${HI} V${LO}`);
  // Triangle, 260–390
  for (let x = 260; x < 390; x += 32.5) p.push(`L${x + 16.25} ${HI} L${x + 32.5} ${LO}`);
  // Sine, 390 onward (runs past the edge)
  for (let x = 390; x < 660; x += 65)
    p.push(`C${x + 18} ${LO} ${x + 14.5} ${HI} ${x + 32.5} ${HI} C${x + 50.5} ${HI} ${x + 47} ${LO} ${x + 65} ${LO}`);
  return p.join(" ");
}

function SignalToSwell() {
  return (
    <div className="ob-scope">
      <svg viewBox="0 0 520 52" preserveAspectRatio="none" aria-hidden="true" className="ob-wave">
        <defs>
          <linearGradient id="ob-grad" x1="0" x2="520" y1="0" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#c27a2c" />
            <stop offset="0.5" stopColor="#c9962f" />
            <stop offset="0.75" stopColor="#f8f7f4" />
            <stop offset="1" stopColor="#f8f7f4" />
          </linearGradient>
        </defs>
        {[130, 260, 390].map((x) => (
          <path key={x} d={`M${x} 2 V50`} className="ob-div" />
        ))}
        <path d={signalPath()} className="ob-line" />
      </svg>
      <ol className="ob-labels" aria-label="Wave types, left to right">
        {WAVES.map((w, i) => (
          <li key={w.name}>
            <span className="ob-ch">CH{i + 1}</span> {w.name}
            <span className="ob-note">{w.note}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function OceanBand() {
  return (
    <section aria-label="Where I'm from" className="ob">
      <div className="ob-top">
        <p className="ob-meta">{ocean.place}</p>
        <p className="ob-meta">{ocean.coords}</p>
      </div>
      <p className="ob-line-text font-serif">{ocean.line}</p>
      <SignalToSwell />
      <ul className="ob-links">
        {ocean.links.map((l) => (
          <li key={l.href + l.label}>
            <Link href={l.href}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
