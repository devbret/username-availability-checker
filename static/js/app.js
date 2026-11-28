import { form, input, select } from "./modules/dom.js";
import { handleInput, handleSubmit } from "./modules/form.js";
import { handleHistoryChange, refreshHistory } from "./modules/history.js";
import { renderResults, showEmpty } from "./modules/results.js";

form.addEventListener("submit", handleSubmit);
input.addEventListener("input", handleInput);
select.addEventListener("change", handleHistoryChange);

(async function init() {
  const entries = await refreshHistory();
  if (entries.length) {
    const recent = entries[entries.length - 1];
    renderResults(recent.username, recent.results);
  } else {
    showEmpty();
  }
})();
