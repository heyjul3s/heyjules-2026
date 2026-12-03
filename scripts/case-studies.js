const contentsSheet = document.querySelector("#contents-sheet");
const contentsButton = document.querySelector(".contents-open");
const sectionLinks = Array.from(document.querySelectorAll("[data-section-link]"));
const mobileLayout = window.matchMedia("(max-width: 720px)");

function markCurrentSection() {
  const hash = window.location.hash;
  const current = sectionLinks.some((link) => link.hash === hash)
    ? hash
    : sectionLinks[0].hash;
  sectionLinks.forEach((link) => {
    if (link.hash === current) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

contentsButton.addEventListener("click", () => contentsSheet.showModal());
contentsSheet.addEventListener("click", (event) => {
  if (
    event.target === contentsSheet &&
    event.clientY < contentsSheet.getBoundingClientRect().top
  ) {
    contentsSheet.close();
  }
});
mobileLayout.addEventListener("change", () => {
  if (!mobileLayout.matches && contentsSheet.open) contentsSheet.close();
});
sectionLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (contentsSheet.open) contentsSheet.close();
  });
});
window.addEventListener("hashchange", markCurrentSection);
markCurrentSection();
