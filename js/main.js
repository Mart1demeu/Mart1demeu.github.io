/* Rendu du site à partir de js/content.js — pas besoin de modifier ce fichier
   pour mettre à jour le contenu. */
{
  const S = window.SITE || {};
  const $ = (id) => document.getElementById(id);

  /* ---------- langues (FR / EN) ---------- */
  const UI = {
    en: { skip: "Skip to content", about: "About", work: "Work", experience: "Experience", education: "Education", skills: "Skills", beyond: "Beyond", notebook: "Notebook", notebookT: "Notebook", notebookNote: "Letters and numbers: what I read, what I calculate.", more: "Read more",
      hello: "Hello, I'm", discover: "Discover my work", touch: "Get in touch", now: "Currently", updated: "Updated", aboutT: "About me",
      workT: "Selected work", experienceT: "Experience", educationT: "Education", skillsT: "Skills", beyondT: "Beyond work",
      beyondNote: "The person behind the CV.", talk: "Let's talk.", copy: "Copy", copied: "Copied ✓", copyFail: "Select & copy", top: "Back to top ↑",
      all: "All", goal: "Goal", role: "My role", results: "Results", code: "Code", demo: "Live demo", paper: "Read the note",
      highlight: "Highlight", blog: "Blog", writingT: "Writing", allPostsR: "All posts →", linksTodo: "Liens GitHub / démo à ajouter", photoTodo: "Photo à ajouter : assets/portrait.jpg" },
    fr: { skip: "Aller au contenu", about: "À propos", work: "Projets", experience: "Expériences", education: "Formation", skills: "Compétences", beyond: "Au-delà", notebook: "Carnet", notebookT: "Carnet", notebookNote: "Lettres et chiffres : ce que je lis, ce que je calcule.", more: "Lire la suite",
      hello: "Bonjour, je suis", discover: "Découvrir mon travail", touch: "Me contacter", now: "En ce moment", updated: "Mis à jour", aboutT: "Qui suis-je ?",
      workT: "Projets choisis", experienceT: "Expériences", educationT: "Formation", skillsT: "Compétences", beyondT: "Au-delà du parcours",
      beyondNote: "La personne derrière le CV.", talk: "Parlons-en.", copy: "Copier", copied: "Copié ✓", copyFail: "Sélectionne et copie", top: "Haut de page ↑",
      all: "Tous", goal: "Objectif", role: "Mon rôle", results: "Résultats", code: "Code", demo: "Démo", paper: "Lire la note",
      highlight: "Fait marquant", blog: "Blog", writingT: "Publications", allPostsR: "Toutes les publications →", linksTodo: "Liens GitHub / démo à ajouter", photoTodo: "Photo à ajouter : assets/portrait.jpg" }
  };
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
  const qLang = new URLSearchParams(location.search).get("lang");
  let lang = [qLang, store.get("lang"), (S.meta || {}).defaultLang, "fr"].find((x) => x === "fr" || x === "en");
  const u = (k) => UI[lang][k] ?? k;
  // valeur de contenu : chaîne, ou { fr, en }
  const L = (v) => (v && typeof v === "object" && !Array.isArray(v)) ? (v[lang] ?? v.en ?? v.fr ?? "") : v;

  /* ---------- helpers ---------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isPh = (s) => /\[\[/.test(String(L(s) ?? ""));
  // texte -> HTML échappé, avec les [[placeholders]] encadrés
  // En ligne (github.io), les [[placeholders]] sont masqués aux visiteurs ;
  // ajoute ?edit à l'adresse pour les voir surlignés.
  const LIVE = /\.github\.io$/.test(location.hostname) && !new URLSearchParams(location.search).has("edit");
  const t = (s) => LIVE
    ? esc(String(L(s) ?? "").replace(/\s*\[\[(.+?)\]\]\s*/g, " ").trim())
    : esc(L(s)).replace(/\[\[(.+?)\]\]/g, '<span class="ph" title="À compléter dans js/content.js">$1</span>');
  const plain = (s) => String(L(s) ?? "").replace(/\[\[(.+?)\]\]/g, LIVE ? "" : "$1");
  const has = (s) => String(L(s) ?? "").replace(LIVE ? /\[\[(.+?)\]\]/g : /$^/, "").trim() !== "";
  const okUrl = (u) => has(u) && !isPh(u) && /^(https?:|mailto:|assets\/|\.\/)/.test(u);

  const ICONS = {
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5A11.5 11.5 0 0 0 8.36 22.9c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 2H3.55C2.7 2 2 2.7 2 3.55v16.9C2 21.3 2.7 22 3.55 22h16.9c.85 0 1.55-.7 1.55-1.55V3.55C22 2.7 21.3 2 20.45 2zM8 19H5V9.5h3V19zM6.5 8.2a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5zM19 19h-3v-4.6c0-1.1-.02-2.5-1.52-2.5-1.52 0-1.76 1.19-1.76 2.42V19h-3V9.5h2.88v1.3h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.52 2 3.52 4.6V19z"/></svg>',
    cv: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm7 1.5V8h4.5L13 3.5zM8 12v2h8v-2H8zm0 4v2h8v-2H8z"/></svg>',
    email: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2.3V17h16V7.3l-8 5.6-8-5.6zM5.6 7l6.4 4.5L18.4 7H5.6z"/></svg>'
  };

  const img = (src, alt) => okUrl(src) ? `<img src="${esc(src)}" alt="${esc(plain(alt))}" loading="lazy">` : "";

  /* ---------- liens sociaux ---------- */
  const LK = (S.person && S.person.links) || {};
  const socialList = () => [
    ["linkedin", "LinkedIn", LK.linkedin],
    ["github", "GitHub", LK.github],
    ["email", "Email", LK.email ? (isPh(LK.email) ? LK.email : "mailto:" + LK.email) : ""],
    ["cv", "CV (PDF)", LK.cv]
  ].filter((x) => has(x[2]) && !(LIVE && isPh(x[2]))).map(([k, name, url]) => okUrl(url)
    ? `<li><a href="${esc(url)}"${/^(http|assets\/)/.test(url) ? ' target="_blank" rel="noopener"' : ""}>${ICONS[k]}${name}</a></li>`
    : `<li><a href="#contact" aria-disabled="true">${ICONS[k]}<span class="ph" title="Lien à ajouter dans js/content.js">${name}</span></a></li>`
  ).join("");

  const P = S.person || {};
  const filters = $("filters");
  let activeCat = "*";

  const render = () => {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = u(el.dataset.i18n); });

  /* ---------- HERO ---------- */
  $("firstName").innerHTML = t(P.firstName);
  $("lastName").innerHTML = t(P.lastName);
  $("navName").textContent = [P.firstName, P.lastName].filter((x) => has(x) && !isPh(x)).map(plain).join(" ");
  $("tagline").innerHTML = t(P.tagline);
  $("interests").innerHTML = (P.interests || []).map((i) => `<li>${t(i)}</li>`).join("");
  $("interests").hidden = !(P.interests || []).length;
  $("location").innerHTML = t(P.location);
  // liens (LinkedIn, GitHub, email, CV) : une seule fois, dans la section Contact
  $("heroSocials").hidden = true;
  $("portrait").innerHTML = okUrl(P.photo)
    ? `<img src="${esc(P.photo)}" alt="Portrait de ${esc(plain(P.firstName))}">`
    : `<span class="initials" aria-hidden="true">${esc(plain(P.firstName).charAt(0))}${isPh(P.lastName) ? "" : esc(plain(P.lastName).charAt(0))}</span><figcaption>${u("photoTodo")}</figcaption>`;

  /* ---------- CURRENTLY ---------- */
  const C = S.currently || {};
  $("nowUpdated").innerHTML = has(C.updated) ? u("updated") + " " + t(C.updated) : "";
  $("now").hidden = !(C.items || []).length;
  $("nowList").innerHTML = (C.items || []).map((i) => `<div><dt>${t(i.label)}</dt><dd>${t(i.text)}</dd></div>`).join("");

  /* ---------- ABOUT ---------- */
  const A = S.about || {};
  $("aboutLead").innerHTML = t(A.lead);
  $("aboutParas").innerHTML = (A.paragraphs || []).map((p) => `<p>${t(p)}</p>`).join("");
  $("steps").innerHTML = (A.steps || []).map((st) => `<li><p class="sw">${t(st.when)}</p><h3>${t(st.title)}</h3><p>${t(st.text)}</p></li>`).join("");
  $("steps").hidden = !(A.steps || []).length;
  $("facts").hidden = !(A.facts || []).length;
  $("facts").innerHTML = (A.facts || []).map((f) => `<div><dt>${t(f.k)}</dt><dd>${t(f.v)}</dd></div>`).join("");

  /* ---------- PROJECTS ---------- */
  // en ligne, un projet sans titre réel (ex. thèse pas encore renseignée) n'est pas affiché
  const projects = (S.projects || []).filter((p) => has(p.title));
  const cats = [...new Set(projects.map((p) => plain(p.category)).filter(has))];
  if (!cats.includes(activeCat)) activeCat = "*";
  filters.innerHTML = cats.length > 1 ? [["*", u("all")], ...cats.map((c) => [c, c])].map(([v, lab]) => `<button type="button" data-c="${esc(v)}" aria-pressed="${v === activeCat}">${esc(lab)}</button>`).join("") : "";
  const row = (k, v) => has(v) ? `<dt>${k}</dt><dd>${t(v)}</dd>` : "";
  const plink = (label, url) => okUrl(url) ? `<a href="${esc(url)}" target="_blank" rel="noopener">${label} ↗</a>` : "";
  $("projects").innerHTML = projects.map((p, i) => {
    const links = (p.post ? `<a href="article.html?a=${encodeURIComponent(p.post)}">${u("paper")} →</a>` : plink(u("paper"), p.paper)) + plink(u("code"), p.repo) + plink(u("demo"), p.demo);
    return `<article class="proj${p.featured ? " featured" : ""}" data-c="${esc(plain(p.category))}"${activeCat !== "*" && plain(p.category) !== activeCat ? " hidden" : ""}>
      <div class="cover">${img(p.image, p.title)}</div>
      <div class="body">
        <p class="meta">${[t(p.category), t(p.year), t(p.context)].filter(Boolean).map((x, j) => `<span${j ? "" : ' class="cat"'}>${x}</span>`).join("")}</p>
        <h3>${t(p.title)}</h3>
        <p class="sum">${t(p.summary)}</p>
        <dl>${row(u("goal"), p.problem)}${row(u("role"), p.role)}${row(u("results"), p.results)}</dl>
        <ul class="tags" aria-label="Technologies">${(p.tech || []).filter(has).map((x) => `<li>${t(x)}</li>`).join("")}</ul>
        <div class="plinks">${links}</div>
      </div>
    </article>`;
  }).join("");

  const logos = (l, name) => {
    const list = (Array.isArray(l) ? l : [l]).filter(okUrl);
    return list.length ? `<div class="logos">${list.map((src) => `<span class="logo"><img src="${esc(src)}" alt="${esc(plain(name))}" loading="lazy"></span>`).join("")}</div>` : "";
  };

  /* ---------- EXPERIENCE ---------- */
  $("timeline").innerHTML = (S.experience || []).filter((e) => !(LIVE && e.hidden)).map((e) => `<li class="tl">
    <div class="when"><b>${t(e.dates)}</b>${t(e.location)}</div>
    <span class="dot" aria-hidden="true"></span>
    <div class="what">
      <div class="head">${logos(e.logo, e.org)}<div>
      <h3>${t(e.role)}</h3>
      <p class="org">${t(e.org)}${has(e.type) ? ` <span>· ${t(e.type)}</span>` : ""}</p>
      </div></div>
      <ul class="m">${(e.missions || []).map((m) => `<li>${t(m)}</li>`).join("")}</ul>
      ${has(e.highlight) ? `<p class="hl"><b>${u("highlight")}</b> ${t(e.highlight)}</p>` : ""}
      <ul class="tags" aria-label="Skills developed">${(e.skills || []).filter(has).map((s) => `<li>${t(s)}</li>`).join("")}</ul>
    </div></li>`).join("");

  /* ---------- EDUCATION ---------- */
  $("edu").innerHTML = (S.education || []).map((e) => `<article>
    ${logos(e.logo, e.school)}
    <p class="d">${t(e.dates)} · ${t(e.location)}</p>
    <h3>${t(e.school)}</h3>
    <p class="deg">${t(e.degree)}${has(e.field) ? ` — ${t(e.field)}` : ""}</p>
    ${has(e.note) ? `<p class="note">${t(e.note)}</p>` : ""}
    ${(e.courses || []).length ? `<ul class="tags" aria-label="Courses and projects">${e.courses.map((c) => `<li>${t(c)}</li>`).join("")}</ul>` : ""}
  </article>`).join("");

  /* ---------- SKILLS ---------- */
  $("skillGrid").innerHTML = (S.skills || []).map((g) => `<div class="skill"><h3>${t(g.group)}</h3><ul>
    ${(g.items || []).map((s) => `<li><span>${t(s.name)}</span>${s.level ? `<span class="lvl" role="img" aria-label="Level ${s.level} of 5">${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= s.level ? "f" : ""}"></i>`).join("")}</span>` : ""}</li>`).join("")}
  </ul></div>`).join("");

  /* ---------- CARNET ---------- */
  const NB = S.notebook || [];
  $("notebook").hidden = !NB.length;
  const quoteHtml = (q) => q && has(q.text) ? `<blockquote><p>${t(q.text)}</p><cite>${t(q.src)}</cite></blockquote>` : "";
  $("notes").innerHTML = NB.map((n) => `<article class="note-card${n.feature ? " feature" : ""}">
    ${n.feature ? `<div class="nv nq">${quoteHtml(n.quote)}</div>` : (n.covers || []).length ? `<div class="nv covers">${n.covers.filter(okUrl).map((c) => `<img src="${esc(c)}" alt="" loading="lazy">`).join("")}</div>` : (okUrl(L(n.visual)) ? `<figure class="nv"><img src="${esc(L(n.visual))}" alt="" loading="lazy"></figure>` : "")}
    <div class="nb"><p class="k">${t(n.kind)}</p><h3>${t(n.title)}</h3>
    ${has(n.short) ? `<p class="short">${t(n.short)}</p>` : ""}
    <details><summary>${u("more")}</summary>
      ${has(n.formula) ? `<p class="formula">${t(n.formula)}</p>` : ""}
      ${n.feature ? "" : quoteHtml(n.quote)}
      <p>${t(n.text)}</p></details></div></article>`).join("");

  /* ---------- BEYOND ---------- */
  $("tiles").innerHTML = (S.beyond || []).map((b) => {
    const pic = okUrl(b.image) ? img(b.image, b.title)
      : has(b.sign) ? `<span class="plate">${t(b.sign)}</span>`
      : okUrl(b.logo) ? `<img class="blogo" src="${esc(b.logo)}" alt="${esc(plain(b.title))}" loading="lazy">` : has(b.stat) ? `<span class="stat">${t(b.stat)}</span>` : "";
    return `<article class="tile">
    <div class="pic${okUrl(b.image) ? "" : " navy"}">${pic}</div>
    <div class="tb"><p class="k">${t(b.kind)}</p><h3>${t(b.title)}</h3>
    ${has(b.short) ? `<p class="short">${t(b.short)}</p><details><summary>${u("more")}</summary><p>${t(b.text)}</p></details>` : `<p>${t(b.text)}</p>`}</div></article>`;
  }).join("");
  $("gallery").innerHTML = (S.gallery || []).filter((g) => okUrl(g.src)).map((g) => `<figure class="ph-item">
    <img src="${esc(g.src)}" alt="${esc(plain(g.alt))}" loading="lazy" decoding="async">${has(g.caption) ? `<figcaption>${t(g.caption)}</figcaption>` : ""}</figure>`).join("");

  /* ---------- DERNIÈRES PUBLICATIONS ---------- */
  const posts = (window.POSTS || []).filter((p) => !(LIVE && p.draft) && p.home !== false).sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 3);
  $("writing").hidden = !posts.length;
  const fmtDate = (d) => { const [y, m, j] = String(d).split("-").map(Number); return new Date(y, (m || 1) - 1, j || 1).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", j ? { day: "numeric", month: "long", year: "numeric" } : { month: "long", year: "numeric" }); };
  $("latestPosts").innerHTML = posts.map((p) => `<li class="post-item"><a href="article.html?a=${encodeURIComponent(p.slug)}">
    <p class="pmeta"><span class="cat">${t(p.type)}</span><time datetime="${esc(p.date)}">${esc(fmtDate(p.date))}</time></p>
    <h2>${t(p.title)}</h2><p class="psum">${t(p.summary)}</p></a></li>`).join("");

  /* ---------- CONTACT ---------- */
  $("pitch").innerHTML = t((S.contact || {}).pitch);
  const mail = $("mail");
  mail.innerHTML = t(LK.email);
  if (okUrl("mailto:" + LK.email) && !isPh(LK.email)) mail.href = "mailto:" + LK.email;
  $("contactSocials").innerHTML = socialList();
  $("footName").textContent = `© ${new Date().getFullYear()} ${plain(P.firstName)} ${isPh(P.lastName) ? "" : plain(P.lastName)}`.trim();

  /* ---------- SEO : titre, description, données structurées ---------- */
  const M = S.meta || {};
  if (has(M.title) && !isPh(M.title)) document.title = M.title;
  if (has(M.description) && !isPh(M.description)) document.querySelectorAll('meta[name="description"],meta[property="og:description"]').forEach((m) => m.setAttribute("content", plain(M.description)));
  const ld = document.createElement("script");
  ld.type = "application/ld+json";
  ld.textContent = JSON.stringify({
    "@context": "https://schema.org", "@type": "Person",
    name: [P.firstName, P.lastName].filter((x) => has(x) && !isPh(x)).join(" "),
    url: isPh(M.url) ? undefined : M.url,
    sameAs: [LK.linkedin, LK.github].filter(okUrl)
  });
  document.querySelectorAll('script[type="application/ld+json"]').forEach((x) => x.remove());
  document.head.appendChild(ld);

  /* ---------- barre des placeholders (disparaît quand tout est rempli) ---------- */
  const n = document.querySelectorAll("main .ph").length;
  $("phbar").hidden = !n;
  $("phCount").textContent = `${n} éléments à compléter`;
  // logos carrés ou verticaux : cadre plus étroit
  document.querySelectorAll(".logo img").forEach((im) => {
    const fit = () => { if (im.naturalWidth && im.naturalWidth / im.naturalHeight < 1.4) im.parentElement.classList.add("sq"); };
    if (im.complete) fit(); else im.addEventListener("load", fit);
  });
  }; // fin render()

  render();

  /* ---------- interactions ---------- */
  filters.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    activeCat = b.dataset.c;
    filters.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    document.querySelectorAll(".proj").forEach((card) => { card.hidden = activeCat !== "*" && card.dataset.c !== activeCat; });
  });
  $("langBtn").addEventListener("click", () => {
    lang = lang === "fr" ? "en" : "fr";
    store.set("lang", lang);
    render();
  });
  $("copyMail").addEventListener("click", async (ev) => {
    const b = ev.currentTarget;
    try { await navigator.clipboard.writeText(plain(LK.email)); b.textContent = u("copied"); }
    catch { b.textContent = u("copyFail"); }
    setTimeout(() => (b.textContent = u("copy")), 2000);
  });

  /* ---------- navigation : fond au scroll + section active ---------- */
  const nav = $("nav");
  const hero = document.querySelector(".hero");
  const navObs = new IntersectionObserver(([e]) => nav.classList.toggle("solid", !e.isIntersecting), { rootMargin: "-70px 0px 0px 0px" });
  navObs.observe(hero);
  const navLinks = [...document.querySelectorAll(".links a")];
  const secObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id && !a.classList.contains("cta")));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => secObs.observe(s));

  $("phToggle").addEventListener("click", (ev) => {
    const off = document.body.classList.toggle("hide-ph");
    ev.currentTarget.textContent = off ? "Afficher les repères" : "Masquer les repères";
  });
}
