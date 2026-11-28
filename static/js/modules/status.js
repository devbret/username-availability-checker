import { el } from "./dom.js";

const STATUS_META = {
  available: { label: "Available", cls: "is-available" },
  taken: { label: "Taken", cls: "is-taken" },
  unsure: { label: "Unsure", cls: "is-unsure" },
  error: { label: "Error", cls: "is-error" },
};

export function normalizeStatus(raw) {
  if (!raw) return "unsure";
  const s = String(raw).toLowerCase();
  if (s === "available") return "available";
  if (s === "taken") return "taken";
  if (s.includes("error") || s === "unreachable") return "error";
  return "unsure";
}

export function statusBadge(status) {
  const meta = STATUS_META[status] || STATUS_META.unsure;
  const badge = el("span", "badge " + meta.cls);
  badge.appendChild(el("span", "badge-dot"));
  badge.appendChild(document.createTextNode(meta.label));
  return badge;
}
