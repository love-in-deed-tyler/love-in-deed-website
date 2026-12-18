// Small touches on every page: the header gets a shadow once you scroll, cards tilt toward the
// mouse, and sections fade up as they scroll into view. Skipped for people who turn off motion.
(() => {
  const header = document.querySelector("header");
  const shadow = () => header && header.classList.toggle("scrolled", scrollY > 4);
  // The homepage header floats over the photo, so the photo keeps room for it.
  const room = () => header && document.documentElement.style.setProperty("--header", `${header.offsetHeight}px`);
  addEventListener("resize", room);
  room();
  addEventListener("scroll", shadow, { passive: true });
  shadow();

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Fade up. Only hidden once this script runs, so nothing is lost if it doesn't.
  const parts = document.querySelectorAll(
    "main h1, main .lead, main .tile, main .photo, main .steps li, main .facts, main .visit, main .note, main #apply, main section > h2, body > section"
  );
  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("in");
      seen.unobserve(entry.target);
    }
  }, { rootMargin: "0px 0px -8% 0px" });
  parts.forEach((el, i) => {
    if (el.closest(".reveal") ) return; // already inside one that fades
    el.classList.add("reveal");
    el.style.setProperty("--delay", `${(i % 3) * 70}ms`);
    seen.observe(el);
  });

  // Tilt, only with a mouse. Never on the form, where it would get in the way.
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  for (const card of document.querySelectorAll(".tile, .photo")) {
    if (card.querySelector("form, input")) continue;
    card.classList.add("tilt");
    card.addEventListener("pointermove", (e) => {
      const box = card.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width - 0.5;
      const y = (e.clientY - box.top) / box.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-2px)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  }
})();
