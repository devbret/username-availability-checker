import { el, toastContainer } from "./dom.js";

export function toast(message) {
  const node = el("div", "toast", message);
  toastContainer.appendChild(node);
  requestAnimationFrame(function () {
    node.classList.add("is-visible");
  });
  setTimeout(function () {
    node.classList.remove("is-visible");
    node.addEventListener(
      "transitionend",
      function () {
        node.remove();
      },
      { once: true },
    );
  }, 4500);
}
