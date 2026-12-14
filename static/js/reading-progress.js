(() => {
  const bar = document.getElementById("reading-progress");
  const article = document.querySelector("main > article");

  function update() {
    const end =
      article.getBoundingClientRect().bottom +
      window.scrollY -
      window.innerHeight;
    const progress =
      end > 0 ? Math.min(1, Math.max(0, window.scrollY / end)) : 0;
    bar.style.transform = `scaleX(${progress})`;
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  window.addEventListener("pageshow", update);
  new ResizeObserver(update).observe(article);
  update();
})();
