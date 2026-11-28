import { checkUsername } from "./api.js";
import { button, buttonLabel, fieldHelp, input } from "./dom.js";
import { refreshHistory } from "./history.js";
import { renderResults, showEmpty, showSkeletons } from "./results.js";
import { state } from "./state.js";
import { toast } from "./toast.js";

const USERNAME_PATTERN = /^[A-Za-z0-9._-]{1,40}$/;

function setFieldError(message) {
  fieldHelp.textContent = message || "";
  fieldHelp.classList.toggle("is-error", Boolean(message));
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

function setLoading(loading) {
  button.disabled = loading;
  button.classList.toggle("is-loading", loading);
  buttonLabel.textContent = loading ? "Checking…" : "Check";
}

export async function handleSubmit(event) {
  event.preventDefault();
  const username = input.value.trim();

  if (!USERNAME_PATTERN.test(username)) {
    setFieldError("Use 1–40 letters, digits, dots, hyphens or underscores.");
    input.focus();
    return;
  }
  setFieldError("");

  setLoading(true);
  showSkeletons(12);

  try {
    const data = await checkUsername(username);
    renderResults(data.username, data.results);
    await refreshHistory();
  } catch (err) {
    toast(err.message || "An error occurred while checking the username.");
    if (state.lastRendered) {
      renderResults(state.lastRendered.username, state.lastRendered.results);
    } else {
      showEmpty();
    }
  } finally {
    setLoading(false);
  }
}

export function handleInput() {
  if (fieldHelp.classList.contains("is-error")) setFieldError("");
}
