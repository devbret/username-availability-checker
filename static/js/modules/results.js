import {
  el,
  emptyEl,
  filtersEl,
  grid,
  progressBar,
  summaryCount,
  summaryEl,
  usernameDisplay,
} from "./dom.js";
import { buildCard } from "./cards.js";
import { state } from "./state.js";
import { normalizeStatus } from "./status.js";

function renderFilters(counts, total) {
  filtersEl.innerHTML = "";
  const defs = [
    ["all", "All", total],
    ["available", "Available", counts.available],
    ["taken", "Taken", counts.taken],
    ["unsure", "Unsure", counts.unsure],
    ["error", "Error", counts.error],
  ];
  defs.forEach(function (def) {
    const key = def[0];
    const count = def[2];
    if (key !== "all" && count === 0) return;
    const chip = el("button", "chip", def[1]);
    chip.type = "button";
    chip.dataset.filter = key;
    chip.appendChild(el("span", "chip-count", String(count)));
    if (key === state.activeFilter) chip.classList.add("is-active");
    chip.addEventListener("click", function () {
      state.activeFilter = key;
      filtersEl.querySelectorAll(".chip").forEach(function (c) {
        c.classList.toggle("is-active", c.dataset.filter === key);
      });
      applyFilter();
    });
    filtersEl.appendChild(chip);
  });
}

function applyFilter() {
  grid.querySelectorAll(".card").forEach(function (card) {
    const show =
      state.activeFilter === "all" ||
      card.dataset.status === state.activeFilter;
    card.classList.toggle("is-hidden", !show);
  });
}

export function renderResults(username, resultsObj) {
  state.lastRendered = { username: username, results: resultsObj };
  state.activeFilter = "all";

  const sites = Object.keys(resultsObj);
  const counts = { available: 0, taken: 0, unsure: 0, error: 0 };
  sites.forEach(function (site) {
    counts[normalizeStatus(resultsObj[site] && resultsObj[site].status)]++;
  });
  const total = sites.length;

  usernameDisplay.textContent = "Results for “" + username + "”";
  summaryCount.textContent =
    "Available on " + counts.available + " of " + total + " platforms";
  progressBar.style.width =
    (total ? Math.round((counts.available / total) * 100) : 0) + "%";

  renderFilters(counts, total);

  grid.setAttribute("aria-busy", "false");
  grid.innerHTML = "";
  sites.forEach(function (site) {
    grid.appendChild(buildCard(site, resultsObj[site]));
  });
  applyFilter();

  summaryEl.hidden = false;
  emptyEl.hidden = true;
}

export function showSkeletons(count) {
  grid.setAttribute("aria-busy", "true");
  grid.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const sk = el("div", "card card-skeleton");
    sk.appendChild(el("div", "skeleton-icon"));
    const body = el("div", "card-body");
    body.appendChild(el("div", "skeleton-line"));
    body.appendChild(el("div", "skeleton-pill"));
    sk.appendChild(body);
    grid.appendChild(sk);
  }
  summaryEl.hidden = true;
  emptyEl.hidden = true;
}

export function showEmpty() {
  summaryEl.hidden = true;
  grid.innerHTML = "";
  emptyEl.hidden = false;
}
