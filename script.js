// CodeByInspiration portfolio interactions
const roles = [
  "B.Tech CSE Student",
  "Aspiring Developer",
  "Curious Problem Solver",
  "Always Learning"
];

const typedRole = document.getElementById("typed-role");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typedRole && !reduceMotion) {
  let roleIndex = 0;
  let charIndex = roles[0].length;
  let deleting = false;

  function typeRole() {
    const current = roles[roleIndex];

    if (deleting) {
      charIndex--;
      typedRole.textContent = current.slice(0, charIndex);
    } else {
      charIndex++;
      typedRole.textContent = current.slice(0, charIndex);
    }

    let delay = deleting ? 38 : 75;

    if (!deleting && charIndex === current.length) {
      deleting = true;
      delay = 1450;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 350;
    }

    window.setTimeout(typeRole, delay);
  }

  window.setTimeout(typeRole, 1500);
}

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

// Reveal sections as they enter the viewport.
const revealTargets = document.querySelectorAll(
  ".section-heading, .about-grid, .section-intro, .stack-card, .project-card, .timeline-item, .contact-content"
);

if ("IntersectionObserver" in window && !reduceMotion) {
  revealTargets.forEach((element) => element.classList.add("reveal"));

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((element) => observer.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("visible"));
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
