const fontButtons = document.querySelectorAll(".font-switcher button");
fontButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.documentElement.style.fontSize = btn.dataset.size + "%";
    fontButtons.forEach((b) => b.setAttribute("aria-pressed", b === btn));
  });
});

//Obrot pierscionka
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

function ringAnimation(sectionId, imgId, frames, sticky, speed = 1) {
  const section = document.getElementById(sectionId);
  const img = document.getElementById(imgId);
  if (!section || !img || reduceMotion) return;

  frames.forEach((src) => {
    new Image().src = src;
  });

  window.addEventListener("scroll", () => {
    const rect = section.getBoundingClientRect();
    let progress;

    if (sticky) {
      progress = -rect.top / (section.offsetHeight - window.innerHeight);
    } else {
      progress =
        (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
    }

    progress = Math.min(Math.max(progress * speed, 0), 1);
    img.src = frames[Math.round(progress * (frames.length - 1))];
  });
}

const heroFrames = [];
for (let i = 31; i <= 61; i++) {
  heroFrames.push("img/animacja-hero/00" + i + ".webp");
}

const repairFrames = [];
for (let i = 1; i <= 60; i++) {
  repairFrames.push("img/animacja-naprawa/animacja(" + i + ").webp");
}

ringAnimation("hero", "ring", heroFrames, true);
ringAnimation("naprawa", "repairRing", repairFrames, false, 2);

//Modal oferty
const offerModal = document.getElementById("offerModal");

if (offerModal) {
  offerModal.addEventListener("show.bs.modal", (event) => {
    const btn = event.relatedTarget;
    const card = btn.closest(".offer-card");
    const cardImg = card.querySelector("img");

    document.getElementById("offerModalTitle").textContent =
      card.querySelector("h3").textContent;
    document.getElementById("offerModalText").textContent = btn.dataset.text;
    document.getElementById("offerModalImg").src = cardImg.src;
    document.getElementById("offerModalImg").alt = cardImg.alt;
  });
}
