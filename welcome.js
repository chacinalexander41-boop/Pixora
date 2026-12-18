const welcomeScreen = document.querySelector("#welcome-screen");
const welcomeEnter = welcomeScreen.querySelector("[data-welcome-enter]");
const welcomeSkip = welcomeScreen.querySelector("[data-welcome-skip]");
const pageSections = [
  document.querySelector(".site-header"),
  document.querySelector("main"),
  document.querySelector(".site-footer")
].filter(Boolean);

document.body.classList.add("welcome-active");
pageSections.forEach((section) => { section.inert = true; });
welcomeEnter.focus({ preventScroll: true });

function dismissWelcome(destination) {
  if (welcomeScreen.classList.contains("is-leaving")) return;
  welcomeScreen.classList.add("is-leaving");
  const transitionDuration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 560;

  window.setTimeout(() => {
    welcomeScreen.hidden = true;
    welcomeScreen.setAttribute("aria-hidden", "true");
    welcomeScreen.removeAttribute("aria-modal");
    document.body.classList.remove("welcome-active");
    pageSections.forEach((section) => { section.inert = false; });

    if (destination) {
      history.replaceState(null, "", destination);
      document.querySelector(destination)?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
      });
    }

    const pageHeading = document.querySelector("#inicio h1");
    if (pageHeading) {
      pageHeading.setAttribute("tabindex", "-1");
      pageHeading.focus({ preventScroll: true });
    }
  }, transitionDuration);
}

welcomeEnter.addEventListener("click", (event) => {
  event.preventDefault();
  dismissWelcome(welcomeEnter.getAttribute("href"));
});

welcomeSkip.addEventListener("click", () => dismissWelcome("#inicio"));

welcomeScreen.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    dismissWelcome("#inicio");
    return;
  }

  if (event.key !== "Tab") return;
  const focusable = [...welcomeScreen.querySelectorAll("a[href], button:not([disabled])")];
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});
