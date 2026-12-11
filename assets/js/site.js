// Shared header, footer and small effects used on every page.
// Theme: the visitor's choice is remembered; otherwise follow the system setting.
(function () {
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  const dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
})();

(function () {
  const P = window.PROFILE;
  const page = document.body.dataset.page || "";
  const nav = [
    ["research", "research.html", "Research"],
    ["papers", "papers.html", "Papers"],
    ["thoughts", "thoughts.html", "Thoughts"],
    ["cv", "cv.html", "CV"],
    ["photos", "photography.html", "Photography and travel"],
  ];

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="wrap">
      <div class="head-left">
        ${page !== "home" ? `<button class="back-btn" id="back-btn" aria-label="Go back">←<span class="bt"> back</span></button>` : ""}
        <a class="brand" href="index.html" aria-label="Home">
          <img src="assets/img/butterfly.webp" alt="">
          <span class="brand-name" id="brand-name">${P.name}</span>
        </a>
      </div>
      <div class="head-right">
        <button class="menu-btn" id="menu-btn" aria-label="Menu">menu</button>
        <nav class="nav" id="nav">
          ${nav.filter(([k]) => k !== "photos" || P.showPhotography).map(([k, h, t]) => `<a href="${h}" class="${k === page ? "active" : ""}">${t}</a>`).join("")}
        </nav>
        <button class="theme-btn" id="theme-btn" aria-label="Switch between light and dark mode"></button>
      </div>
    </div>`;
  document.body.prepend(header);

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="wrap">
      <div>© ${new Date().getFullYear()} ${P.name}, known as Rathin · <a href="mailto:${P.email}">${P.email}</a></div>
      <div class="links">${P.links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join("")}</div>
    </div>`;
  document.body.append(footer);

  const bb = document.getElementById("back-btn");
  if (bb) bb.onclick = () => (history.length > 1 ? history.back() : (location.href = "index.html"));
  const tb = document.getElementById("theme-btn");
  const SUN = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';
  const MOON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  const paint = () => { const d = document.documentElement.dataset.theme === "dark"; tb.innerHTML = d ? SUN : MOON; tb.title = d ? "Light mode" : "Dark mode"; };
  paint();
  tb.onclick = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
    paint();
    window.dispatchEvent(new Event("themechange"));
  };
  // Visitor counting with GoatCounter, switched on by setting PROFILE.goatcounter.
  if (P.goatcounter && location.hostname.endsWith("github.io")) {
    const g = document.createElement("script");
    g.async = true; g.src = "https://gc.zgo.at/count.js";
    g.dataset.goatcounter = `https://${P.goatcounter}.goatcounter.com/count`;
    document.body.appendChild(g);
  }
  document.getElementById("menu-btn").onclick = () => document.getElementById("nav").classList.toggle("open");

  // Butterfly effect on the name: a small nudge, iterated through the
  // logistic map, sends each letter somewhere very different.
  const nameEl = document.getElementById("brand-name");
  nameEl.innerHTML = [...nameEl.textContent].map((c) => (c === " " ? " " : `<span>${c}</span>`)).join("");
  const letters = [...nameEl.querySelectorAll("span")];
  const brand = nameEl.parentElement;
  brand.addEventListener("mousemove", (e) => {
    const r = nameEl.getBoundingClientRect();
    let z = Math.min(0.999, Math.max(0.001, (e.clientX - r.left) / r.width));
    letters.forEach((s, i) => {
      z = 3.99 * z * (1 - z);
      const dx = (z - 0.5) * 22 * Math.abs(Math.sin(i * 1.7 + z * 9));
      const dy = (z - 0.5) * 16;
      s.style.transform = `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) rotate(${((z - 0.5) * 40).toFixed(0)}deg)`;
      s.style.color = z > 0.8 ? "var(--blue)" : "";
    });
  });
  brand.addEventListener("mouseleave", () => letters.forEach((s) => { s.style.transform = ""; s.style.color = ""; }));

  // Fade sections in as they scroll into view.
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();

// Helpers shared by pages.
window.SITE = {
  theme(id) { return (window.THEMES || []).find((t) => t.id === id); },
  authors(list) {
    return list.map((a) => (/R\. ?N\. Das/.test(a) ? `<b>${a}</b>` : a)).join(", ");
  },
  esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); },
  links(p) {
    const L = [];
    if (p.arxiv) L.push(`<a href="https://arxiv.org/abs/${p.arxiv}" target="_blank" rel="noopener">arXiv:${p.arxiv}</a>`);
    if (p.doi) L.push(`<a href="https://doi.org/${p.doi}" target="_blank" rel="noopener">journal</a>`);
    if (p.code) L.push(`<a href="${p.code}" target="_blank" rel="noopener">code</a>`);
    return L.join("");
  },
  math(el) {
    if (window.renderMathInElement) renderMathInElement(el, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }], throwOnError: false });
  },
};
