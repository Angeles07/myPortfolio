(() => {
  const nav = document.querySelector(".navbar");
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const progress = document.getElementById("scroll-progress");
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  const yearEl = document.getElementById("year");
  const revealEls = document.querySelectorAll(".reveal");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projects = document.querySelectorAll(".project-item");
  const contactForm = document.querySelector(".contact-form");
  const formStatus = document.querySelector(".form-status");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const closeMobileNav = () => {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const open = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => closeMobileNav());
  });

  const updateActiveLink = () => {
    const marker = window.scrollY + 160;
    const nearBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 8;
    let currentId = "home";

    if (nearBottom && sections.length) {
      currentId = sections[sections.length - 1].id;
    } else {
      sections.forEach((section) => {
        if (section.offsetTop <= marker) {
          currentId = section.id;
        }
      });
    }

    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("active", isActive);
    });
  };

  const updateProgress = () => {
    if (!progress) return;
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const value = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = `${value}%`;
  };

  const updateScrollTop = () => {
    if (!scrollTopBtn) return;
    scrollTopBtn.classList.toggle("show", window.scrollY > 300);
  };

  const updateNavShadow = () => {
    if (!nav) return;
    nav.classList.toggle("scrolled", window.scrollY > 40);
  };

  const revealOnScroll = () => {
    revealEls.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight - 80) {
        el.classList.add("show");
      }
    });
  };

  const onScroll = () => {
    updateActiveLink();
    updateProgress();
    updateScrollTop();
    updateNavShadow();
    revealOnScroll();
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("load", onScroll);
  onScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const interestsSection = document.getElementById("interests");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const preserveY = window.scrollY;
      const anchorTop = interestsSection
        ? interestsSection.getBoundingClientRect().top
        : 0;

      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");

      projects.forEach((project) => {
        const match =
          filter === "all" || project.getAttribute("data-category") === filter;
        project.classList.toggle("hide", !match);
      });

      if (interestsSection) {
        const drift = interestsSection.getBoundingClientRect().top - anchorTop;
        if (Math.abs(drift) > 1) {
          // Browser may clamp scrollY when the page shortens; nudge back.
          window.scrollTo(0, window.scrollY - drift);
        }
      }
    });
  });

  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const firstName = contactForm.querySelector('[name="first_name"]');
      const lastName = contactForm.querySelector('[name="last_name"]');
      const email = contactForm.querySelector('[name="email"]');
      const message = contactForm.querySelector('[name="message"]');
      const fields = [firstName, lastName, email, message];

      fields.forEach((field) => field.classList.remove("is-invalid"));

      let valid = true;
      fields.forEach((field) => {
        if (!field.value.trim()) {
          field.classList.add("is-invalid");
          valid = false;
        }
      });

      if (email && email.value.trim() && !isValidEmail(email.value.trim())) {
        email.classList.add("is-invalid");
        valid = false;
      }

      if (!valid) {
        if (formStatus) {
          formStatus.textContent = "Please fill in all fields with a valid email.";
          formStatus.className = "form-status error";
        }
        return;
      }

      if (formStatus) {
        formStatus.textContent = "Sending…";
        formStatus.className = "form-status";
      }

      try {
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: new FormData(contactForm),
          headers: { Accept: "application/json" },
        });

        if (!response.ok) {
          throw new Error("Request failed");
        }

        contactForm.reset();
        if (formStatus) {
          formStatus.textContent = "Message sent. Thank you!";
          formStatus.className = "form-status success";
        }
      } catch (error) {
        if (formStatus) {
          formStatus.textContent =
            "Unable to send right now. Please email angelesmuntasir@gmail.com.";
          formStatus.className = "form-status error";
        }
      }
    });
  }
})();
