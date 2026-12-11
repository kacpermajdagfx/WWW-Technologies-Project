const fontButtons = document.querySelectorAll(".font-switcher button");
fontButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.documentElement.style.fontSize = btn.dataset.size + "%";
    fontButtons.forEach((b) => b.setAttribute("aria-pressed", b === btn));
  });
});

//Obrot pierscionka
const hero = document.getElementById("hero");
const ring = document.getElementById("ring");

if (hero && ring) {
  const frames = [];
  for (let i = 31; i <= 61; i++) {
    const src = "img/animacja-hero/00" + i + ".webp";
    frames.push(src);
    new Image().src = src;
  }

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (!reduceMotion) {
    window.addEventListener("scroll", () => {
      const scrolled = -hero.getBoundingClientRect().top;
      const maxScroll = hero.offsetHeight - window.innerHeight;
      const progress = Math.min(Math.max(scrolled / maxScroll, 0), 1); // 0-1
      const index = Math.round(progress * (frames.length - 1));
      ring.src = frames[index];
    });
  }
}
