/* Café Cintería — carta (pensada para abrirse desde el QR en el móvil) */
{
  const ICONS = {
    cup: '<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z"/><path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 3c0 1.5 1 1.5 1 3M12 3c0 1.5 1 1.5 1 3"/>',
    leaf: '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Z"/><path d="M5 19 13 11"/>',
    bread: '<path d="M5 10a4 4 0 0 1 2-7h10a4 4 0 0 1 2 7v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9Z"/><path d="M9 13h6"/>',
    waffle: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16"/>'
  };

  const ids = MENU.map((m) => m.id);
  let current = ids.includes(location.hash.slice(1)) ? location.hash.slice(1) : ids[0];

  const slug = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  function priceHTML(it) {
    if (it.extra != null) return `<span class="price">+${money(it.extra)}</span>`;
    if (Array.isArray(it.p)) {
      const [h, w] = it.p;
      return `<span class="price cols"><span>${h != null ? money(h) : ""}</span><span>${money(w)}</span></span>`;
    }
    return `<span class="price">${money(it.p)}${it.portion ? `<small>${tr(TEXT.portion)}</small>` : ""}</span>`;
  }

  function rowHTML(it, i) {
    return `<li class="row reveal" style="--d:${Math.min(i, 8) * 0.03}s">
      ${it.img ? `<img class="row-thumb" src="${it.img}" alt="" loading="lazy">` : ""}
      <div class="row-main">
        <div class="row-top"><span class="row-name">${esc(tr(it.n))}</span><span class="leader" aria-hidden="true"></span>${priceHTML(it)}</div>
        ${it.d ? `<p class="row-desc">${esc(tr(it.d))}</p>` : ""}
      </div>
    </li>`;
  }

  function catHTML(c) {
    const id = slug(c.title.es);
    let h = `<section class="cat" id="s-${id}"><h2>${esc(tr(c.title))}</h2>${c.note ? `<p class="cat-note">${esc(tr(c.note))}</p>` : ""}`;
    if (c.combos) {
      h += `<div class="combos">` + c.combos.map((k, i) => {
        const inner = `<span class="combo-n">${tr(TEXT.combo)} ${k.n}</span><span class="combo-t">${esc(tr(k.t))}</span><span class="combo-d">${esc(tr(k.d))}</span><span class="combo-p">${money(k.p)}</span>`;
        return k.img
          ? `<div class="combo combo-feature reveal"><img src="${k.img}" alt="" loading="lazy"><div class="combo-in">${inner}</div></div>`
          : `<div class="combo reveal" style="--d:${i * 0.04}s">${inner}</div>`;
      }).join("") + `</div>`;
    } else {
      if (c.half) h += `<div class="cols-head"><span>${tr(TEXT.half)}</span><span>${tr(TEXT.whole)}</span></div>`;
      h += `<ul class="list">${c.items.map(rowHTML).join("")}</ul>`;
    }
    if (c.chips) c.chips.forEach((g) => {
      h += `<p class="chips-label">${esc(tr(g.label))}</p><div class="chips">${g.list[lang].map((x) => `<span>${esc(x)}</span>`).join("")}</div>`;
    });
    if (c.after) h += `${c.chips ? `<p class="chips-label">${tr(TEXT.extraLabel)}</p>` : ""}<ul class="list list-after">${c.after.map(rowHTML).join("")}</ul>`;
    if (c.tip) h += `<p class="tip">${esc(tr(c.tip))}</p>`;
    return h + `</section>`;
  }

  function renderNav() {
    $("#bottom-nav").innerHTML = MENU.map((m) => `
      <button type="button" data-id="${m.id}" class="${m.id === current ? "on" : ""}" aria-current="${m.id === current ? "page" : "false"}">
        <svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[m.icon]}</svg><span>${esc(tr(m.tab))}</span>
      </button>`).join("");
  }

  function renderSection(dir = 0) {
    const sec = MENU.find((m) => m.id === current);
    const img = $("#cat-hero-img");
    if (img.getAttribute("src") !== sec.img) { img.classList.remove("show"); img.src = sec.img; }
    $("#cat-title").textContent = tr(sec.tab);
    $("#jump").innerHTML = sec.cats.length > 1
      ? sec.cats.map((c) => `<a href="#s-${slug(c.title.es)}">${esc(tr(c.title).split(" · ")[0])}</a>`).join("")
      : "";
    $("#jump").hidden = sec.cats.length < 2;
    const box = $("#menu-content");
    box.innerHTML = `<div class="panel" style="--from:${dir * 24}px">${sec.cats.map(catHTML).join("")}</div>`;
    observeReveal(box);
    spy();
  }

  /* Marca en la barra de apartados el que se está viendo */
  let spyIO;
  function spy() {
    if (spyIO) spyIO.disconnect();
    if (!("IntersectionObserver" in window)) return;
    spyIO = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const a = $(`#jump a[href="#${en.target.id}"]`);
      if (!a) return;
      document.querySelectorAll("#jump a.on").forEach((x) => x.classList.remove("on"));
      a.classList.add("on");
      const jump = $("#jump");
      jump.scrollTo({ left: a.offsetLeft - 16, behavior: "smooth" });
    }), { rootMargin: "-130px 0px -60% 0px" });
    document.querySelectorAll(".cat").forEach((s) => spyIO.observe(s));
  }

  function render(dir) {
    applyText();
    renderToday();
    renderNav();
    renderSection(dir);
  }

  function go(id) {
    if (id === current || !ids.includes(id)) return;
    const dir = ids.indexOf(id) > ids.indexOf(current) ? 1 : -1;
    current = id;
    try { history.replaceState(null, "", "#" + id); } catch (e) {}
    renderNav();
    renderSection(dir);
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  /* La barra de apartados se pega justo debajo de la cabecera, mida lo que mida */
  const setTopbarH = () => document.documentElement.style.setProperty("--tb", $(".topbar").offsetHeight - 1 + "px");
  setTopbarH();
  window.addEventListener("resize", setTopbarH, { passive: true });

  /* Imagen de cabecera con fundido al cargar */
  $("#cat-hero-img").addEventListener("load", (e) => e.target.classList.add("show"));
  if ($("#cat-hero-img").complete) $("#cat-hero-img").classList.add("show");

  /* Barra inferior */
  $("#bottom-nav").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) go(b.dataset.id);
  });

  /* Accesos rápidos a cada apartado */
  $("#jump").addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    e.preventDefault();
    const t = document.getElementById(a.getAttribute("href").slice(1));
    if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 118, behavior: "smooth" });
  });

  /* Deslizar a izquierda / derecha para cambiar de categoría */
  let sx = 0, sy = 0, track = false;
  const main = $("#menu-content");
  main.addEventListener("touchstart", (e) => {
    if (e.target.closest(".chips, .jump")) { track = false; return; }
    sx = e.touches[0].clientX; sy = e.touches[0].clientY; track = true;
  }, { passive: true });
  main.addEventListener("touchend", (e) => {
    if (!track) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.8) {
      const i = ids.indexOf(current) + (dx < 0 ? 1 : -1);
      if (i >= 0 && i < ids.length) go(ids[i]);
    }
  }, { passive: true });

  /* Idioma */
  document.querySelector(".lang").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.dataset.lang === lang) return;
    setLang(b.dataset.lang);
    render(0);
  });

  /* Botón subir */
  const top = $("#to-top");
  window.addEventListener("scroll", () => top.classList.toggle("on", window.scrollY > 700), { passive: true });
  top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  window.addEventListener("hashchange", () => { const h = location.hash.slice(1); if (ids.includes(h)) go(h); });

  render(0);
}
