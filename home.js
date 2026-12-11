const evidenceSpotlight = document.querySelector("[data-evidence-spotlight]");
const teamCards = document.querySelectorAll("[data-team-spotlight]");

if (evidenceSpotlight && teamCards.length > 0) {
  const introNodes = Array.from(evidenceSpotlight.childNodes);
  let swapTimerId;

  const replaceSpotlight = (nodes, activeCard = null) => {
    evidenceSpotlight.classList.add("is-swapping");

    window.clearTimeout(swapTimerId);
    swapTimerId = window.setTimeout(() => {
      evidenceSpotlight.replaceChildren(...nodes);
      evidenceSpotlight.dataset.spotlightMode = activeCard ? "team" : "intro";

      teamCards.forEach((card) => {
        const selected = card === activeCard;
        card.classList.toggle("is-selected", selected);
        card.setAttribute("aria-pressed", String(selected));
      });

      window.requestAnimationFrame(() => {
        evidenceSpotlight.classList.remove("is-swapping");
        evidenceSpotlight.querySelector("h1")?.focus({ preventScroll: true });
        evidenceSpotlight.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
          block: "start"
        });
      });
    }, 160);
  };

  const showIntro = () => replaceSpotlight(introNodes);

  teamCards.forEach((card) => {
    card.addEventListener("click", () => {
      const template = document.getElementById(card.dataset.teamSpotlight);
      const copy = template.content.cloneNode(true);
      copy.querySelector("[data-team-return]").addEventListener("click", showIntro);

      const media = card.querySelector("[data-team-media]").cloneNode(true);
      media.classList.add("team-spotlight-media");

      const nodes = card.hasAttribute("data-spotlight-copy-first") ? [copy, media] : [media, copy];
      replaceSpotlight(nodes, card);
    });
  });
}
