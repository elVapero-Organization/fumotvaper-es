(() => {
  const $ = (s) => document.querySelector(s), modal = $("#ageModal"), yes = $("#yesBtn"), no = $("#noBtn");
  if (!modal.hidden) { document.body.style.overflow = "hidden"; yes.focus(); }
  yes.addEventListener("click", () => {
    try { localStorage.setItem("adulto", "si"); } catch (_) {}
    modal.hidden = true;
    document.body.style.overflow = "";
  });
  no.addEventListener("click", () => { location.href = "https://www.google.es"; });
  modal.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    e.preventDefault();
    (document.activeElement === yes ? no : yes).focus();
  });

  const burger = $("#hamburger"), nav = $("#nav");
  const menu = (open) => { nav.classList.toggle("active", open); burger.classList.toggle("active", open); burger.setAttribute("aria-expanded", open); };
  burger.addEventListener("click", () => menu(!nav.classList.contains("active")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) menu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") menu(false); });
})();
(() => {
  const q = document.querySelector("#buscar");
  if (!q) return;
  const rows = [...document.querySelectorAll("#tabla tbody tr")], btns = [...document.querySelectorAll(".filter-btn")], count = document.querySelector("#count"), none = document.querySelector("#none");
  const flat = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  document.querySelector(".tools").hidden = false;
  let g = "";
  const run = () => {
    const words = flat(q.value).split(/\s+/).filter(Boolean);
    let n = 0;
    rows.forEach((r) => {
      const t = flat(r.cells[0].textContent);
      r.hidden = !((!g || r.dataset.g === g) && words.every((w) => t.includes(w)));
      if (!r.hidden) n++;
    });
    count.textContent = n + (n === 1 ? " sabor" : " sabores");
    none.hidden = n > 0;
  };
  q.addEventListener("input", run);
  btns.forEach((b) => b.addEventListener("click", () => {
    g = b.dataset.g;
    btns.forEach((x) => x.setAttribute("aria-pressed", x === b));
    run();
  }));
})();
