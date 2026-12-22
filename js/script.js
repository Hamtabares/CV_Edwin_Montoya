"use strict";

if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js-enabled");
}

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#site-nav");
const navigationLinks = document.querySelectorAll('#site-nav a[href^="#"]');
const revealElements = document.querySelectorAll(".reveal");
const yearElement = document.querySelector("#current-year");

function closeMenu() {
  if (!menuButton || !navigation) {
    return;
  }

  menuButton.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  navigationLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 680) {
      closeMenu();
    }
  });
}

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));
  // Respaldo: si el observador no se dispara (vista previa, iframe, impresión), se muestra todo.
  const showAll = () => revealElements.forEach((element) => element.classList.add("is-visible"));
  window.setTimeout(showAll, 1200);
  window.addEventListener("beforeprint", showAll);

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      navigationLinks.forEach((link) => {
        link.classList.toggle("active", link.hash === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-30% 0px -60% 0px" });

  document.querySelectorAll("main section[id]").forEach((section) => {
    sectionObserver.observe(section);
  });
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

