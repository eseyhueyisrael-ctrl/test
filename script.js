// Reveal hidden sections when they scroll into view
document.addEventListener("DOMContentLoaded", () => {
  const hiddenElements = document.querySelectorAll(".hidden");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0   // reveal as soon as the section starts entering the viewport
  });

  hiddenElements.forEach(el => observer.observe(el));
});
