/* Pages Blog (liste) et Article — contenu dans js/posts.js et /posts/*.md */
{
  const POSTS = window.POSTS || [];
  const $ = (id) => document.getElementById(id);
  const UI = {
    fr: { skip: "Aller au contenu", about: "À propos", work: "Projets", experience: "Expériences", education: "Formation", skills: "Compétences", beyond: "Au-delà", blog: "Blog", contactN: "Contact",
      home: "← Accueil", blogT: "Publications", blogIntro: "Articles, notes et travaux de recherche : dette souveraine, finance, énergie et IA.",
      all: "Tous", empty: "Les premières publications arrivent bientôt.", read: "Lire", pdf: "Télécharger le PDF", allPosts: "← Toutes les publications",
      loading: "Chargement…", notFound: "Cet article est introuvable.", loadErr: "Impossible de charger le texte de cet article.", draft: "Brouillon", inLang: "En anglais", min: "min de lecture",
      disclaimer: "Opinions personnelles, publiées à titre d'analyse. Ce texte ne constitue ni un conseil en investissement ni une recommandation d'achat ou de vente, et n'engage aucun employeur, passé ou futur." },
    en: { skip: "Skip to content", about: "About", work: "Work", experience: "Experience", education: "Education", skills: "Skills", beyond: "Beyond", blog: "Blog", contactN: "Contact",
      home: "← Home", blogT: "Writing", blogIntro: "Articles, notes and research: sovereign debt, finance, energy and AI.",
      all: "All", empty: "First posts coming soon.", read: "Read", pdf: "Download the PDF", allPosts: "← All posts",
      loading: "Loading…", notFound: "This post could not be found.", loadErr: "Could not load the text of this post.", draft: "Draft", inLang: "In French", min: "min read",
      disclaimer: "Personal views, published as analysis. This text is not investment advice or a recommendation to buy or sell, and does not represent any past or future employer." }
  };
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
  const qs = new URLSearchParams(location.search);
  let lang = [qs.get("lang"), store.get("lang"), "fr"].find((x) => x === "fr" || x === "en");
  const LIVE = /\.github\.io$/.test(location.hostname) && !qs.has("edit");
  const u = (k) => UI[lang][k] ?? k;
  const L = (v) => (v && typeof v === "object" && !Array.isArray(v)) ? (v[lang] ?? v.fr ?? v.en ?? "") : (v ?? "");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ph = (html) => LIVE ? html.replace(/\s*\[\[(.+?)\]\]\s*/g, " ") : html.replace(/\[\[(.+?)\]\]/g, '<span class="ph">$1</span>');
  const t = (v) => ph(esc(L(v)));
  const fmtDate = (d) => { const [y, m, j] = String(d).split("-").map(Number); return new Date(y, (m || 1) - 1, j || 1).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", j ? { day: "numeric", month: "long", year: "numeric" } : { month: "long", year: "numeric" }); };
  const visible = POSTS.filter((p) => !(LIVE && p.draft)).sort((a, b) => String(b.date).localeCompare(String(a.date)));
  let cat = "*";

  const card = (p) => `<li class="post-item">
    <a href="article.html?a=${encodeURIComponent(p.slug)}">
      <p class="pmeta">${p.flag ? `<img class="flag" src="${esc(p.flag)}" alt="" width="24" height="16">` : ""}<span class="cat">${t(p.type)}</span><time datetime="${esc(p.date)}">${esc(fmtDate(p.date))}</time>${p.lang && p.lang !== lang ? `<span>${u("inLang")}</span>` : ""}${p.draft ? `<span class="draft">${u("draft")}</span>` : ""}</p>
      <h2>${t(p.title)}</h2>
      <p class="psum">${t(p.summary)}</p>
      ${(p.tags || []).length ? `<ul class="tags">${p.tags.map((x) => `<li>${t(x)}</li>`).join("")}</ul>` : ""}
    </a></li>`;

  const renderList = () => {
    const types = [...new Set(visible.map((p) => L(p.type)).filter(Boolean))];
    const f = $("filters");
    f.innerHTML = types.length > 1 ? [["*", u("all")], ...types.map((x) => [x, x])].map(([v, l]) => `<button type="button" data-c="${esc(v)}" aria-pressed="${v === cat}">${esc(l)}</button>`).join("") : "";
    const list = visible.filter((p) => cat === "*" || L(p.type) === cat);
    $("posts").innerHTML = list.length ? list.map(card).join("") : `<li class="empty">${u("empty")}</li>`;
  };

  const renderPost = async () => {
    const p = POSTS.find((x) => x.slug === qs.get("a") && !(LIVE && x.draft));
    const head = $("postHead"), body = $("postBody");
    if (!p) { head.innerHTML = ""; body.innerHTML = `<p>${u("notFound")}</p>`; return; }
    document.title = `${(L(p.title) || "").replace(/\[\[|\]\]/g, "")} — Martin Demeulenaere`;
    const pdf = p.pdf ? `<a class="btn primary" href="${esc(p.pdf)}" target="_blank" rel="noopener">${u("pdf")}</a>` : "";
    head.innerHTML = `<p class="pmeta">${p.flag ? `<img class="flag" src="${esc(p.flag)}" alt="" width="24" height="16">` : ""}<span class="cat">${t(p.type)}</span><time datetime="${esc(p.date)}">${esc(fmtDate(p.date))}</time><span id="rt"></span>${p.lang && p.lang !== lang ? `<span>${u("inLang")}</span>` : ""}</p>
      <h1 class="h1">${t(p.title)}</h1><p class="lead-s">${t(p.summary)}</p>
      ${(p.tags || []).length ? `<ul class="tags">${p.tags.map((x) => `<li>${t(x)}</li>`).join("")}</ul>` : ""}${pdf ? `<div class="actions">${pdf}</div>` : ""}${p.disclaimer ? `<p class="disclaimer">${u("disclaimer")}</p>` : ""}`;
    const file = L(p.file);
    if (!file) { body.innerHTML = ""; return; }
    try {
      const r = await fetch(file, { cache: "no-cache" });
      if (!r.ok) throw new Error(r.status);
      const md = await r.text();
      const words = md.replace(/<!--[\s\S]*?-->/g, "").split(/\s+/).filter(Boolean).length;
      $("rt").textContent = `${Math.max(1, Math.round(words / 220))} ${u("min")}`;
      const html = window.marked ? window.marked.parse(md) : `<pre>${esc(md)}</pre>`;
      const clean = window.DOMPurify ? window.DOMPurify.sanitize(html) : html;
      body.innerHTML = ph(clean);
      body.querySelectorAll("table").forEach((tb) => { const w = document.createElement("div"); w.className = "scroll"; tb.replaceWith(w); w.appendChild(tb); });
      body.querySelectorAll('a[href^="http"]').forEach((a) => { a.target = "_blank"; a.rel = "noopener"; });
      enhance(body);
    } catch { body.innerHTML = `<p class="muted">${u("loadErr")}</p>`; }
  };

  /* ---------- mise en forme des articles ---------- */
  const slug = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const enhance = (body) => {
    // 1. note d'en-tête : premier bloc de citation
    const first = body.firstElementChild;
    if (first && first.tagName === "BLOCKQUOTE") first.classList.add("note");
    // 2. encadré « L'essentiel »
    body.querySelectorAll("h2").forEach((h) => {
      if (/^(l.essentiel|en bref|key takeaways|synth[eè]se ex[eé]cutive)/i.test(h.textContent.trim())) {
        const box = document.createElement("section"); box.className = "keybox";
        h.before(box); box.appendChild(h);
        const stop = (el) => !el || /^H[12]$/.test(el.tagName) || (el.tagName === "P" && el.querySelector("img"));
        while (!stop(box.nextElementSibling)) box.appendChild(box.nextElementSibling);
      }
    });
    // 3. images seules -> figures avec légende
    body.querySelectorAll("p > img:only-child").forEach((img) => {
      const fig = document.createElement("figure"); fig.className = "fig";
      img.parentElement.replaceWith(fig); fig.appendChild(img);
      if (img.alt) { const c = document.createElement("figcaption"); c.textContent = img.alt; fig.appendChild(c); }
    });
    // 4. tableaux : colonnes chiffrées alignées à droite, ligne de total
    body.querySelectorAll("table").forEach((tb) => {
      const rows = [...tb.rows];
      const n = rows[0] ? rows[0].cells.length : 0;
      for (let c = 1; c < n; c++) {
        const cells = rows.slice(1).map((r) => r.cells[c]).filter(Boolean);
        if (cells.length && cells.every((td) => /^[\s−+\-–]*[\d.,]+\s*(%|pts?|pb|Md\$|\$)?(\s*\(.*\))?\s*$/.test(td.textContent.trim()))) rows.forEach((r) => r.cells[c] && r.cells[c].classList.add("num"));
      }
      const last = rows[rows.length - 1];
      if (last && last.cells[0] && last.cells[0].querySelector("strong")) last.classList.add("total");
    });
    // 5. sommaire
    const hs = [...body.querySelectorAll("h2")];
    hs.forEach((h) => { if (!h.id) h.id = slug(h.textContent); });
    const toc = $("toc");
    if (toc && hs.length >= 3) {
      toc.innerHTML = `<details open><summary>${lang === "fr" ? "Sommaire" : "Contents"}</summary><ol>${hs.map((h) => `<li><a href="#${h.id}">${esc(h.textContent)}</a></li>`).join("")}</ol></details>`;
      toc.hidden = false;
      if (matchMedia("(max-width:1099px)").matches) toc.querySelector("details").open = false;
      const links = [...toc.querySelectorAll("a")];
      const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-20% 0px -70% 0px" });
      hs.forEach((h) => obs.observe(h));
    }
  };
  // barre de progression de lecture
  const bar = $("progress");
  if (bar) addEventListener("scroll", () => { const h = document.documentElement; bar.style.transform = `scaleX(${Math.min(1, h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight))})`; }, { passive: true });

  const render = () => {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = u(el.dataset.i18n); });
    if (document.body.dataset.page === "list") renderList(); else renderPost();
    const n = document.querySelectorAll("main .ph").length;
    $("phbar").hidden = !n; $("phCount").textContent = `${n} éléments à compléter`;
  };
  render();

  $("langBtn").addEventListener("click", () => { lang = lang === "fr" ? "en" : "fr"; store.set("lang", lang); render(); });
  const f = $("filters");
  if (f) f.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; cat = b.dataset.c; renderList(); });
}
