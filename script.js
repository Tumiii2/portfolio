const faders = document.querySelectorAll(".fade-in-section");

const appearOptions = {
  threshold: 0.2,
};

const appearOnScroll = new IntersectionObserver(function (entries, observer) {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach((fader) => {
  appearOnScroll.observe(fader);
});

const navBar = document.querySelector(".nav-bar");

const updateNavScrollState = () => {
  if (!navBar) return;
  navBar.classList.toggle("scrolled", window.scrollY > 10);
};

window.addEventListener("scroll", updateNavScrollState, { passive: true });
updateNavScrollState();
