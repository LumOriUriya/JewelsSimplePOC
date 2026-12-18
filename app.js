(function () {
  const B = window.BRAND, I = window.I18N, t = I.t, L = I.lang;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ils = (n) => "₪" + Number(n).toLocaleString(L === "ar" ? "en-US" : L);
  const root = document.documentElement;
  const CATS = ["rings", "necklaces", "earrings", "bracelets"];
  const CAT_IMG = { rings: "img/ring3.jpg", necklaces: "img/neck2.jpg", earrings: "img/ear1.jpg", bracelets: "img/brace1.jpg" };
  const SB_HEAD = { apikey: window.DB.key, Authorization: `Bearer ${window.DB.key}`, "Accept-Profile": B.schema };
  const DEFAULT_LOGO = B.logo.img;
  root.dataset.palette = B.palette;
  $("hero").classList.toggle("hero-full", !!B.hero.full); // set in the HTML too (no layout shift)

  // ---------- brand settings from the admin panel (cached, refreshed from the DB) ----------
  function mergeSettings(s) {
    if (!s) return;
    if (s.logo_img) B.logo.img = s.logo_img;
    if (s.logo_text) B.logo.text = s.logo_text;
    // demo: no phone is shown anywhere (no tel: links), so a phone in the settings is ignored
    if (s.whatsapp !== undefined && s.whatsapp !== null) B.whatsapp = String(s.whatsapp).replace(/\D/g, "");
    for (const [lg, o] of Object.entries(s.text || {})) {
      B.text[lg] = B.text[lg] || {};
      for (const [k, v] of Object.entries(o || {})) if (v && !(/^(address|street)$/.test(k) && /example|sample|הדוגמה|דוגמה|примерн|المثال/i.test(v))) B.text[lg][k] = v;
    }
  }
  try { mergeSettings(JSON.parse(localStorage.getItem(`brand:${B.id}`) || "null")); } catch (e) {}

  // ---------- language picker ----------
  $("langSel").innerHTML = I.langs.map((l) => `<option value="${l}" lang="${l}"${l === L ? " selected" : ""}>${I.native[l]}</option>`).join("");
  $("langSel").onchange = (e) => I.set(e.target.value);

  // ---------- contact (WhatsApp if configured, otherwise phone) ----------
  const CAL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="1"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>';
  // no phone on the demo: every contact button opens the visit form (which sends on WhatsApp once the admin sets a number)
  const contact = () => ({ href: "#visit", label: t("bookBtn"), icon: CAL, wa: false, book: true });
  const NEWTAB = () => `<span class="sr-only"> ${esc(t("newTab"))}</span>`;
  function setLink(el, c, html) {
    el.href = c.href; el.innerHTML = html + (c.wa ? NEWTAB() : "");
    if (c.book) el.dataset.book = ""; else delete el.dataset.book;
    if (c.wa) { el.target = "_blank"; el.rel = "noopener"; } else el.removeAttribute("target");
  }

  // ---------- brand: logo, text, contact, rating ----------
  function renderBrand() {
    I.apply();
    document.title = `${t("name")} · ${t("tagline")}`;
    const keep = B.logo.keep && B.logo.img === DEFAULT_LOGO; // the default gold logo is shown as is
    const logoHtml = B.logo.img
      ? `<img class="${keep ? "keep" : "mono"}" src="${esc(B.logo.img)}" alt="" />`
      : `<b class="foil">${esc(t("name"))}</b><small lang="en" dir="ltr" aria-hidden="true">${esc(B.logo.text)}</small>`;
    [$("logo"), $("footLogo")].forEach((el) => { el.innerHTML = logoHtml; el.classList.toggle("has-img", !!B.logo.img); });
    // text logo: its own words are the name (an aria-label would differ from the visible text); image logo: labelled
    B.logo.img ? $("logo").setAttribute("aria-label", t("name")) : $("logo").removeAttribute("aria-label");
    $("footLogo").setAttribute("aria-hidden", "true");

    const r = B.rating;
    document.querySelectorAll("[data-rating]").forEach((el) => (el.hidden = !r)); // no rating: hide every rating spot
    if (r) {
      const revTxt = r.count ? t("reviewsN", { n: r.count }) : t("reviews");
      $("heroRating").innerHTML = `<span class="stars" aria-hidden="true">★★★★★</span><span class="sr-only">${esc(t("ratingLabel", { v: r.value }))}</span><span aria-hidden="true"><b>${r.value.toFixed(1)}</b> ${esc(t("onGoogle"))}</span><span>· ${esc(revTxt)}</span>`;
      $("factRating").textContent = r.value.toFixed(1);
      $("factReviews").textContent = r.count ? r.count + "+" : "—";
      $("score").innerHTML = `<span aria-hidden="true">${r.value.toFixed(1)}</span><span class="sr-only">${esc(t("ratingLabel", { v: r.value }))}</span>`;
      $("scoreText").textContent = r.count ? t("scoreText", { n: r.count }) : t("scoreTextNoN");
    }

    const maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(B.mapsQuery);
    $("reviewsLink").href = maps; $("visitNav").href = maps;
    $("map").href = maps; // a photo card that opens Google Maps (the embedded map rendered blank)
    $("hours").tBodies[0].innerHTML = B.hours.map(([d, h]) => `<tr><th scope="row">${esc(t(d))}</th><td dir="ltr">${esc(h || t("closed"))}</td></tr>`).join("");
    $("hours").hidden = !B.hours.length;
    $("footHours").textContent = B.hours.slice(0, 2).map(([d, h]) => `${t(d)} ${h}`).join(" · ");
    const general = contact();
    setLink($("headerCta"), general, `<span>${esc(t("bookBtn"))}</span>`);
    setLink($("visitCall"), general, general.icon + esc(general.label));
    setLink($("footBook"), general, esc(general.label));
    setLink($("bespokeCta"), general, esc(t("bespokeCta"))); $("bespokeCta").dataset.topic = "3";
    setLink($("fab"), general, general.icon); $("fab").setAttribute("aria-label", t("bookBtn"));
    // internal pages keep the chosen shop
    document.querySelectorAll('a[href^="accessibility.html"]').forEach((a) => (a.href = "accessibility.html?shop=" + encodeURIComponent(B.id)));
  }
  $("bespokeImg").src = B.images.bespoke; $("aboutImg").src = B.images.about;
  renderBrand();

  // ---------- light / dark mode ----------
  function applyMode(mode, save) {
    root.dataset.mode = mode;
    if (save) localStorage.setItem("simpleMode", mode);
    const h = B.hero[mode];
    if ($("heroImg").getAttribute("src") !== h.img) $("heroImg").src = h.img; // the default is already in the HTML
    $("hero").dataset.focus = h.focus; $("hero").dataset.mfocus = h.mfocus;
    $("modeBtn").setAttribute("aria-pressed", String(mode === "dark"));
    dispatchEvent(new Event("themechange"));
  }
  applyMode(root.dataset.mode === "light" ? "light" : "dark", false);
  root.classList.remove("js-wait");
  $("modeBtn").onclick = () => applyMode(root.dataset.mode === "dark" ? "light" : "dark", true);

  // ---------- motion: one button stops the sparkles, the gold shimmer and every animation ----------
  function setMotion(on, save) {
    root.dataset.motion = on ? "on" : "off";
    if (save) localStorage.setItem("siteMotion", root.dataset.motion);
    const b = $("motionBtn");
    b.classList.toggle("paused", !on);
    b.setAttribute("aria-pressed", String(!on));
    b.setAttribute("aria-label", t(on ? "motionOff" : "motionOn"));
    b.title = t(on ? "motionOff" : "motionOn");
  }
  setMotion(root.dataset.motion !== "off", false);
  $("motionBtn").onclick = () => setMotion(root.dataset.motion === "off", true);

  // ---------- admin account button: shows "manage" when LumOriUriya is signed in ----------
  (function account() {
    const btn = $("acctBtn");
    btn.addEventListener("click", () => localStorage.setItem("adminShop", B.id));
    try {
      const ref = new URL(window.DB.url).hostname.split(".")[0];
      const sess = JSON.parse(localStorage.getItem(`sb-${ref}-auth-token`) || "null");
      const email = (sess?.user?.email || "").toLowerCase();
      if (email === "lumoriuriya@gmail.com" && sess.expires_at * 1000 > Date.now() - 7 * 864e5) {
        btn.classList.add("on");
        $("acctLabel").textContent = t("manage"); btn.setAttribute("aria-label", t("manage")); btn.title = email;
        const pic = sess.user.user_metadata?.avatar_url;
        if (pic) btn.querySelector("svg").outerHTML = `<img src="${esc(pic)}" alt="" referrerpolicy="no-referrer" />`;
      }
    } catch (e) {}
  })();

  // the floating contact button stays away from the hero's own buttons
  new IntersectionObserver(([e]) => $("fab").classList.toggle("is-off", e.isIntersecting), { threshold: 0.35 }).observe($("hero"));

  // header turns solid after the hero
  const header = $("header");
  const onScroll = () => header.classList.toggle("solid", scrollY > innerHeight * 0.85);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- categories ----------
  let cat = "all";
  $("cats").innerHTML = CATS.map((c) => `<a class="cat reveal" href="#collection" data-cat="${c}"><img src="${CAT_IMG[c]}" alt="" loading="lazy" />
      <span class="cat-label"><span><small>${esc(t("catK_" + c))}</small><b>${esc(t(c))}</b></span><i aria-hidden="true">←</i></span></a>`).join("");
  $("cats").addEventListener("click", (e) => { const a = e.target.closest(".cat"); if (a) { cat = a.dataset.cat; render(); } });

  // ---------- collection (catalog is in Hebrew; translations by id from brands.js) ----------
  const tr = (p) => {
    const x = L !== "he" && B.products?.[L]?.[p.id];
    return x ? { ...p, name: x[0] || p.name, metal: x[1] || p.metal, stone: x[2] || p.stone, tag: p.tag ? x[3] || p.tag : "", he: false } : { ...p, he: L !== "he" };
  };
  let products = (window.PRODUCTS || []).map(tr);
  const heAttr = (p) => (p.he ? ' lang="he" dir="rtl"' : "");
  function render() {
    $("tabs").innerHTML = ["all", ...CATS].map((id) => `<button class="tab${id === cat ? " on" : ""}" type="button" data-id="${id}" aria-pressed="${id === cat}">${esc(t(id))}</button>`).join("");
    const list = products.filter((p) => cat === "all" || p.cat === cat);
    $("grid").innerHTML = list.map((p, i) => `
      <article class="card reveal${list.length >= 3 && i === list.length - 1 && (list.length - 3) % 3 === 1 ? " solo" : ""}" data-id="${p.id}">
        <div class="card-media">
          ${p.tag ? `<span class="card-tag"${heAttr(p)}>${esc(p.tag)}</span>` : ""}
          <img src="${esc(p.img)}" alt="" loading="lazy" />
          <span class="card-cta" aria-hidden="true">${esc(t("cardCta"))}</span>
        </div>
        <div class="card-info">
          <div><h3><button class="card-link" type="button"${heAttr(p)}>${esc(p.name)}</button></h3><p class="meta"${heAttr(p)}>${esc(p.metal)}${p.stone ? " · " + esc(p.stone) : ""}</p></div>
          <span class="price"><bdi dir="ltr">${ils(p.price)}</bdi></span>
        </div>
      </article>`).join("");
    $("grid").classList.toggle("asym", list.length >= 3); // one large piece, two stacked beside it, then rows of three
    observe();
  }
  $("tabs").addEventListener("click", (e) => {
    const b = e.target.closest(".tab");
    if (b) { cat = b.dataset.id; render(); $("tabs").querySelector(`[data-id="${cat}"]`).focus(); }
  });

  // ---------- product modal ----------
  const modal = $("modal");
  let opener = null;
  $("grid").addEventListener("click", (e) => {
    const c = e.target.closest(".card");
    const p = c && products.find((x) => String(x.id) === c.dataset.id);
    if (!p) return;
    opener = c.querySelector(".card-link");
    $("modalImg").src = p.img; $("modalImg").alt = p.name;
    $("modalCat").textContent = t(p.cat);
    $("modalName").textContent = p.name; p.he ? $("modalName").setAttribute("lang", "he") : $("modalName").removeAttribute("lang");
    $("modalPrice").innerHTML = `<bdi dir="ltr">${esc(ils(p.price))}</bdi>`;
    $("modalSpecs").innerHTML = [[t("pdMetal"), p.metal], p.stone && [t("pdStones"), p.stone], [t("pdCert"), t("pdCertVal")], [t("pdAvail"), t("pdAvailVal")]]
      .filter(Boolean).map(([k, v]) => `<li><span>${esc(k)}</span><span>${esc(v)}</span></li>`).join("");
    const ct = contact();
    setLink($("modalCta"), ct, ct.icon + esc(t("fitCta")));
    $("modalCta").dataset.topic = "4"; $("modalCta").dataset.piece = p.name;
    modal.showModal();
  });
  $("modalClose").onclick = () => modal.close();
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
  modal.addEventListener("close", () => { if (opener && document.contains(opener)) opener.focus(); });

  // ---------- reveal on scroll ----------
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0.12 });
  function observe() {
    document.querySelectorAll(".reveal:not(.in)").forEach((el, i) => { el.style.transitionDelay = (i % 3) * 0.08 + "s"; io.observe(el); });
  }
  document.querySelectorAll(".values-grid > div, .about-text, .about-media, .bespoke-text, .faq > div").forEach((el) => el.classList.add("reveal"));

  // ---------- catalog + settings from "LumOU DB" (this shop's schema); built-in data if unreachable ----------
  async function loadProducts() {
    if (!B.schema) return render(); // demo brand without a database: built-in catalog
    try {
      const r = await fetch(`${window.DB.url}/rest/v1/products?select=*&active=eq.true&order=sort.asc,id.asc`, { headers: SB_HEAD });
      if (!r.ok) throw new Error(r.status);
      const rows = await r.json();
      if (rows.length) products = rows.map((x) => tr({ id: x.id, name: x.name, cat: x.category, metal: x.metal, stone: x.stone, price: x.price, tag: x.tag || "", img: x.img }));
    } catch (e) { console.warn("catalog: using built-in demo data", e); }
    render();
  }
  async function loadSettings() {
    if (!B.schema) return;
    try {
      const r = await fetch(`${window.DB.url}/rest/v1/settings?select=data&id=eq.1`, { headers: SB_HEAD });
      if (!r.ok) return; // no settings table yet: keep brands.js defaults
      const row = (await r.json())[0];
      if (!row) return;
      localStorage.setItem(`brand:${B.id}`, JSON.stringify(row.data || {}));
      mergeSettings(row.data); renderBrand();
    } catch (e) {}
  }
  render();
  loadProducts(); loadSettings();

  // ---------- visit form: opened by every "book a visit" button; WhatsApp when the admin set a number, a demo note otherwise ----------
  const book = $("book"), bookForm = $("bookForm");
  let bookOpener = null;
  const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  $("bookDate").min = today.toISOString().slice(0, 10);
  function openBook(topic, piece, from) {
    bookOpener = from || document.activeElement;
    if (modal.open) modal.close();
    bookForm.hidden = false; $("bookDone").hidden = true;
    if (topic) $("bookTopicSel").value = topic;
    $("bookNoteIn").value = piece ? t("bookAbout", { p: piece }) : $("bookNoteIn").value;
    $("bookSendLabel").textContent = t(B.whatsapp ? "bookSendWa" : "bookSend");
    book.showModal();
    $("bookNameIn").focus();
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-book]");
    if (!a) return;
    e.preventDefault();
    if (root.classList.contains("menu-on")) document.querySelector(".menu-btn")?.click();
    openBook(a.dataset.topic, a.dataset.piece, a);
  });
  $("bookClose").onclick = () => book.close();
  book.addEventListener("click", (e) => { if (e.target === book) book.close(); });
  book.addEventListener("close", () => { if (bookOpener && document.contains(bookOpener) && bookOpener.offsetParent) bookOpener.focus(); });
  bookForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const sel = (id) => { const x = $(id); return x.options[x.selectedIndex].text; };
    const d = $("bookDate").value ? new Date($("bookDate").value + "T12:00:00").toLocaleDateString(L === "ar" ? "ar-EG" : L, { weekday: "long", day: "numeric", month: "long" }) : "—";
    if (B.whatsapp) {
      const msg = t("waBook", { n: $("bookNameIn").value.trim(), d, t: sel("bookTimeSel"), s: sel("bookTopicSel"), note: $("bookNoteIn").value.trim() });
      window.open(`https://wa.me/${B.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
      book.close();
    } else { bookForm.hidden = true; $("bookDone").hidden = false; $("bookDone").focus(); } // demo: nothing is sent or stored
  });

  // ---------- process: numbered steps, a dot stepper and leader lines from each step to the ring ----------
  const bes = $("bespoke"), steps = [...document.querySelectorAll(".steps li")], lead = $("leadLines"), bImg = $("bespokeImg");
  const ANCH = [[0.72, 0.42], [0.54, 0.24], [0.33, 0.58], [0.27, 0.73]]; // ring parts in dark4.jpg: setting, centre stone, baguette band, polished shank
  function drawLeads() {
    if (!lead || !bImg.naturalWidth) return;
    const R = bes.getBoundingClientRect(), mr = bImg.getBoundingClientRect();
    if (mr.width < 10 || matchMedia("(max-width: 1000px)").matches) { lead.innerHTML = ""; return; }
    // the image is object-fit: cover, centred: map photo fractions to screen
    const iw = bImg.naturalWidth, ih = bImg.naturalHeight, sc = Math.max(mr.width / iw, mr.height / ih);
    const ox = mr.left + (mr.width - iw * sc) / 2, oy = mr.top + (mr.height - ih * sc) / 2;
    const rtl = document.documentElement.dir === "rtl";
    const edge = rtl ? mr.left : mr.right; // the image edge next to the text column
    lead.setAttribute("viewBox", `0 0 ${R.width} ${R.height}`);
    lead.innerHTML = steps.map((li, i) => {
      const dot = li.querySelector(".step-dot").getBoundingClientRect();
      const sx = (rtl ? dot.left - 6 : dot.right + 6) - R.left, sy = dot.top + dot.height / 2 - R.top;
      const ax = ox + ANCH[i][0] * iw * sc - R.left, ay = oy + ANCH[i][1] * ih * sc - R.top;
      const ex = edge - R.left + (rtl ? 1 : -1) * 28;
      const len = Math.abs(ex - sx) + Math.hypot(ax - ex, ay - sy);
      return `<polyline points="${sx.toFixed(1)},${sy.toFixed(1)} ${ex.toFixed(1)},${sy.toFixed(1)} ${ax.toFixed(1)},${ay.toFixed(1)}" style="--len:${len.toFixed(0)};--d:${i * 0.22}s"/><circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="3.5" style="--d:${i * 0.22 + 0.5}s"/>`;
    }).join("");
  }
  if (lead) {
    bImg.complete ? drawLeads() : bImg.addEventListener("load", drawLeads);
    addEventListener("resize", drawLeads);
    if (document.fonts) document.fonts.ready.then(drawLeads);
    new IntersectionObserver(([e]) => { if (e.isIntersecting) { drawLeads(); bes.classList.add("drawn"); } }, { threshold: 0.35 }).observe(bes);
  }

  // ---------- hero headline: the words fill one after another, once ----------
  (function heroWords() {
    const h = $("heroTitle");
    if (!h || h.querySelector(".hw")) return;
    let i = 0;
    h.innerHTML = h.textContent.split(/(\s+)/).map((w) => (/^\s*$/.test(w) ? w : `<span class="hw" style="--i:${i++}">${esc(w)}</span>`)).join("");
    if (root.dataset.motion !== "off") h.classList.add("fill");
  })();
})();

// a newer deploy (version.json) reloads the page once, so nobody keeps seeing a cached build
(function () {
  if (!window.BUILD || !window.fetch) return;
  fetch("version.json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (v) {
    if (!v || !v.build || v.build <= window.BUILD) return;
    var k = "build:" + location.pathname;
    try { if (sessionStorage.getItem(k) === v.build) return; sessionStorage.setItem(k, v.build); } catch (e) { return; }
    location.reload();
  }).catch(function () {});
})();
