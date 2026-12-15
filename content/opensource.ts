export type Repo = {
  name: string;
  url: string;
  summary: string;
  /** One line on why it exists. */
  why: string;
  language: "Python" | "TypeScript" | "C" | "Markdown" | "SystemVerilog";
  license?: string;
  /** A live demo or hosted version, if there is one. */
  site?: string;
  status: "Released" | "In progress" | "Live" | "Archive";
  facts: { label: string; value: string }[];
  topics: string[];
  /** A short, real snippet from the repo's README. */
  snippet?: { caption: string; code: string };
  featured?: boolean;
};

export const github = "https://github.com/aysel-elsh";

export const repos: Repo[] = [
  {
    name: "tegkit",
    url: "https://github.com/aysel-elsh/tegkit",
    summary: "A small, dependency-free Python toolkit for modelling thermoelectric generators.",
    why: "The quick first-pass math I kept redoing for ThermoVolt, packaged so anyone sizing a TEG can skip it.",
    language: "Python",
    license: "MIT",
    status: "Released",
    featured: true,
    facts: [
      { label: "Version", value: "0.3.0" },
      { label: "Python", value: "3.10+" },
      { label: "Tests", value: "35" },
      { label: "Dependencies", value: "None" },
    ],
    topics: ["thermoelectric", "energy harvesting", "waste-heat recovery", "Peltier"],
    snippet: {
      caption: "Power and matched load for a 4 × 2 array, from datasheet values",
      code: `from tegkit import TEGModule, TEGArray

m = TEGModule.from_datasheet(matched_power=2.5, matched_voltage=2.1,
                             delta_t=80, thermal_conductance=0.45)
dt = m.module_delta_t(source_delta_t=60,
                      hot_side_resistance=0.3, cold_side_resistance=0.5)
arr = TEGArray(m, series=4, parallel=2)

print(arr.max_power(dt), "W at", arr.matched_load(), "ohm")`,
    },
  },
  {
    name: "eecalc",
    url: "https://github.com/aysel-elsh/eecalc",
    site: "https://eecalc.vercel.app",
    summary: "The electronics calculations you keep Googling, as one small Python library, CLI and website.",
    why: "Trace widths, standard resistor values, LED resistors and LDO heat checks, each tested against its published source instead of a random online calculator.",
    language: "Python",
    license: "MIT",
    status: "Live",
    featured: true,
    facts: [
      { label: "Version", value: "0.2.0" },
      { label: "Python", value: "3.10+" },
      { label: "Standards", value: "IPC-2221, IEC 60063" },
      { label: "Dependencies", value: "None" },
    ],
    topics: ["electronics", "PCB design", "E-series", "CLI"],
    snippet: {
      caption: "Standard resistors for a divider, and a heat check on an LDO",
      code: `$ eecalc divider 5 3.3
R_top = 47 kΩ, R_bottom = 91 kΩ
Vout = 3.297 V (-0.09%)

$ eecalc ldo 5 3.3 500m --theta-ja 50
Dissipation: 850 mW  (efficiency 66%)
Junction: 67.5 °C at 25 °C ambient
OK: 57.5 °C below the 125 °C limit`,
    },
  },
  {
    name: "pbit-rtl",
    url: "https://github.com/aysel-elsh/pbit-rtl",
    summary: "Synthesizable SystemVerilog p-bits and a coupled p-bit network that samples a Boltzmann distribution in hardware.",
    why: "The RTL side of my low-power AI hardware research at the FAU AI Sandbox: what a p-bit sampler looks like as real logic.",
    language: "SystemVerilog",
    license: "MIT",
    status: "In progress",
    featured: true,
    facts: [
      { label: "Demos", value: "Invertible AND, Max-Cut" },
      { label: "Modules", value: "LFSR, p-bit, network" },
      { label: "Toolchain", value: "Verilator, Yosys" },
      { label: "CI", value: "Lint, sim, synth" },
    ],
    topics: ["probabilistic computing", "RTL", "FPGA", "Ising machine"],
  },
  {
    name: "pbit-energy-bench",
    url: "https://github.com/aysel-elsh/pbit-energy-bench",
    summary: "Does p-bit (probabilistic) sampling save energy on a Raspberry Pi? An INA219-measured benchmark against a small MLP.",
    why: "Probabilistic-computing chips promise big energy savings. I wanted a narrow, measurable version of that question I could test myself.",
    language: "Python",
    license: "MIT",
    status: "In progress",
    featured: true,
    facts: [
      { label: "Hardware", value: "Raspberry Pi + INA219" },
      { label: "Models", value: "RBM (Gibbs) vs MLP" },
      { label: "Tests", value: "13" },
      { label: "Results", value: "Not yet claimed" },
    ],
    topics: ["probabilistic computing", "benchmark", "energy measurement", "Raspberry Pi"],
    snippet: {
      caption: "Run the sweep on a Pi, 5 repeats per size for confidence intervals",
      code: `python -m pbitbench --sensor ina219 \\
  --sizes 32 64 128 256 512 --duration 30 --repeats 5 \\
  --out results.csv --summary summary.csv`,
    },
  },
  {
    name: "eecalc-mcp",
    url: "https://github.com/aysel-elsh/eecalc-mcp",
    site: "https://eecalc-mcp.vercel.app",
    summary: "An MCP server that hands an AI assistant's electronics math to eecalc, so Claude or Cursor gets the exact number instead of a guess.",
    why: "Language models are bad at IPC-2221 exponents. A tool call fixes that.",
    language: "Python",
    license: "MIT",
    status: "Live",
    facts: [{ label: "Tools", value: "16" }],
    topics: ["mcp", "ai tools", "electronics"],
  },
  {
    name: "datasheet2json",
    url: "https://github.com/aysel-elsh/datasheet2json",
    summary: "Pulls the spec tables out of a component datasheet PDF as clean JSON or CSV, offline.",
    why: "Copying absolute max ratings out of datasheets by hand is slow and easy to get wrong.",
    language: "Python",
    license: "MIT",
    status: "In progress",
    facts: [{ label: "Version", value: "0.1.0" }],
    topics: ["datasheets", "pdf", "parsing"],
  },
  {
    name: "thermovolt-marine",
    url: "https://github.com/aysel-elsh/thermovolt-marine",
    summary: "Public overview of ThermoVolt Marine: the problem, bench results, publications and recognition.",
    why: "One public place for the project, kept within what the provisional patent allows.",
    language: "Markdown",
    status: "Live",
    facts: [
      { label: "Heat removed", value: "512 W" },
      { label: "ΔT discharge", value: "−7.33 °C" },
    ],
    topics: ["cleantech", "marine", "thermoelectric"],
  },
  {
    name: "portfolio",
    url: "https://github.com/aysel-elsh/portfolio",
    summary: "This site. Next.js, TypeScript and Tailwind, exported as static pages.",
    why: "Built by hand around the PCB and lab-notebook look you're seeing now.",
    language: "TypeScript",
    status: "Live",
    facts: [{ label: "Stack", value: "Next.js / Tailwind" }],
    topics: ["nextjs", "typescript", "tailwindcss"],
  },
  {
    name: "cs50-final-project",
    url: "https://github.com/aysel-elsh/cs50-final-project",
    summary: "My Harvard CS50x final project from 2022: a command-line calculator in C.",
    why: "Where the programming started.",
    language: "C",
    status: "Archive",
    facts: [{ label: "Year", value: "2022" }],
    topics: ["c", "cs50"],
  },
];
