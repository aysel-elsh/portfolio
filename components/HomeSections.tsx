import Link from "next/link";
import { now, nowIcons, ocean, orgs } from "@/content/now";
import { awards, bench, life, projects, roles, stats, talks, type Project } from "@/content/showcase";
import { MonitorSheet, NeuroSheet, PbitSheet, TeleopSheet, TideNetSheet } from "@/components/Diagrams";

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <path d="M4 12h13M13 6l6 6-6 6" />
  </svg>
);

/* ---------- Drawn pictures for projects without photos ---------- */
export function Motif({ kind }: { kind: "teleop" | "pbits" | "neuro" | "swim" }) {
  if (kind === "pbits")
    return (
      <svg viewBox="0 0 340 255" className="motif" data-pbits="" aria-hidden="true">
        {Array.from({ length: 54 }, (_, i) => (
          <rect key={i} x={32 + (i % 9) * 32} y={30 + Math.floor(i / 9) * 32} width="24" height="24" rx="6" className={i % 3 === 0 ? "on" : undefined} />
        ))}
      </svg>
    );
  if (kind === "teleop")
    return (
      <svg viewBox="0 0 340 255" className="motif" aria-hidden="true">
        <g fill="none" stroke="#f4efe4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="40" y="70" width="110" height="56" rx="24" />
          <circle cx="72" cy="98" r="12" />
          <circle cx="118" cy="98" r="12" />
          <path d="M150 98 C200 98 190 170 236 170" strokeDasharray="6 7" stroke="#f2b84b" />
          <rect x="226" y="150" width="78" height="40" rx="10" />
          <path d="M232 190 v14 M298 190 v14 M246 150 v-12 h34 v12" />
          <path d="M0 222 C40 210 60 234 100 222 S160 210 200 222 S260 234 300 222 S340 214 340 214" stroke="#63a9ec" />
        </g>
      </svg>
    );
  if (kind === "neuro")
    return (
      <svg viewBox="0 0 340 255" className="motif" aria-hidden="true">
        <path
          d="M110 70 C70 70 60 120 80 140 C60 170 100 200 130 185 C150 210 200 205 210 180 C250 190 280 150 258 125 C280 95 250 60 215 70 C200 45 140 45 110 70 Z"
          fill="none" stroke="#f4efe4" strokeWidth="3"
        />
        {Array.from({ length: 22 }, (_, i) => (
          <circle key={i} cx={100 + ((i * 47) % 160)} cy={80 + ((i * 31) % 100)} r={4 + (i % 3)} fill="#c38be0" opacity={1 - i / 26} />
        ))}
      </svg>
    );
  // Swimming: a pool drawn top-down like the other drawing sheets.
  return (
    <div className="light-sheet">
      <svg viewBox="0 0 340 255" className="motif swim-dwg" aria-hidden="true">
        <rect x="22" y="26" width="296" height="168" fill="#e6f1f6" stroke="#121316" strokeWidth="1.6" />
        {[1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <path d={`M22 ${26 + i * 28} H318`} stroke="#0f4c81" strokeWidth="1.4" strokeDasharray="3 3" />
          </g>
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <path d={`M44 ${40 + i * 28} H296`} stroke="#121316" strokeWidth="1" opacity=".35" />
            <path d={`M296 ${33 + i * 28} V${47 + i * 28}`} stroke="#121316" strokeWidth="1" opacity=".35" />
            <rect x="8" y={33 + i * 28} width="14" height="14" fill="#f8f7f4" stroke="#121316" strokeWidth="1.2" />
          </g>
        ))}
        <path d="M60 124 C95 114 120 134 155 124 S215 114 250 124" fill="none" stroke="#c27a2c" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="250" cy="124" r="5" fill="#c27a2c" />
        <text x="15" y="128" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9" fill="#121316">4</text>
        <path d="M22 212 H318 M22 207 V217 M318 207 V217" stroke="#0f4c81" strokeWidth="1.2" />
        <text x="170" y="230" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fill="#0f4c81">25 yd</text>
        <text x="300" y="20" textAnchor="end" fontFamily="var(--font-mono)" fontSize="10" fill="#52565e">LANE 4</text>
      </svg>
    </div>
  );
}

type MediaProps = {
  img?: string; pos?: string; motif?: Project["motif"] | "swim"; title: string;
  collage?: Project["collage"]; sheet?: Project["sheet"];
};
function Media({ p, eager }: { p: MediaProps; eager?: boolean }) {
  if (p.collage)
    return (
      <div className="pcol">
        {p.collage.map((c, i) =>
          c.sheet ? (
            <div key={i} className={`light-sheet pcol-tile${i === 0 ? " big" : ""}`}>
              {c.sheet === "tidenet" ? <TideNetSheet /> : <MonitorSheet />}
            </div>
          ) : c.label || c.logo ? (
            <div key={i} className={`pcol-name${i === 0 ? " big" : ""}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {c.logo ? <img src={c.logo} alt={c.label ?? ""} /> : <span className="font-serif">{c.label}</span>}
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={c.src} alt="" style={{ objectPosition: c.pos }} className={i === 0 ? "big" : undefined} loading={eager ? undefined : "lazy"} />
          ),
        )}
      </div>
    );
  if (p.sheet)
    return (
      <div className="light-sheet">
        {p.sheet === "teleop" ? <TeleopSheet /> : p.sheet === "pbits" ? <PbitSheet /> : <NeuroSheet />}
      </div>
    );
  if (p.img)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={p.img} alt="" style={{ objectPosition: p.pos }} loading={eager ? undefined : "lazy"} />;
  return p.motif ? <Motif kind={p.motif} /> : null;
}

/* ---------- Now: two scrolling rows ---------- */
function TickIcon({ kind }: { kind: "bolt" | "heart" | "book" | "chip" | "music" }) {
  const d = {
    bolt: "M13 2 4 14h7l-1 8 9-12h-7z",
    heart: "M3 12h4l2-5 4 10 2-5h6",
    book: "M4 5a2 2 0 012-2h6v18H6a2 2 0 01-2-2zM12 3h6a2 2 0 012 2v14a2 2 0 01-2 2h-6",
    chip: "M8 8h8v8H8zM4 10h4M4 14h4M16 10h4M16 14h4M10 4v4M14 4v4M10 16v4M14 16v4",
    music: "M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM20 16a3 3 0 11-6 0 3 3 0 016 0z",
  }[kind];
  return (
    <svg viewBox="0 0 24 24" className="tk-ic" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export function Ticker() {
  const items = [
    ...now.rows.map((r) => ({ key: r.key, label: r.label, text: r.text })),
    { key: "listening", label: now.listening.label, text: `“${now.listening.track}” by ${now.listening.artist}` },
  ];
  const row = items.map((it) => (
    <span key={it.key} className="tk-item">
      <TickIcon kind={nowIcons[it.key] ?? "chip"} />
      <b>{it.label}</b>
      {it.text}
    </span>
  ));
  const orgRow = orgs.map((o) => (
    <span key={o.name} className="tk-org">
      {o.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={o.logo} alt={o.name} />
      ) : (
        o.name
      )}
      <i aria-hidden className="tk-via" />
    </span>
  ));
  return (
    <section aria-label="What I'm working on now" className="tk" data-ticker="">
      <div className="tk-track">
        <div className="tk-run">{row}</div>
        <div className="tk-run" aria-hidden="true">{row}</div>
      </div>
      <div className="tk-track tk-rev" aria-label="Organizations I work with">
        <div className="tk-run">{orgRow}</div>
        <div className="tk-run" aria-hidden="true">{orgRow}</div>
      </div>
      <p className="sr-only">Updated {now.updated}. Tap to pause.</p>
    </section>
  );
}

function Head({ title, kick, children }: { title: string; kick: string; children?: React.ReactNode }) {
  return (
    <div className="hs-head">
      <div>
        <h2 className="hs-title font-serif">{title}</h2>
        <p className="hs-kick">{kick}</p>
      </div>
      {children}
    </div>
  );
}

/* ---------- Projects: swipe carousel + pop-up details ---------- */
export function Projects() {
  return (
    <section id="projects" className="hs" data-carousel="">
      <Head title="Things I've built" kick="Swipe through, then tap a card to open it.">
        <div className="car-arrows">
          <button type="button" className="car-arrow" data-dir="-1" aria-label="Previous project">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" className="car-arrow" data-dir="1" aria-label="Next project">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </Head>
      <div className="car-track" data-track="">
        {projects.map((p, i) => (
          <article key={p.key} className="car-card" style={{ ["--c" as string]: p.color }}>
            <div className="car-media">
              <Media p={p} eager={i < 2} />
            </div>
            <div className="car-body">
              <span className="tag-chip">{p.chip}</span>
              <h3 className="font-serif">{p.title}</h3>
              <p>{p.sub}</p>
              <button type="button" className="car-open" data-open-modal={`m-${p.key}`}>
                Open <Arrow />
              </button>
            </div>
          </article>
        ))}
      </div>
      <div className="car-progress" aria-hidden="true">
        <i data-progress="" />
      </div>

      {projects.map((p) => (
        <div key={p.key} id={`m-${p.key}`} className="modal" role="dialog" aria-modal="true" aria-label={p.title} hidden>
          <div className="modal-card" style={{ ["--c" as string]: p.color }}>
            <button type="button" className="modal-x" data-close-modal="" aria-label="Close">
              ×
            </button>
            <div className="modal-media">
              <Media p={p} />
            </div>
            <div className="modal-body">
              <span className="tag-chip">{p.chip}</span>
              <h3 className="font-serif">{p.title}</h3>
              <p>{p.long}</p>
              <ul className="modal-facts">
                {p.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link href={p.href} className="pill-solid">
                Read the full story <Arrow />
              </Link>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

/* ---------- Receipts: counters and flip cards ---------- */
export function Receipts() {
  return (
    <section id="achievements" className="hs hs-alt" data-flips="">
      <Head title="The receipts" kick="Measurements from my own hardware first, then the recognition. Flip the cards for the story behind each one." />
      <h3 className="rc-sub meta">Bench readouts</h3>
      <div className="readouts">
        <div className="readout ro-wide" style={{ ["--rc" as string]: "#e08f3c" }}>
          <div className="ro-top">
            <span>{bench.thermovolt.title}</span>
            <i aria-hidden="true" />
          </div>
          <div className="ro-three">
            {bench.thermovolt.values.map((v) => (
              <div key={v.unit} style={{ ["--rc" as string]: v.color }}>
                <p className="ro-val">
                  <b data-count-dec={v.value}>{v.value}</b>
                  <span>{v.unit}</span>
                </p>
                <p className="ro-label">{v.label}</p>
              </div>
            ))}
          </div>
          <p className="ro-src">{bench.thermovolt.src}</p>
        </div>
        <div className="readout" style={{ ["--rc" as string]: bench.tegkit.color }}>
          <div className="ro-top">
            <span>{bench.tegkit.title}</span>
            <i aria-hidden="true" />
          </div>
          <p className="ro-val">
            <b data-count-dec={bench.tegkit.value}>{bench.tegkit.value}</b>
            <span>{bench.tegkit.unit}</span>
          </p>
          <p className="ro-label">{bench.tegkit.label}</p>
          <p className="ro-src">{bench.tegkit.src}</p>
        </div>
      </div>
      <h3 className="rc-sub meta">Recognition</h3>
      <div className="stats">
        {stats.map((s) => (
          <div key={s.big} className="readout stat-glow" style={{ ["--rc" as string]: s.color }}>
            <div className="ro-top">
              <span />
              <i aria-hidden="true" />
            </div>
            <p className="ro-val">
              <b>{s.big}</b>
            </p>
            <p className="ro-label">{s.text}</p>
          </div>
        ))}
      </div>
      <div className="flips">
        {awards.map((a) => (
          <button key={a.title} type="button" className="flip" aria-pressed="false" aria-label={`${a.title}. ${a.text}`}>
            <span className="flip-in">
              <span className="face front">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={a.img} alt="" loading="lazy" className={a.contain ? "contain" : undefined} style={{ objectPosition: a.pos }} />
                <span className="cap">
                  <span className="font-serif">{a.title}</span>
                  <em>{a.year}</em>
                </span>
              </span>
              <span className="face back" style={{ background: a.color }}>
                <span className="font-serif back-t">{a.title}</span>
                <span className="back-p">{a.text}</span>
                <em>{a.year}</em>
              </span>
            </span>
          </button>
        ))}
      </div>
      <div className="hs-foot">
        <p className="meta">Tap a card to flip it.</p>
        <Link href="/recognition/" className="more-link">
          All press and awards <Arrow />
        </Link>
      </div>
    </section>
  );
}

/* ---------- Talks ---------- */
export function Talks() {
  return (
    <section id="talks" className="hs">
      <Head title="On stage" kick="Taking the work from the bench to the stage." />
      <ol className="talks">
        {talks.map((t) => (
          <li key={t.title} className="talk">
            <span className="mic" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0014 0M12 18v3" /></svg>
            </span>
            <div>
              <p className="meta talk-date">{t.date}</p>
              <h3 className="font-serif">{t.title}</h3>
              <p className="talk-sub">{t.sub}</p>
              <p className="talk-text">{t.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- Community: hours bar ---------- */
export function Hours() {
  return (
    <section id="leadership" className="hs hs-alt" data-hours="">
      <Head title="Hours that count" kick="Community work across Palm Beach County. Tap a slice of the bar." />
      <div className="hours-big font-serif">
        <span data-count="1005">1,005</span>+
      </div>
      <p className="meta">community hours</p>
      <div className="hbar" role="tablist" aria-label="Community roles">
        {roles.map((r, i) => (
          <button key={r.name} type="button" role="tab" aria-selected={i === 0} aria-controls={`role-${i}`} className={`hseg${i === 0 ? " on" : ""}`} style={{ flexGrow: r.hours, background: r.color }}>
            <span>{r.label}</span>
            <span>{r.short}</span>
          </button>
        ))}
      </div>
      {roles.map((r, i) => (
        <div key={r.name} id={`role-${i}`} role="tabpanel" className="role" hidden={i !== 0}>
          {r.img ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={r.img} alt="" loading="lazy" style={{ objectPosition: r.pos }} />
          ) : (
            <div className="role-ph font-serif" style={{ background: r.color }}>
              {r.label}
            </div>
          )}
          <div>
            <h3 className="font-serif">{r.name}</h3>
            <p>{r.text}</p>
            <span className="tag-chip" style={{ background: r.color }}>
              {r.role}
            </span>
          </div>
        </div>
      ))}
      <div className="hs-foot">
        <span />
        <Link href="/community/" className="more-link">
          Leadership and community <Arrow />
        </Link>
      </div>
    </section>
  );
}

/* ---------- Ocean band with a switchable oscilloscope ---------- */
export function OceanScope() {
  const waves = [
    { name: "Square", note: "digital logic", color: "#e08f3c" },
    { name: "Sawtooth", note: "sweep", color: "#f2b84b" },
    { name: "Triangle", note: "ramp", color: "#4cc0b3" },
    { name: "Sine", note: "ocean swell", color: "#f4efe4" },
  ];
  return (
    <section aria-label="Where I'm from" className="ocean" data-scope="">
      <div className="ocean-row meta">
        <span>{ocean.place}</span>
        <span>{ocean.coords}</span>
      </div>
      <p className="ocean-line font-serif">{ocean.line}</p>
      <svg viewBox="0 0 520 64" preserveAspectRatio="none" aria-hidden="true" className="scope-svg">
        <path data-sig="" className="scope-sig" />
      </svg>
      <div className="scope-chs" role="group" aria-label="Wave type">
        {waves.map((w, i) => (
          <button key={w.name} type="button" className={`scope-ch${i === 3 ? " on" : ""}`} data-wave={w.name} data-color={w.color} aria-pressed={i === 3}>
            <b>CH{i + 1}</b>
            <span>{w.name}</span>
            <small>{w.note}</small>
          </button>
        ))}
      </div>
      <ul className="ocean-links">
        {ocean.links.map((l) => (
          <li key={l.label}>
            <Link href={l.href}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Outside the lab ---------- */
export function Life() {
  return (
    <section id="life" className="hs">
      <Head title="Outside the lab" kick="The rest of me." />
      <div className="life">
        {life.map((l) => (
          <article key={l.title} className="car-card life-card" style={{ ["--c" as string]: l.color }}>
            <div className="car-media">
              <Media p={l} />
            </div>
            <div className="car-body">
              <h3 className="font-serif">{l.title}</h3>
              <p>{l.sub}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
