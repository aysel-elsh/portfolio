/**
 * Content for the interactive home page. Photos live in /public/images/home.
 * `pos` is the photo's focal point (CSS object-position), so faces stay in frame.
 */

export type Project = {
  key: string;
  color: string;
  chip: string;
  title: string;
  sub: string;
  long: string;
  facts: string[];
  img?: string;
  pos?: string;
  motif?: "teleop" | "pbits" | "neuro";
  /** Three tiles: the first is the big one. A tile is a photo, a drawing, or a name. */
  collage?: { src?: string; pos?: string; sheet?: "monitor" | "tidenet"; label?: string; logo?: string }[];
  /** A technical drawing sheet instead of a photo. */
  sheet?: "teleop" | "pbits" | "neuro";
  href: string;
};

export const projects: Project[] = [
  {
    key: "thermovolt",
    color: "#e08f3c",
    chip: "Founder",
    title: "ThermoVolt Marine",
    sub: "Turns boat-engine waste heat into electricity and cooler discharge water.",
    long: "My marine cleantech startup. Thermoelectric modules sit on a boat engine's raw-water cooling circuit and harvest heat that would otherwise be dumped into the ocean.",
    facts: [
      "Provisional patent filed with the USPTO",
      "$100k in funding and resources through FAU Tech Runway",
      "Top Sustainability Innovation Award, Florida State Science and Engineering Fair",
    ],
    collage: [
      { src: "/images/home/thermovolt-pitch.jpg", pos: "50% 18%" },
      { src: "/images/home/science-fair.jpg", pos: "22% 35%" },
      { src: "/images/home/climate-1.jpg", pos: "50% 22%" },
    ],
    href: "/work/thermovolt-marine/",
  },
  {
    key: "aventusoft",
    color: "#f2765f",
    chip: "Aventusoft",
    title: "Medical device hardware",
    sub: "Boards and a wireless charger for a wearable heart monitor.",
    long: "Hardware for a miniature heart-tracking wearable: PCBs taken from schematic through soldering and testing, plus the wireless charger.",
    facts: ["Designed, soldered and tested boards", "Led the wireless charger design", "Back on the team since August 2026"],
    collage: [
      { sheet: "monitor" },
      { src: "/images/home/soldering.jpg", pos: "50% 55%" },
      { label: "Aventusoft", logo: "https://aventusoft.com/wp-content/uploads/2023/01/Aventusoft-logo-color-72.png" },
    ],
    href: "/work/aventusoft/",
  },
  {
    key: "water",
    color: "#4cc0b3",
    chip: "SJWP",
    title: "Water solutions research",
    sub: "Stormwater flooding and water-quality solutions.",
    long: "Research on stormwater flooding and water quality, including TideNet: boats powered by ThermoVolt carry their own flood sensors.",
    facts: [
      "Third in Florida, Stockholm Junior Water Prize",
      "Invited to publish in the Florida Water Resources Journal",
      "Guy Harvey Conservation Scholar finalist, Ocean Exchange",
    ],
    collage: [
      { src: "/images/home/climate-2.jpg", pos: "47% 40%" },
      { src: "/images/home/tidenet-booth.jpg", pos: "40% 22%" },
      { sheet: "tidenet" },
    ],
    href: "/recognition/",
  },
  {
    key: "teleop",
    color: "#63a9ec",
    chip: "FAU Engineering",
    title: "Underwater robotics and XR",
    sub: "Piloting a BlueROV2 from a Meta Quest 3.",
    long: "Research at the FAU College of Engineering connecting mixed-reality interfaces to underwater vehicles, so an operator can pilot a BlueROV2 from a Meta Quest 3.",
    facts: ["Meta Quest 3 spatial interface", "BlueROV2 underwater vehicle", "ROS and Unity"],
    sheet: "teleop",
    href: "/work/underwater-teleoperation/",
  },
  {
    key: "computing",
    color: "#f2b84b",
    chip: "Exploring",
    title: "Low-power computing",
    sub: "Probabilistic computing benchmarks on a Raspberry Pi.",
    long: "Probabilistic computing builds chips from random bits (p-bits), a kind of hardware being explored for AI. I'm benchmarking power on a Raspberry Pi.",
    facts: ["Raspberry Pi test bench", "INA219 power measurement", "Inspired by thermodynamic computing"],
    sheet: "pbits",
    href: "/work/",
  },
  {
    key: "neuro",
    color: "#c38be0",
    chip: "FAU Medicine",
    title: "Neurodegenerative clearance",
    sub: "How the brain clears amyloid-beta.",
    long: "Graduate-level lab support at the FAU Schmidt College of Medicine, investigating how the brain clears amyloid-beta before it builds up.",
    facts: ["Amyloid-beta clearance mechanisms", "Co-presented on a graduate symposium panel"],
    sheet: "neuro",
    href: "/work/neurodegenerative-clearance/",
  },
];

/** Measured results, shown as instrument readouts. */
export const bench = {
  thermovolt: {
    title: "ThermoVolt Marine",
    src: "Bench prototype results",
    values: [
      { value: "512", unit: "W", label: "Heat pulled from the cooling loop", color: "#e08f3c" },
      { value: "7.33", unit: "°C", label: "Drop in discharge temperature", color: "#4cc0b3" },
      { value: "7.81", unit: "V", label: "Output voltage", color: "#f2b84b" },
    ],
  },
  tegkit: { title: "tegkit", src: "My Python library on GitHub", value: "35", unit: "tests", label: "Unit tests, zero dependencies", color: "#62c07f" },
};

export const stats = [
  { color: "#62c07f", big: "1 of 42", text: "winners worldwide, National Green Difference Award" },
  { color: "#e08f3c", big: "$100k", text: "in funding and resources, FAU Tech Runway" },
  { color: "#f2765f", big: "3rd", text: "internationally, HOSA Family Medicine" },
  { color: "#63a9ec", big: "115", text: "college credits completed at FAU" },
];

export const awards = [
  { img: "/images/home/green-difference.jpg", contain: true, title: "National Green Difference Award", year: "2026", text: "One of 42 winners worldwide and 1 of 2 in Florida, honored at Columbia University.", color: "#62c07f" },
  { img: "/images/home/runway.jpg", contain: true, title: "FAU Tech Runway", year: "Since 10th grade", text: "$100k in funding and resources for ThermoVolt Marine.", color: "#e08f3c" },
  { img: "/images/home/patent-fig1.jpg", contain: true, title: "Patent pending", year: "Nov 2026", text: "Filed my own provisional patent with the USPTO.", color: "#f2b84b" },
  { img: "/images/home/hosa-stage.jpg", pos: "47% 30%", title: "HOSA International", year: "2026", text: "Third place internationally in Family Medicine.", color: "#f2765f" },
  { img: "/images/home/science-fair.jpg", pos: "50% 30%", title: "Science and engineering fairs", year: "SEF", text: "1st at Palm Beach Regional. Top Sustainability Innovation Award and 6th at the Florida State Science and Engineering Fair.", color: "#4cc0b3" },
  { img: "/images/home/pbi.jpg", contain: true, title: "Palm Beach Illustrated", year: "Sep 2026", text: "Featured in “Turning the Tide.”", color: "#c38be0" },
];

export const talks = [
  { title: "IOCMSE 2026", sub: "International Online Conference on Marine Science and Engineering", text: "Presented dual-objective control of thermoelectric waste-heat recovery.", date: "Nov 2026" },
  { title: "Ocean Exchange", sub: "TideNet, Guy Harvey Conservation Scholar finalist", text: "Presented TideNet at Ocean Exchange 2026.", date: "Oct 2026" },
  { title: "Florida State Capitol", sub: "Teen Coalition in Action", text: "Presented youth prevention work to legislators.", date: "TCIA" },
  { title: "Climate Summit Innovation Showcase", sub: "Collegiate finalist", text: "Showcased my research as a collegiate finalist.", date: "Nov 2026" },
  { title: "FAU graduate research symposium", sub: "Panel co-presenter", text: "Co-presented on amyloid-beta clearance research.", date: "FAU" },
];

export const roles = [
  { name: "Speak Up for Kids", short: "Speak Up", hours: 561, label: "561+", color: "#62c07f", role: "Lead intern, project creator and Life Skills Portal lead", text: "Youth advocacy for foster youth in Palm Beach County.", img: "/images/home/ssufk.jpg", pos: "50% 30%" },
  { name: "Teen Coalition in Action", short: "TCIA", hours: 324, label: "324+", color: "#4cc0b3", role: "President", text: "Youth mental health and prevention with the Palm Beach County Behavioral Health Coalition. Presented to legislators at the Capitol." },
  { name: "Research club and teaching", short: "More", hours: 120, label: "+ more", color: "#f2b84b", role: "President, Competitive Research Club; S.T.A.R.S. Ambassador; FAU tutor", text: "Doubled club membership, mentored 21 middle schoolers and taught at the Marcus Center.", img: "/images/home/crc-president.jpg", pos: "50% 25%" },
];

export const life = [
  { title: "Swimming", sub: "Varsity swimmer and FHSAA Class 2A state qualifier. In the water since I was 3.", color: "#4cc0b3", motif: "swim" as const },
  { title: "FIRST Robotics", sub: "Team 3932, where the hardware started.", color: "#e08f3c", img: "/images/home/first.jpg", pos: "50% 40%" },
];
