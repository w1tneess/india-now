// Build-time data for /today. Runs only during the Astro build; nothing here ships to the browser.
import { csvParse, geoMercator, geoPath } from "d3";
import literacyCsv from "../../data/literacy.csv?raw";
import povertyCsv from "../../data/poverty.csv?raw";
import labourCsv from "../../data/labour.csv?raw";
import incomeCsv from "../../data/income.csv?raw";
import hdiCsv from "../../data/hdi.csv?raw";
import sdgCsv from "../../data/sdg.csv?raw";
import governmentCsv from "../../data/government.csv?raw";
import geo from "../../data/india-states.json";
import sources from "../../data/sources.json";

export const GREEN = ["#e6f2ec", "#b5dcc7", "#78bd99", "#3a9470", "#17634a"];
export const ORANGE = ["#fdf1e4", "#f8d2a8", "#efa368", "#d36a32", "#9c3b16"];

export const PARTY_COLOURS: Record<string, string> = {
  "BJP": "#f08a24",
  "NDA ally": "#f7c896",
  "INC": "#1f78c8",
  "INC ally": "#9cc8ee",
  "Neither alliance": "#8c7bb8",
  "No elected assembly": "#d4d4d4",
};

type Src = { year: string; source_name: string; source_url: string };
export type Measure = Src & {
  id: string;
  label: string;
  short: string;
  definition: string;
  kind: "numeric" | "category";
  higherIsBetter?: boolean;
  breaks?: number[];
  ramp?: string[];
  legend?: string[];
  unit?: "pct" | "rupee" | "index" | "score";
};

const src = (k: keyof typeof sources): Src => {
  const s = sources[k] as Src;
  return { year: s.year, source_name: s.source_name, source_url: s.source_url };
};

export const MEASURES: Measure[] = [
  { id: "literacy", label: "Literacy", short: "Literacy rate", kind: "numeric", unit: "pct", higherIsBetter: true,
    breaks: [75, 80, 85, 90], ramp: GREEN, legend: ["Below 75%", "75–80%", "80–85%", "85–90%", "90% and above"],
    definition: "Share of people aged 7 and over who can read and write with understanding.", ...src("literacy") },
  { id: "poverty", label: "Poverty", short: "Multidimensionally poor", kind: "numeric", unit: "pct", higherIsBetter: false,
    breaks: [2, 5, 10, 20], ramp: ORANGE, legend: ["Below 2%", "2–5%", "5–10%", "10–20%", "20% and above"],
    definition: "Share of people deprived across health, education and living standards (national Multidimensional Poverty Index). Figures for 2022–23 are NITI Aayog projections.", ...src("poverty") },
  { id: "unemployment", label: "Unemployment", short: "Unemployment rate", kind: "numeric", unit: "pct", higherIsBetter: false,
    breaks: [2, 3, 4, 6], ramp: ORANGE, legend: ["Below 2%", "2–3%", "3–4%", "4–6%", "6% and above"],
    definition: "Share of the labour force aged 15 and over that is looking for work but has none (usual status).", ...src("unemployment") },
  { id: "employment", label: "Employment", short: "Worker population ratio", kind: "numeric", unit: "pct", higherIsBetter: true,
    breaks: [50, 55, 60, 65], ramp: GREEN, legend: ["Below 50%", "50–55%", "55–60%", "60–65%", "65% and above"],
    definition: "Share of all people aged 15 and over who are working (worker population ratio, usual status).", ...src("employment") },
  { id: "income", label: "Income per person", short: "Income per person", kind: "numeric", unit: "rupee", higherIsBetter: true,
    breaks: [125000, 175000, 250000, 350000], ramp: GREEN, legend: ["Below ₹1.25L", "₹1.25L–1.75L", "₹1.75L–2.5L", "₹2.5L–3.5L", "₹3.5L and above"],
    definition: "Net state domestic product per person, at current prices, in rupees per year.", ...src("income") },
  { id: "hdi", label: "HDI", short: "Human Development Index", kind: "numeric", unit: "index", higherIsBetter: true,
    breaks: [0.65, 0.7, 0.75, 0.8], ramp: GREEN, legend: ["Below 0.65", "0.65–0.70", "0.70–0.75", "0.75–0.80", "0.80 and above"],
    definition: "Subnational Human Development Index: health, education and income combined on a 0 to 1 scale.", ...src("hdi") },
  { id: "sdg", label: "SDG score", short: "SDG India Index score", kind: "numeric", unit: "score", higherIsBetter: true,
    breaks: [65, 70, 74, 77], ramp: GREEN, legend: ["Below 65", "65–70", "70–74", "74–77", "77 and above"],
    definition: "Composite score from 0 to 100 on progress towards the Sustainable Development Goals, as measured by NITI Aayog.", ...src("sdg") },
  { id: "government", label: "Who governs", short: "Party in office", kind: "category",
    definition: "The party or alliance of the current chief minister. It shows who holds office, nothing more.", ...src("government") },
];

export type StateRow = {
  name: string;
  path: string;
  values: Record<string, number | null>;
  raw: Record<string, string>;
  government: string;
  governmentDetail: string;
  /** Centre of a union territory too small to tap on the map; drawn as a pin. */
  pin?: [number, number];
};

// Union territories whose shapes are a few pixels across at any map size.
const PINNED = new Set(["Chandigarh", "Delhi", "Dadra and Nagar Haveli and Daman and Diu", "Puducherry", "Lakshadweep"]);

const num = (s: string | undefined) => (s === undefined || s.trim() === "" ? null : Number(s));
const byState = (csv: string) => new Map(csvParse(csv).map((r) => [r.state as string, r]));

export function buildAtlas(width = 600, height = 680, digits = 3) {
  const fc = geo as any;
  // Rings are already wound for d3 (see BRIEF.md); do not rewind.
  const projection = geoMercator().fitSize([width, height], fc);
  const path = geoPath(projection).digits(digits);

  const lit = byState(literacyCsv), pov = byState(povertyCsv), lab = byState(labourCsv),
    inc = byState(incomeCsv), hdi = byState(hdiCsv), sdg = byState(sdgCsv), gov = byState(governmentCsv);

  const cols: [string, Map<string, any>, string][] = [
    ["literacy", lit, "literacy"], ["poverty", pov, "mpi_poverty"], ["unemployment", lab, "unemployment"],
    ["employment", lab, "wpr"], ["income", inc, "income_pc"], ["hdi", hdi, "hdi"], ["sdg", sdg, "sdg_score"],
  ];

  const states: StateRow[] = fc.features.map((f: any) => {
    const name = f.properties.name as string;
    const values: Record<string, number | null> = {};
    const raw: Record<string, string> = {};
    for (const [id, map, col] of cols) {
      const v = map.get(name)?.[col];
      values[id] = num(v);
      raw[id] = (v ?? "").trim();
    }
    const g = gov.get(name);
    if (!g) throw new Error(`No government row for ${name}`);
    const pin = PINNED.has(name) ? path.centroid(f).map((v) => +v.toFixed(1)) as [number, number] : undefined;
    return { name, path: path(f) ?? "", values, raw, government: g.government, governmentDetail: g.government_detail, ...(pin && { pin }) };
  }).sort((a, b) => a.name.localeCompare(b.name));

  const india: Record<string, string> = {};
  for (const [id, map, col] of cols) india[id] = (map.get("India")?.[col] ?? "").trim();

  return { states, india, width, height };
}
