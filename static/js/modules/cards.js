import { el } from "./dom.js";
import { platformIcon } from "./icons.js";
import { normalizeStatus, statusBadge } from "./status.js";

export function buildCard(site, info) {
  const status = normalizeStatus(info && info.status);
  const url = status === "taken" && info && info.url ? info.url : null;
  const card = el(url ? "a" : "div", "card");
  card.dataset.status = status;
  if (url) {
    card.href = url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";
    card.classList.add("is-link");
    card.setAttribute("aria-label", site + ": taken — open profile");
  }
  card.appendChild(platformIcon(site));
  const body = el("div", "card-body");
  body.appendChild(el("span", "card-name", site));
  body.appendChild(statusBadge(status));
  card.appendChild(body);
  if (url) card.appendChild(el("span", "card-go", "↗"));
  return card;
}
