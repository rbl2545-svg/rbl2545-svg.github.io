const menuButton = document.querySelector(".menu-toggle");
const siteNavigation = document.querySelector("#primary-navigation");

if (menuButton && siteNavigation) {
  document.documentElement.classList.add("has-collapsible-nav");

  const setMenuOpen = (isOpen) => {
    menuButton.setAttribute("aria-expanded", String(isOpen));
    siteNavigation.classList.toggle("is-open", isOpen);
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  siteNavigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      event.target instanceof Element &&
      !menuButton.contains(event.target) &&
      !siteNavigation.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });
}
