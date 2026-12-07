const opener = document.querySelector("[data-desk-open]");
const dialog = document.querySelector("#teacher-desk-samples");
const frame = dialog.querySelector("iframe");

opener.addEventListener("click", () => {
  if (!frame.hasAttribute("src")) {
    frame.src = frame.dataset.src;
  }
  dialog.showModal();
});

dialog.addEventListener("close", () => opener.focus({ preventScroll: true }));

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
