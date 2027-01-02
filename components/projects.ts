// Builds the project filter buttons and cards from src/data.js (one source of truth).
// @ts-ignore: plain JS module
import { CATEGORIES, PROJECTS } from "../src/data";

const esc = (s: string) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function renderFilters(): string {
  const used = CATEGORIES.filter((c: any) => PROJECTS.some((p: any) => p.cats.includes(c.key)));
  const btn = (key: string, label: string, n: number, on: boolean) =>
    `<button class="chip" data-f="${key}" aria-pressed="${on}">${esc(label)} <span>${n}</span></button>`;
  return `<div class="filters rv" role="group" aria-label="Filter projects by category">` +
    btn("all", "All", PROJECTS.length, true) +
    used.map((c: any) => btn(c.key, c.label, PROJECTS.filter((p: any) => p.cats.includes(c.key)).length, false)).join("") +
    `</div>`;
}

export function renderCards(): string {
  return PROJECTS.map((p: any, i: number) => {
    const cats = p.cats.map((k: string) => CATEGORIES.find((c: any) => c.key === k)?.label).filter(Boolean).join(" · ");
    const metrics = (p.results || []).slice(0, 2).map((r: any) => `<div class="metric"><b>${esc(r.v)}</b><span>${esc(r.l)}</span></div>`).join("");
    const tags = (p.stack || []).slice(0, 5).map((t: string) => `<span class="pill">${esc(t)}</span>`).join("");
    const foot = p.status ? esc(p.status) : p.links && p.links.github ? "GitHub repository" : "";
    const thumbs = (p.images || []).map((m: any) => `<img src="${esc(m.src)}" alt="${esc(m.alt)}" loading="lazy">`).join("");
    return `<article class="card rv" data-cats="${p.cats.join(" ")}">
      <span class="pin"></span>
      <div class="top"><span>Recipe No. ${String(i + 1).padStart(2, "0")}</span><span>${esc(cats)}</span></div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.tagline)}</p>
      ${thumbs ? `<div class="thumbs${p.wideImages ? " wide" : ""}${p.heroImages ? " hero-shot" : ""}${p.fullShots ? " full-shot" : ""}">${thumbs}</div>` : ""}
      ${metrics ? `<div class="metrics">${metrics}</div>` : ""}
      <div class="tags">${tags}</div>
      <div class="bot"><span>${foot}</span><button class="btn dark" data-project="${esc(p.id)}">View project details</button></div>
    </article>`;
  }).join("\n");
}
