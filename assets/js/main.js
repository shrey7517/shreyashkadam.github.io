document.addEventListener("DOMContentLoaded", () => {
  // Mobile hamburger menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Resume preview modal
  const viewResumeBtn = document.getElementById("viewResumeBtn");
  const closeResumeBtn = document.getElementById("closeResumeBtn");
  const resumeModal = document.getElementById("resumeModal");

  if (viewResumeBtn && resumeModal) {
    viewResumeBtn.addEventListener("click", () => {
      resumeModal.classList.add("open");
    });
  }

  if (closeResumeBtn && resumeModal) {
    closeResumeBtn.addEventListener("click", () => {
      resumeModal.classList.remove("open");
    });
  }

  if (resumeModal) {
    resumeModal.addEventListener("click", (event) => {
      if (event.target === resumeModal) {
        resumeModal.classList.remove("open");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && resumeModal.classList.contains("open")) {
        resumeModal.classList.remove("open");
      }
    });
  }

  // Scroll reveal observer (for sections & browsers without CSS scroll-driven animation)
  const animatedEls = document.querySelectorAll(
    ".section-animate, .animate-left, .animate-right"
  );

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    animatedEls.forEach((el) => el.classList.add("visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -30px 0px" }
    );

    animatedEls.forEach((el) => observer.observe(el));
  }
});
