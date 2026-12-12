/**
 * Behaviour for the interactive home page, as plain DOM so the single-file
 * preview can reuse it. Returns a cleanup function.
 */
export function attachHome(root: HTMLElement): () => void {
  const off: Array<() => void> = [];
  const on = <K extends keyof HTMLElementEventMap>(el: EventTarget, ev: K | string, fn: (e: any) => void, opts?: AddEventListenerOptions) => {
    el.addEventListener(ev, fn, opts);
    off.push(() => el.removeEventListener(ev, fn, opts));
  };
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Ticker: tap to pause.
  root.querySelectorAll<HTMLElement>("[data-ticker]").forEach((t) => on(t, "click", () => t.classList.toggle("paused")));

  // Carousel: arrows, progress, mouse drag.
  root.querySelectorAll<HTMLElement>("[data-carousel]").forEach((c) => {
    const track = c.querySelector<HTMLElement>("[data-track]");
    const bar = c.querySelector<HTMLElement>("[data-progress]");
    if (!track) return;
    const upd = () => {
      const max = track.scrollWidth - track.clientWidth;
      if (bar) bar.style.width = `${18 + 82 * (max > 0 ? track.scrollLeft / max : 0)}%`;
    };
    on(track, "scroll", upd, { passive: true });
    upd();
    c.querySelectorAll<HTMLElement>("[data-dir]").forEach((b) =>
      on(b, "click", () => {
        const card = track.querySelector<HTMLElement>(".car-card");
        track.scrollBy({ left: Number(b.dataset.dir) * ((card?.offsetWidth ?? 300) + 16), behavior: reduce ? "auto" : "smooth" });
      }),
    );
    let x0: number | null = null, s0 = 0, moved = false;
    on(track, "pointerdown", (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x0 = e.clientX; s0 = track.scrollLeft; moved = false;
    });
    on(window, "pointermove", (e: PointerEvent) => {
      if (x0 === null) return;
      const d = e.clientX - x0;
      if (Math.abs(d) > 5) { moved = true; track.classList.add("drag"); }
      track.scrollLeft = s0 - d;
    });
    on(window, "pointerup", () => { if (x0 === null) return; x0 = null; track.classList.remove("drag"); });
    on(track, "click", (e: Event) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, { capture: true });
  });

  // Pop-ups.
  let lastFocus: HTMLElement | null = null;
  const close = () => {
    root.querySelectorAll<HTMLElement>(".modal:not([hidden])").forEach((m) => { m.classList.remove("open"); m.hidden = true; });
    document.body.style.overflow = "";
    lastFocus?.focus();
  };
  root.querySelectorAll<HTMLElement>("[data-open-modal]").forEach((b) =>
    on(b, "click", () => {
      const m = document.getElementById(b.dataset.openModal!);
      if (!m) return;
      lastFocus = b;
      m.hidden = false;
      requestAnimationFrame(() => m.classList.add("open"));
      document.body.style.overflow = "hidden";
      m.querySelector<HTMLElement>("[data-close-modal]")?.focus();
    }),
  );
  root.querySelectorAll<HTMLElement>(".modal").forEach((m) =>
    on(m, "click", (e: Event) => {
      const t = e.target as HTMLElement;
      if (t === m || t.closest("[data-close-modal]")) close();
    }),
  );
  on(window, "keydown", (e: KeyboardEvent) => { if (e.key === "Escape") close(); });

  // Random p-bits that re-sample on a timer or a tap.
  const sample = (svg: Element) => svg.querySelectorAll("rect").forEach((r) => r.classList.toggle("on", Math.random() > 0.5));
  root.querySelectorAll("[data-pbits]").forEach((svg) => on(svg.closest(".car-media, .modal-media") ?? svg, "click", () => sample(svg)));
  if (!reduce) {
    const id = window.setInterval(() => root.querySelectorAll("[data-pbits]").forEach(sample), 1400);
    off.push(() => clearInterval(id));
  }

  // Flip cards.
  root.querySelectorAll<HTMLElement>(".flip").forEach((f) =>
    on(f, "click", () => {
      const v = !f.classList.contains("on");
      f.classList.toggle("on", v);
      f.setAttribute("aria-pressed", String(v));
    }),
  );

  // Accordion.
  root.querySelectorAll<HTMLElement>(".acc-btn").forEach((b) =>
    on(b, "click", () => {
      const it = b.parentElement!;
      const v = !it.classList.contains("on");
      it.classList.toggle("on", v);
      b.setAttribute("aria-expanded", String(v));
    }),
  );

  // Hours bar tabs.
  root.querySelectorAll<HTMLElement>("[data-hours]").forEach((h) => {
    const segs = [...h.querySelectorAll<HTMLElement>(".hseg")];
    segs.forEach((s, i) =>
      on(s, "click", () => {
        segs.forEach((x, j) => { x.classList.toggle("on", i === j); x.setAttribute("aria-selected", String(i === j)); });
        h.querySelectorAll<HTMLElement>(".role").forEach((r, j) => (r.hidden = i !== j));
      }),
    );
  });

  // Count-up numbers when they scroll into view.
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target as HTMLElement;
        io.unobserve(el);
        const end = Number(el.dataset.count);
        if (reduce || !end) return;
        const t0 = performance.now();
        const step = (t: number) => {
          const k = Math.min(1, (t - t0) / 1200);
          el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))).toLocaleString("en-US");
          if (k < 1) requestAnimationFrame(step);
        };
        el.textContent = "0";
        requestAnimationFrame(step);
      }),
    { threshold: 0.4 },
  );
  root.querySelectorAll("[data-count]").forEach((el) => io.observe(el));

  // Readouts settle on their value like a meter: decimals kept.
  const io2 = new IntersectionObserver(
    (es) =>
      es.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target as HTMLElement;
        io2.unobserve(el);
        const raw = el.dataset.countDec ?? "";
        const end = Number(raw);
        const dp = (raw.split(".")[1] ?? "").length;
        if (reduce || !end) return;
        const t0 = performance.now();
        const step = (t: number) => {
          const k = Math.min(1, (t - t0) / 1100);
          const jitter = k < 1 ? (Math.random() - 0.5) * end * 0.04 * (1 - k) : 0;
          el.textContent = (end * (1 - Math.pow(1 - k, 3)) + jitter).toFixed(dp);
          if (k < 1) requestAnimationFrame(step);
          else el.textContent = raw;
        };
        requestAnimationFrame(step);
      }),
    { threshold: 0.5 },
  );
  root.querySelectorAll("[data-count-dec]").forEach((el) => io2.observe(el));
  off.push(() => io2.disconnect());
  off.push(() => io.disconnect());

  // Oscilloscope.
  root.querySelectorAll<HTMLElement>("[data-scope]").forEach((sc) => {
    const path = sc.querySelector<SVGPathElement>("[data-sig]");
    if (!path) return;
    const LO = 52, HI = 12;
    const fns: Record<string, (x: number) => number> = {
      Square: (x) => (Math.floor(x / 26) % 2 ? HI : LO),
      Sawtooth: (x) => LO - ((x % 40) / 40) * (LO - HI),
      Triangle: (x) => { const t = (x % 52) / 52; return LO - (t < 0.5 ? t * 2 : 2 - t * 2) * (LO - HI); },
      Sine: (x) => (LO + HI) / 2 + ((LO - HI) / 2) * Math.cos((x / 65) * Math.PI * 2),
    };
    let cur = "Sine", color = "#f4efe4", phase = 0, raf = 0;
    const draw = () => {
      let d = "";
      for (let x = 0; x <= 520; x += 2) d += `${x ? "L" : "M"}${x} ${fns[cur](x + phase).toFixed(1)}`;
      path.setAttribute("d", d);
      path.style.stroke = color;
    };
    const btns = [...sc.querySelectorAll<HTMLElement>("[data-wave]")];
    btns.forEach((b) =>
      on(b, "click", () => {
        cur = b.dataset.wave!; color = b.dataset.color!;
        btns.forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", String(x === b)); });
        draw();
      }),
    );
    draw();
    if (!reduce) {
      const loop = () => { phase += 0.6; draw(); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
      off.push(() => cancelAnimationFrame(raf));
    }
  });

  return () => off.forEach((f) => f());
}
