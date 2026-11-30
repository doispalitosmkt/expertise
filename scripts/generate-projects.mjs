import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import cases from "../assets/js/case-catalog.js";

const firstMarker = "            <!-- CATALOGO_PROJETOS_INICIO -->";
const lastMarker = "            <!-- CATALOGO_PROJETOS_FIM -->";
const featured = ["terra-na-parada", "adrenalina-egito", "lancamento-itaipava-premium", "convencao-adium"];
const brandExperiences = new Set([
  "vivo-rio-pro-wsl", "vivo-lollapalooza", "vivo-super-crown-sls", "firestone-agrishow",
  "terra-na-parada", "terra-verao", "sis-guanabara", "lancamento-itaipava-premium"
]);
const homeImages = {
  "adrenalina-egito": "/assets/images/cases/material/egito/gallery-02.webp"
};
const homeHeadings = {
  "convencao-adium": "home-adium-case-title",
  "portal-leve-mais-nestle": "home-leve-mais-case-title",
  "vivo-rio-pro-wsl": "home-wsl-case-title",
  "adrenalina-amazonia": "home-amazonia-case-title",
  "terra-verao": "home-terra-verao-case-title",
  "missao-possivel-bradesco": "home-missao-case-title",
  "tuk-tuk-maggi": "home-tuktuk-case-title",
  "amizade-que-vale": "home-amizade-case-title"
};

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function renderCard(item) {
  const hero = item.presentation?.hero?.[0];
  const source = homeImages[item.slug] || item.images[hero?.index ?? 0];
  const mediaClass = hero?.fit === "contain" && !homeImages[item.slug] ? "case-card-media case-card-media--contain" : "case-card-media";
  const filters = [item.nucleus === "viagens" ? "incentivo" : item.nucleus];
  if (brandExperiences.has(item.slug)) filters.push("brand-experience");
  if (/ativaç/i.test(item.type)) filters.push("ativacao");
  const title = escapeHtml(item.title);
  const id = homeHeadings[item.slug] ? ' id="' + homeHeadings[item.slug] + '"' : "";
  return `          <a class="case-card" data-case-overlay data-categories="${filters.join(" ")}" href="/?case=${encodeURIComponent(item.slug)}#cases" aria-label="Ver case ${title}">
            <div class="${mediaClass}">
              <img src="${escapeHtml(source)}" alt="" loading="lazy" decoding="async">
            </div>
            <div class="case-card-meta">
              <span class="case-category">${escapeHtml(item.nucleusLabel)}</span>
              <h3 class="case-name"${id}>${title}</h3>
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

  const bySlug = new Map(cases.map(item => [item.slug, item]));
  const ordered = [...featured.map(slug => bySlug.get(slug)), ...cases.filter(item => !featured.includes(item.slug))];
  const updated = [source.slice(0, start + firstMarker.length), ...ordered.map(renderCard), source.slice(end)].join("\n");
  if (updated !== source) writeFileSync(homeFile, updated);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  updateProjectCards(join(import.meta.dirname, "..", "index.html"));
}
