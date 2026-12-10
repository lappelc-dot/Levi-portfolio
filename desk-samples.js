const spotlight = document.querySelector("[data-evidence-spotlight]");
const dialog = document.querySelector("#teacher-desk-samples");
const frame = dialog.querySelector("iframe");

let opener;

spotlight.addEventListener("click", (event) => {
  const button = event.target instanceof Element && event.target.closest("[data-desk-open]");
  if (!button) return;

  opener = button;
  if (!frame.hasAttribute("src")) {
    frame.src = frame.dataset.src;
  }
  dialog.showModal();
});

dialog.addEventListener("close", () => opener?.focus({ preventScroll: true }));

window.addEventListener("message", (event) => {
  if (
    dialog.open &&
    event.origin === window.location.origin &&
    event.source === frame.contentWindow &&
    event.data === "teacher-desk-close"
  ) {
    dialog.close();
  }
});
