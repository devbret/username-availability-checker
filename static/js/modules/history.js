import { fetchSavedData } from "./api.js";
import { el, select } from "./dom.js";
import { renderResults } from "./results.js";
import { state } from "./state.js";

function populateDropdown(entries) {
  select.innerHTML = "";
  const seen = new Set();
  const placeholder = el("option", null, "Select a previous search…");
  placeholder.value = "none";
  select.appendChild(placeholder);
  for (let i = entries.length - 1; i >= 0; i--) {
    const name = entries[i].username;
    if (seen.has(name)) continue;
    seen.add(name);
    const option = el("option", null, name);
    option.value = name;
    select.appendChild(option);
  }
}

export async function refreshHistory() {
  try {
    const data = await fetchSavedData();
    state.savedEntries = Array.isArray(data) ? data : [];
  } catch (err) {
    state.savedEntries = [];
  }
  populateDropdown(state.savedEntries);
  return state.savedEntries;
}

export function handleHistoryChange(event) {
  const value = event.target.value;
  if (value === "none") return;
  let entry = null;
  for (let i = state.savedEntries.length - 1; i >= 0; i--) {
    if (state.savedEntries[i].username === value) {
      entry = state.savedEntries[i];
      break;
    }
  }
  if (entry) renderResults(entry.username, entry.results);
}
