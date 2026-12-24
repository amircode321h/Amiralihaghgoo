
document.addEventListener("DOMContentLoaded", () => {

  // ==========================
  // MOBILE NAVIGATION
  // ==========================

  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  menuToggle.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("open");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);

  });

  nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      nav.classList.remove("open");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");

    });

  });

  // CLOSE MENU WHEN CLICKING OUTSIDE

  document.addEventListener("click", event => {

    if (
      !nav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      nav.classList.remove("open");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    }

  });


  // ==========================
  // ACTIVE NAVIGATION
  // ==========================

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav a");

  function updateNavigation() {

    let current = "home";

    sections.forEach(section => {

      const sectionTop = section.getBoundingClientRect().top;

      if (sectionTop <= 180) {
        current = section.id;
      }

    });

    navLinks.forEach(link => {

      const active =
        link.getAttribute("href") === "#" + current;

      link.classList.toggle("active", active);

    });

  }

  window.addEventListener("scroll", updateNavigation, {
    passive: true
  });

  updateNavigation();


  // ==========================
  // GLASS HEADER EFFECT
  // ==========================

  const header = document.querySelector(".header");

  function updateHeader() {
    header.classList.toggle("scrolled", window.scrollY > 40);
  }

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  updateHeader();


  // ==========================
  // PROJECT CAROUSEL
  // ==========================

  const track = document.getElementById("projectTrack");

  const nextButton = document.getElementById("nextProject");
  const prevButton = document.getElementById("prevProject");

  const dotsContainer = document.getElementById("carouselDots");

  const cards = Array.from(
    track.querySelectorAll(".project-card")
  );

  let currentIndex = 0;

  // CREATE DOTS

  cards.forEach((card, index) => {

    const dot = document.createElement("button");

    dot.className = "carousel-dot";
    dot.type = "button";

    dot.setAttribute(
      "aria-label",
      "نمایش پروژه " + (index + 1)
    );

    dot.addEventListener("click", () => {

      currentIndex = index;
      updateCarousel();

    });

    dotsContainer.appendChild(dot);

  });

  const dots = Array.from(
    dotsContainer.querySelectorAll(".carousel-dot")
  );


  // UPDATE CAROUSEL

  function updateCarousel() {

    const card = cards[currentIndex];

    card.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center"
    });

    dots.forEach((dot, index) => {

      const active = index === currentIndex;

      dot.classList.toggle("active", active);

      dot.setAttribute("aria-current", active ? "true" : "false");

    });

  }


  // NEXT PROJECT

  nextButton.addEventListener("click", () => {

    currentIndex = (currentIndex + 1) % cards.length;

    updateCarousel();

  });


  // PREVIOUS PROJECT

  prevButton.addEventListener("click", () => {

    currentIndex =
      (currentIndex - 1 + cards.length) % cards.length;

    updateCarousel();

  });


  // INITIAL CAROUSEL

  updateCarousel();


  // ==========================
  // KEYBOARD CAROUSEL
  // ==========================

  track.addEventListener("keydown", event => {

    if (event.key === "ArrowRight") {

      currentIndex =
        (currentIndex + 1) % cards.length;

      updateCarousel();

    }

    if (event.key === "ArrowLeft") {

      currentIndex =
        (currentIndex - 1 + cards.length) % cards.length;

      updateCarousel();

    }

  });


  // ==========================
  // SCROLL REVEAL ANIMATIONS
  // ==========================

  const revealElements = document.querySelectorAll(
    ".project-card, .skill-item, .about-content, " +
    ".about-visual, .contact-card, .info-card"
  );

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => {

      element.classList.add("reveal");

      observer.observe(element);

    });

  }


  // ==========================
  // FOOTER YEAR
  // ==========================

  const footerYear = document.querySelector(".footer-bottom span");

  if (footerYear) {

    footerYear.textContent =
      "© " + new Date().getFullYear() + " Amirali Haghgoo";

  }


  // ==========================
  // GOLD BUTTON INTERACTION
  // ==========================

  document.querySelectorAll(".btn-gold").forEach(button => {

    button.addEventListener("mouseenter", () => {

      button.style.boxShadow =
        "0 0 30px rgba(215,184,117,.45)";

    });

    button.addEventListener("mouseleave", () => {

      button.style.boxShadow = "";

    });

  });


  // ==========================
  // IMAGE FREE DESIGN
  // ==========================

  console.log(
    "Amirali Haghgoo Portfolio Loaded Successfully."
  );

});
