import { TextLink } from "@/components/ui";

/** A glass cartridge fuse with the element burnt through. */
function BlownFuse() {
  return (
    <svg viewBox="0 0 420 140" className="fuse" role="img" aria-label="A blown cartridge fuse, labelled F1">
      {/* leads */}
      <path d="M0 70 H62 M358 70 H420" stroke="#121316" strokeWidth="2" />
      <circle cx="6" cy="70" r="5" fill="#c9962f" />
      <circle cx="414" cy="70" r="5" fill="#c9962f" />
      {/* end caps */}
      <rect x="62" y="40" width="58" height="60" rx="6" fill="#c27a2c" />
      <rect x="300" y="40" width="58" height="60" rx="6" fill="#c27a2c" />
      <path d="M74 40 V100 M86 40 V100 M334 40 V100 M346 40 V100" stroke="#a5641f" strokeWidth="1.2" />
      {/* glass */}
      <rect x="120" y="46" width="180" height="48" fill="#e6edf4" stroke="#121316" strokeWidth="1.5" />
      <path d="M128 54 H292" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      {/* element, burnt through in the middle */}
      <path d="M120 70 H196 l6 -5 l4 6" fill="none" stroke="#52565e" strokeWidth="2" strokeLinejoin="round" />
      <path d="M300 70 H226 l-6 4 l-3 -5" fill="none" stroke="#52565e" strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="211" cy="72" rx="14" ry="9" fill="#52565e" opacity="0.18" />
      <path d="M204 60 l3 -7 M213 58 l1 -9 M220 61 l5 -6" stroke="#b23a48" strokeWidth="1.6" strokeLinecap="round" />
      {/* silkscreen */}
      <text x="210" y="124" textAnchor="middle" fontFamily="B612 Mono, monospace" fontSize="12" fill="#52565e">
        F1  404 mA  OPEN
      </text>
    </svg>
  );
}

export default function NotFound() {
  return (
    <>
      <p className="meta">Error 404</p>
      <h1 className="mt-3 font-serif text-[44px] font-[700] leading-[1.02] tracking-[-0.015em] sm:text-[56px]">
        This page blew a fuse.
      </h1>
      <p className="mt-4 max-w-[34rem] text-[17px] leading-[1.7] text-muted">
        The address you followed doesn&apos;t connect to anything on this site. It may have moved, or the link has a typo.
      </p>
      <div className="mt-10">
        <BlownFuse />
      </div>
      <p className="mt-10 text-[16px]">
        Try the <TextLink href="/">home page</TextLink>, the <TextLink href="/work/">work index</TextLink> or{" "}
        <TextLink href="/contact/">get in touch</TextLink>.
      </p>
    </>
  );
}
