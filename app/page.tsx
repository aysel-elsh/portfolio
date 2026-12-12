import { profile } from "@/content/profile";
import TraceName from "@/components/TraceName";
import Clock from "@/components/Clock";
import { ChipGlyph } from "@/components/Glyphs";
import Link from "next/link";
import { TextLink } from "@/components/ui";

const TextPill = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} className="pill-line">
    {children}
  </Link>
);
import HomeFx from "@/components/HomeFx";
import { Hours, Life, OceanScope, Projects, Receipts, Talks, Ticker } from "@/components/HomeSections";

export default function Home() {
  return (
    <>
      <header className="pb-12">
        <h1 className="sr-only">{profile.name}</h1>
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <p className="meta">
            Boca Raton, FL&nbsp;&nbsp;<Clock /> ET
          </p>
          <p className="meta">Class of 2027 / FAU</p>
        </div>
        <TraceName />
        <p className="mt-8 font-serif text-[26px] leading-[1.25] tracking-[-0.01em] sm:text-[30px]">
          I build <ChipGlyph /> hardware for cleaner oceans and better health.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a href="#projects" className="pill-solid">
            See what I&apos;ve built
          </a>
          <TextPill href="/cv/">My CV</TextPill>
          <span className="ml-1 flex gap-5 text-[15px]">
            {profile.linkedin && <TextLink href={profile.linkedin}>LinkedIn</TextLink>}
            <TextLink href={`mailto:${profile.email}`}>Email</TextLink>
          </span>
        </div>
      </header>

      <section aria-labelledby="hi" className="border-t border-ink py-10 sm:py-12">
        <h2 id="hi" className="max-w-[44rem] font-serif text-[28px] font-[650] leading-[1.15] tracking-[-0.01em] sm:text-[34px]">
          Hi, I'm Aysel. I study electrical engineering and build things for the ocean, for patients and for my community.
        </h2>
        <p className="mt-5 max-w-[38rem] text-[17px] leading-[1.7]">
          At Florida Atlantic University, I work across energy hardware, embedded systems and medical devices. I founded
          ThermoVolt Marine, have done research in two FAU labs, and lead youth programs in Palm Beach County. Here&apos;s
          all of it, in one place.
        </p>
      </section>

      <HomeFx>
        <Ticker />
        <nav aria-label="On this page" className="toc">
          {[
            ["projects", "Things I've built"],
            ["achievements", "The receipts"],
            ["talks", "On stage"],
            ["leadership", "Hours that count"],
            ["life", "Outside the lab"],
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <Projects />
        <Receipts />
        <Talks />
        <Hours />
        <OceanScope />
        <Life />
      </HomeFx>
    </>
  );
}
