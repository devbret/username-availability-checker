export const form = document.getElementById("username-form");
export const input = document.getElementById("username");
export const button = form.querySelector("button[type='submit']");
export const buttonLabel = button.querySelector(".btn-label");
export const fieldHelp = document.getElementById("username-help");
export const select = document.getElementById("all-previous-usernames");
export const summaryEl = document.getElementById("results-summary");
export const usernameDisplay = document.getElementById("username-display");
export const summaryCount = document.getElementById("summary-count");
export const progressBar = document.getElementById("progress-bar");
export const filtersEl = document.getElementById("filters");
export const grid = document.getElementById("results-grid");
export const emptyEl = document.getElementById("empty-state");
export const toastContainer = document.getElementById("toast-container");

export function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
