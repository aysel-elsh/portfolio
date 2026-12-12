/**
 * The "Now" log on the home page. Edit these lines whenever things change,
 * and bump `updated`. Keep each line short and in your own words.
 */
export const now = {
  updated: "December 2026",
  rows: [
    {
      key: "building",
      label: "Building",
      net: "u",
      text: "ThermoVolt Marine, plus probabilistic-computing power benchmarks on a Raspberry Pi.",
    },
    {
      key: "bench",
      label: "At the bench",
      net: "d",
      text: "Medical device hardware at Aventusoft, back since August.",
    },
    {
      key: "studying",
      label: "Studying",
      net: "q",
      text: "Fall finals in electronics, signals and electrical machines.",
    },
    {
      key: "next",
      label: "Next up",
      net: "s",
      text: "Computer architecture and digital systems.",
    },
  ],
  listening: {
    label: "On repeat",
    track: "The Riddle",
    artist: "Gigi D'Agostino",
    text: "Eurodance has been my thing since I was a kid.",
  },
};

/**
 * Second ticker row: places and programs I work with. To show a real logo,
 * put the file in /public/images/logos/ and set `logo` (e.g. "/images/logos/fau.png").
 */
export const orgs: { name: string; logo?: string }[] = [
  { name: "Florida Atlantic University" },
  { name: "FAU Tech Runway" },
  { name: "Aventusoft" },
  { name: "Speak Up for Kids" },
  { name: "Teen Coalition in Action" },
  { name: "HOSA" },
  { name: "Stockholm Junior Water Prize" },
  { name: "Ocean Exchange" },
  { name: "Project Green Schools" },
  { name: "Palm Beach Illustrated" },
];

/** Icons for the "now" row, by row key. */
export const nowIcons: Record<string, "bolt" | "heart" | "book" | "chip" | "music"> = {
  building: "bolt",
  bench: "heart",
  studying: "book",
  next: "chip",
  listening: "music",
};

/** The ocean band. Coordinates are Boca Raton, Florida. */
export const ocean = {
  place: "Boca Raton, Florida",
  coords: "26.37° N, 80.10° W",
  line: "I live on Florida's Atlantic coast and I've been swimming since I was three. A lot of my work ends up in the water.",
  links: [
    { label: "ThermoVolt Marine", href: "/work/thermovolt-marine/" },
    { label: "Underwater robotics", href: "/work/underwater-teleoperation/" },
    { label: "Water research", href: "/recognition/" },
  ],
};
