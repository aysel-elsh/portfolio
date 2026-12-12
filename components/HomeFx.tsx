"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { attachHome } from "@/lib/homeFx";

/** Wires up the carousel, pop-ups, flip cards, accordion, hours bar and scope. */
export default function HomeFx({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? attachHome(ref.current) : undefined), []);
  return (
    <div ref={ref} className="home-fx">
      {children}
    </div>
  );
}
