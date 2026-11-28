
// MOBILE NAVIGATION
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.setAttribute("aria-expanded", "false");

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      navLinks.classList.remove("open");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

// TYPEWRITER EFFECT
const typeTarget = document.querySelector(".typewriter");

const phrases = [
  "creative digital experiences",
  "responsive websites",
  "thoughtful user interfaces",
  "ideas into real projects"
];

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (typeTarget && !reduceMotion) {
  let phraseIndex = 0;
  let letterIndex = phrases[0].length;
  let deleting = true;

  function typeLoop() {
    const phrase = phrases[phraseIndex];

    if (deleting) {
      letterIndex--;
      typeTarget.textContent = phrase.slice(0, letterIndex);

      if (letterIndex <= 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typeLoop, 350);
        return;
      }

      setTimeout(typeLoop, 35);
    } else {
      const nextPhrase = phrases[phraseIndex];

      letterIndex++;
      typeTarget.textContent = nextPhrase.slice(0, letterIndex);

      if (letterIndex >= nextPhrase.length) {
        deleting = true;
        setTimeout(typeLoop, 1500);
        return;
      }

      setTimeout(typeLoop, 65);
    }
  }

  setTimeout(typeLoop, 1500);
}

// SCROLL REVEAL ANIMATION
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });

  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

// BACK TO TOP
const backToTop = document.querySelector(".back-to-top");

if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  }, { passive: true });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth"
    });
  });
}

// AUTOMATIC CURRENT YEAR
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}
