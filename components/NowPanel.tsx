import { now } from "@/content/now";

/** A short bench log of what I'm on right now. */
export default function NowPanel() {
  const l = now.listening;
  return (
    <section aria-labelledby="now-h" className="now">
      <div className="now-head">
        <h2 id="now-h" className="font-serif text-[22px] font-[680] leading-none">
          Now
        </h2>
        <p className="meta">Updated {now.updated}</p>
      </div>
      <dl className="now-list">
        {now.rows.map((r) => (
          <div key={r.key} className={`now-row net-${r.net}`}>
            <dt>
              <span aria-hidden className="now-dot" />
              {r.label}
            </dt>
            <dd>{r.text}</dd>
          </div>
        ))}
        <div className="now-row now-music">
          <dt>
            <span aria-hidden className="eq">
              <i />
              <i />
              <i />
              <i />
            </span>
            {l.label}
          </dt>
          <dd>
            <span className="font-serif text-[19px] font-[650] leading-tight">&ldquo;{l.track}&rdquo;</span>{" "}
            <span className="text-muted">by {l.artist}.</span> {l.text}
          </dd>
        </div>
      </dl>
    </section>
  );
}
