import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import cases from "../assets/js/case-catalog.js";

const firstMarker = "            <!-- CATALOGO_PROJETOS_INICIO -->";
const lastMarker = "            <!-- CATALOGO_PROJETOS_FIM -->";

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function renderCard(item) {
  const hero = item.presentation?.hero?.[0];
  const source = item.thumbnail || item.images[hero?.index ?? 0];
  const mediaClass = hero?.fit === "contain" ? "case-card-media case-card-media--contain" : "case-card-media";
  const filters = item.categories || [item.nucleus];
  const title = escapeHtml(item.title);
  return `          <a class="case-card" data-case-overlay data-categories="${filters.join(" ")}" href="/?case=${encodeURIComponent(item.slug)}#cases" aria-label="Ver case ${title}">
            <div class="${mediaClass}">
              <img src="${escapeHtml(source)}" alt="" loading="lazy" decoding="async">
            </div>
            <div class="case-card-meta">
              <span class="case-category">${escapeHtml(item.nucleusLabel)}</span>
              <h3 class="case-name" id="home-${escapeHtml(item.slug)}-case-title">${title}</h3>
              <p>${escapeHtml(item.lead)}</p>
              <span class="case-card-cta" aria-hidden="true">↗</span>
            </div>
          </a>`;
}

export function updateProjectCards(homeFile) {
  const source = readFileSync(homeFile, "utf8");
  const start = source.indexOf(firstMarker);
  const end = source.indexOf(lastMarker, start);
  if (start === -1 || end === -1) throw new Error("Bloco de projetos ausente na home.");

  const cards = [source.slice(0, start + firstMarker.length), ...cases.map(renderCard), source.slice(end)].join("\n");
  const updated = cards.replace(/<details class="projects-more"(?: hidden)?>/,
    cases.length > 4 ? '<details class="projects-more">' : '<details class="projects-more" hidden>');
  if (updated !== source) writeFileSync(homeFile, updated);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  updateProjectCards(join(import.meta.dirname, "..", "index.html"));
}
