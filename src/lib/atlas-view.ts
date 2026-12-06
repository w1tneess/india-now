// Pure helpers shared by the build (first paint) and the browser (switching measures).
export type ViewMeasure = {
  id: string; label: string; short: string; kind: "numeric" | "category";
  higherIsBetter?: boolean; breaks?: number[]; ramp?: string[]; legend?: string[]; unit?: string;
};
export type ViewState = {
  name: string; values: Record<string, number | null>; raw: Record<string, string>;
  government: string; governmentDetail: string;
};

export const NO_DATA = "var(--nodata)";
export const PARTY_ORDER = ["BJP", "NDA ally", "INC", "INC ally", "Neither alliance", "No elected assembly"];

export function band(v: number, breaks: number[]) {
  let i = 0;
  while (i < breaks.length && v >= breaks[i]) i++;
  return i;
}

export function fillFor(m: ViewMeasure, s: ViewState, parties: Record<string, string>) {
  if (m.kind === "category") return parties[s.government] ?? NO_DATA;
  const v = s.values[m.id];
  return v === null ? NO_DATA : m.ramp![band(v, m.breaks!)];
}

export function fmt(m: ViewMeasure, raw: string, v: number | null) {
  if (v === null) return "No data";
  if (m.unit === "pct") return `${raw}%`;
  if (m.unit === "rupee") return `₹${v.toLocaleString("en-IN")}`;
  return raw;
}

/** Ranked states with values, best first. Ties share a rank (1, 2, 2, 4). */
export function ranking(m: ViewMeasure, states: ViewState[]) {
  const withData = states.filter((s) => s.values[m.id] !== null);
  const dir = m.higherIsBetter ? -1 : 1;
  withData.sort((a, b) => dir * (a.values[m.id]! - b.values[m.id]!) || a.name.localeCompare(b.name));
  let rank = 0;
  const ranked = withData.map((s, i) => {
    if (i === 0 || s.values[m.id] !== withData[i - 1].values[m.id]) rank = i + 1;
    return { state: s, rank };
  });
  const missing = states.filter((s) => s.values[m.id] === null);
  return { ranked, missing, n: withData.length };
}

// HTML fragments, used for the first paint at build time and re-used in the browser on every switch.
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
type Src = { year: string; source_name: string; source_url: string; definition: string };

export function legendHtml(m: ViewMeasure, states: ViewState[], parties: Record<string, string>) {
  const items = m.kind === "category"
    ? PARTY_ORDER.map((p) => [parties[p], `${p} (${states.filter((s) => s.government === p).length})`])
    : m.legend!.map((l, i) => [m.ramp![i], l]);
  if (m.kind === "numeric" && states.some((s) => s.values[m.id] === null)) items.push([NO_DATA, "No data"]);
  return items.map(([c, l]) => `<li><span class="sw" style="background:${c}"></span>${esc(l)}</li>`).join("");
}

export function infoHtml(m: ViewMeasure & Src, indiaRaw: string | undefined) {
  const india = m.kind === "numeric" && indiaRaw
    ? ` <strong>India: ${esc(fmt(m, indiaRaw, Number(indiaRaw)))}</strong>.` : "";
  return `<p>${esc(m.definition)}${india}</p>
<p class="src">Data year: ${esc(m.year)}. Source: <a href="${esc(m.source_url)}" rel="noopener">${esc(m.source_name)}</a>.</p>`;
}

export function listHtml(m: ViewMeasure, states: ViewState[], parties: Record<string, string>) {
  if (m.kind === "category") {
    return PARTY_ORDER.map((p) => {
      const rows = states.filter((s) => s.government === p);
      if (!rows.length) return "";
      return `<li class="group"><h3><span class="sw" style="background:${parties[p]}"></span>${esc(p)} · ${rows.length}</h3><ol>${rows
        .map((s) => `<li><button type="button" data-state="${esc(s.name)}"><span class="nm">${esc(s.name)}</span><span class="det">${esc(s.governmentDetail)}</span></button></li>`)
        .join("")}</ol></li>`;
    }).join("");
  }
  const { ranked, missing } = ranking(m, states);
  const max = Math.max(...ranked.map((r) => r.state.values[m.id]!));
  const row = (s: ViewState, rank: string, v: number | null) => {
    const w = v === null ? 0 : Math.max(2, (v / max) * 100);
    return `<li><button type="button" data-state="${esc(s.name)}"><span class="rk">${rank}</span><span class="nm">${esc(s.name)}</span><span class="bar"><span style="width:${w.toFixed(1)}%;background:${fillFor(m, s, parties)}"></span></span><span class="val">${esc(fmt(m, s.raw[m.id], v))}</span></button></li>`;
  };
  return ranked.map((r) => row(r.state, String(r.rank), r.state.values[m.id])).join("")
    + missing.map((s) => row(s, "–", null)).join("");
}

export function panelHtml(name: string, measures: ViewMeasure[], states: ViewState[], parties: Record<string, string>) {
  const s = states.find((x) => x.name === name)!;
  const rows = measures.map((m) => {
    if (m.kind === "category") {
      return `<tr><th scope="row">${esc(m.label)}</th><td><span class="sw" style="background:${parties[s.government]}"></span>${esc(s.governmentDetail)}</td><td></td></tr>`;
    }
    const v = s.values[m.id];
    const { ranked, n } = ranking(m, states);
    const r = ranked.find((x) => x.state.name === name);
    return `<tr><th scope="row">${esc(m.label)}</th><td><span class="sw" style="background:${fillFor(m, s, parties)}"></span>${esc(fmt(m, s.raw[m.id], v))}</td><td class="muted">${r ? `#${r.rank} of ${n}` : ""}</td></tr>`;
  }).join("");
  return `<div class="ph"><h2 id="panel-title">${esc(name)}</h2><button type="button" class="close" aria-label="Close ${esc(name)} details">×</button></div>
<table><caption class="sr">All measures for ${esc(name)}, with rank among states and union territories that have data</caption><tbody>${rows}</tbody></table>`;
}
