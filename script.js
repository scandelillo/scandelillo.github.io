// Reveal sections gently as they enter the viewport
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  const revealTargets = document.querySelectorAll('.section, .project-card');

  revealTargets.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(18px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((el) => observer.observe(el));
}

// Highlight the active nav link based on scroll position
const sections = document.querySelectorAll('main .section, main .hero');
const navLinks = document.querySelectorAll('.nav__links a[href^="#"]');

const highlightNav = () => {
  let currentId = '';
  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 120 && rect.bottom >= 120) {
      currentId = section.id;
    }
  });
  navLinks.forEach((link) => {
    link.style.color = link.getAttribute('href') === `#${currentId}` ? 'var(--ink)' : '';
  });
};

window.addEventListener('scroll', highlightNav, { passive: true });


// ===============================
// Project Galleries
// ===============================

document.querySelectorAll(".project-gallery").forEach(gallery => {

    const mainImage = gallery.querySelector(".project-gallery__main");
    const thumbs = gallery.querySelectorAll(".project-gallery__thumbs img");

    thumbs.forEach(thumb => {

        thumb.addEventListener("click", () => {

            // Actualizar imagen principal
            mainImage.classList.add("fade");

            setTimeout(() => {
                mainImage.src = thumb.src;
                mainImage.classList.remove("fade");
            }, 120);

            // Actualizar miniatura activa
            thumbs.forEach(t => t.classList.remove("active"));
            thumb.classList.add("active");

        });

    });

});