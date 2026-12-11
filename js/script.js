const fontButtons = document.querySelectorAll(".font-switcher button");
fontButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.documentElement.style.fontSize = btn.dataset.size + "%";
    fontButtons.forEach((b) => b.setAttribute("aria-pressed", b === btn));
  });
});
