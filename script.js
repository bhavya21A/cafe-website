const header = document.getElementById("header");
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelectorAll(".nav-link");
const revealElements = document.querySelectorAll(".reveal");
const menuTabs = document.querySelectorAll(".menu-tab");
const menuCards = document.querySelectorAll(".menu-card");
const menuPageTabs = document.querySelectorAll(".menu-page-tab");
const menuGroups = document.querySelectorAll(".menu-group");

/* =========================
   HEADER SCROLL EFFECT
========================= */
const handleHeaderScroll = () => {
  if (!header) return;

  if (window.scrollY > 40) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
};

window.addEventListener("scroll", handleHeaderScroll);
window.addEventListener("load", handleHeaderScroll);

/* =========================
   MOBILE MENU TOGGLE
========================= */
if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    nav.classList.toggle("show");
    document.body.classList.toggle("menu-open");

    const icon = navToggle.querySelector("i");
    if (icon) {
      if (nav.classList.contains("show")) {
        icon.classList.remove("ri-menu-line");
        icon.classList.add("ri-close-line");
      } else {
        icon.classList.remove("ri-close-line");
        icon.classList.add("ri-menu-line");
      }
    }
  });
}

/* =========================
   CLOSE MOBILE MENU ON LINK CLICK
========================= */
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (nav) nav.classList.remove("show");
    document.body.classList.remove("menu-open");

    const icon = navToggle?.querySelector("i");
    if (icon) {
      icon.classList.remove("ri-close-line");
      icon.classList.add("ri-menu-line");
    }
  });
});

/* =========================
   REVEAL ON SCROLL
========================= */
const revealOnScroll = () => {
  const windowHeight = window.innerHeight;

  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;

    if (elementTop < windowHeight - 80) {
      element.classList.add("show");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

/* =========================
   HOME PAGE MENU FILTER
========================= */
if (menuTabs.length && menuCards.length) {
  menuTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-filter");

      menuTabs.forEach((btn) => btn.classList.remove("active"));
      tab.classList.add("active");

      menuCards.forEach((card) => {
        const category = card.getAttribute("data-category");

        if (filter === "all" || category === filter) {
          card.classList.remove("hide");
        } else {
          card.classList.add("hide");
        }
      });
    });
  });
}

/* =========================
   MENU PAGE FILTER
========================= */
if (menuPageTabs.length && menuGroups.length) {
  menuPageTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const selectedMenu = tab.getAttribute("data-menu");

      menuPageTabs.forEach((btn) => btn.classList.remove("active"));
      tab.classList.add("active");

      menuGroups.forEach((group) => {
        const category = group.getAttribute("data-menu-category");

        if (selectedMenu === "all" || category === selectedMenu) {
          group.classList.remove("hide-group");
        } else {
          group.classList.add("hide-group");
        }
      });
    });
  });
}
/* =========================
   GALLERY PAGE FILTER
========================= */
const galleryPageTabs = document.querySelectorAll(".gallery-page-tab");
const galleryPageItems = document.querySelectorAll(".gallery-page-item");

if (galleryPageTabs.length && galleryPageItems.length) {
  galleryPageTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const selectedGallery = tab.getAttribute("data-gallery");

      galleryPageTabs.forEach((btn) => btn.classList.remove("active"));
      tab.classList.add("active");

      galleryPageItems.forEach((item) => {
        const category = item.getAttribute("data-gallery-category");

        if (selectedGallery === "all" || category === selectedGallery) {
          item.classList.remove("hide-gallery");
        } else {
          item.classList.add("hide-gallery");
        }
      });
    });
  });
}