// Donate page: the counters and the "what your gift does" slider.
// Every number lives here. Change them in this one place.
const GIVING = {
  sample: true, // true shows a "Sample numbers" label on the goal bar. Set to false once the real goal is in.
  zeffy: "https://www.zeffy.com/en-US/donation-form/donate-to-love-in-deed",
  costPerBag: 300 / 104, // $25 a month = 2 bags every Wednesday for a year (104 bags for $300)
  bagsPerFamily: 2,
  // 2026 totals, January 1 to December 16 (47 Wednesdays). Families = half the bags (2 bags each, counting every visit).
  counters: [
    { value: 13766, label: "bags of food handed out" },
    { value: 6883, label: "family visits, 2 bags each" },
    { value: 26900, label: "meals served" },
    { value: 6700, label: "kids fed" },
  ],
  countersNote: "January 1 to December 16, 2026 · 47 Wednesdays · 100% volunteer",
  goal: { year: 2027, raised: 4250, target: 30000, monthlyGivers: 38 },
};

(() => {
  const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
  const count = (n, one, many) => `${n.toLocaleString("en-US")} ${n === 1 ? one : many}`;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Sample label
  for (const el of document.querySelectorAll("[data-sample]")) el.hidden = !GIVING.sample;

  // Counters count up the first time they scroll into view.
  const showNumber = (el, n, short) =>
    (el.textContent = short && n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : Math.round(n).toLocaleString("en-US"));
  const counters = document.getElementById("counters");
  if (counters) {
    counters.innerHTML = GIVING.counters
      .map((c) => `<p class="tile"><strong data-to="${c.value}"${c.short ? " data-short" : ""}>0</strong> ${c.label}</p>`)
      .join("");
    counters.insertAdjacentHTML("afterend", `<p class="asof">${GIVING.countersNote}</p>`);
    const run = (el) => {
      const to = Number(el.dataset.to), short = "short" in el.dataset;
      if (still) return showNumber(el, to, short);
      const start = performance.now(), ms = 1600;
      const step = (now) => {
        const t = Math.min(1, (now - start) / ms);
        showNumber(el, to * (1 - Math.pow(1 - t, 3)), short);
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const watch = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { run(e.target); watch.unobserve(e.target); }
    });
    counters.querySelectorAll("strong").forEach((el) => watch.observe(el));
  }

  // Goal bar
  const goal = document.getElementById("goal");
  if (goal) {
    const g = GIVING.goal, pct = Math.min(100, (g.raised / g.target) * 100);
    goal.querySelector("[data-raised]").textContent = money(g.raised);
    goal.querySelector("[data-target]").textContent = money(g.target);
    goal.querySelector("[data-year]").textContent = g.year;
    goal.querySelector("[data-givers]").textContent = count(g.monthlyGivers, "monthly giver", "monthly givers");
    const bar = goal.querySelector(".bar");
    bar.setAttribute("aria-valuenow", Math.round(pct));
    const fill = bar.querySelector("i");
    const set = () => (fill.style.width = `${pct}%`);
    if (still) set();
    else new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { set(); o.disconnect(); } }).observe(bar);
  }

  // The slider. Steps aren't even, so $25 to $100 isn't squeezed into a sliver.
  const calc = document.getElementById("calc");
  if (!calc) return;
  const steps = [10, 15, 20, 25, 30, 40, 50, 75, 100, 150, 200, 250, 300, 400, 500, 750, 1000];
  const slider = calc.querySelector("input[type=range]");
  slider.max = steps.length - 1;
  slider.value = steps.indexOf(25);
  const out = {
    big: calc.querySelector("[data-big]"), what: calc.querySelector("[data-what]"), more: calc.querySelector("[data-more]"),
    amount: calc.querySelector("[data-amount]"), bags: calc.querySelector(".bags"), give: calc.querySelector("[data-give]"),
  };
  const bag = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 8V6a4 4 0 0 1 8 0v2h3l1 14H4L5 8h3Zm2 0h4V6a2 2 0 0 0-4 0v2Z"/></svg>';
  const MAX_ICONS = 60;

  const draw = () => {
    const amount = steps[slider.value];
    const monthly = calc.querySelector("input[name=how]:checked").value === "monthly";
    const perWednesday = GIVING.costPerBag * GIVING.bagsPerFamily; // one family, one Wednesday
    let families, big, what, more;
    if (monthly) {
      const bagsYear = Math.round((amount * 12) / GIVING.costPerBag);
      families = (amount * 12) / (perWednesday * 52);
      if (families < 1) {
        big = count(bagsYear, "bag", "bags");
        what = "of food over a year";
      } else {
        const n = Math.round(families);
        big = (Number.isInteger(families) ? "" : "About ") + count(n, "family", "families");
        what = "fed every Wednesday for a whole year";
      }
      more = families < 1 ? `${money(amount * 12)} a year` : `${money(amount * 12)} a year · ${bagsYear.toLocaleString("en-US")} bags of food`;
    } else {
      // Count bags first, so the families and bags never disagree.
      const bags = Math.round(amount / GIVING.costPerBag);
      families = Math.floor(bags / GIVING.bagsPerFamily);
      if (families < 2) {
        big = count(bags, "bag", "bags");
        what = "of food for families this Wednesday";
        more = "";
      } else {
        big = (bags % GIVING.bagsPerFamily ? "About " : "") + count(families, "family", "families");
        what = "go home with 2 bags of food";
        more = `${bags.toLocaleString("en-US")} bags of food`;
      }
    }
    out.amount.textContent = money(amount);
    slider.setAttribute("aria-valuetext", `${money(amount)} ${monthly ? "a month" : "one time"}`);
    out.big.textContent = big;
    out.what.textContent = what;
    out.more.textContent = more;
    out.give.textContent = `Give ${money(amount)} ${monthly ? "monthly" : "now"}`;

    // One icon per family (2 bags each).
    const icons = Math.max(1, Math.round(families));
    out.bags.innerHTML =
      bag.repeat(Math.min(icons, MAX_ICONS)) +
      (icons > MAX_ICONS ? `<span>+${(icons - MAX_ICONS).toLocaleString("en-US")} more</span>` : "");
    for (const b of calc.querySelectorAll("[data-pick]")) b.setAttribute("aria-pressed", String(Number(b.dataset.pick) === amount));
  };

  slider.addEventListener("input", draw);
  calc.addEventListener("change", draw);
  for (const b of calc.querySelectorAll("[data-pick]")) {
    b.addEventListener("click", () => { slider.value = steps.indexOf(Number(b.dataset.pick)); draw(); });
  }
  draw();

  // Carry the slider's amount into the Zeffy form and its link. Zeffy reads "amount" from the address but doesn't
  // document it, and has nothing for monthly or one time: the form opens on whatever Zeffy's own settings say (monthly).
  const link = document.querySelector("[data-zeffy]");
  const once = document.querySelector("[data-once]");
  const withAmount = (address) => {
    const url = new URL(address);
    url.searchParams.set("amount", steps[slider.value]);
    return url.href;
  };
  let filled, wait, tries = 0;
  const soon = () => { clearTimeout(wait); wait = setTimeout(fill, 600); };
  const fill = () => {
    clearTimeout(wait);
    once.hidden = calc.querySelector("input[name=how]:checked").value === "monthly";
    link.href = withAmount(GIVING.zeffy);
    const frame = document.querySelector("#give iframe[src]");
    if (!frame && tries++ < 20) soon(); // Zeffy adds its form a moment after the page loads
    if (!frame || filled === slider.value) return;
    filled = slider.value;
    frame.src = withAmount(frame.src);
  };
  calc.addEventListener("input", soon);
  calc.addEventListener("click", soon);
  out.give.addEventListener("click", fill);
  if (document.readyState === "complete") fill();
  else addEventListener("load", fill);
})();
