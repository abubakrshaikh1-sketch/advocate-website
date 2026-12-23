/* Builds the page from content.js. You should not need to edit this file. */
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const txt = (s) => esc(s).replace(/\[[^\]]+\]/g, '<span class="ph">$&</span>');
  const isSet = (s) => Boolean(s) && !/\[[^\]]+\]/.test(s);
  const isUrl = (u) => /^https?:\/\//i.test(u || "");
  const ICONS = {
    scales: "M24 6v34M14 42h20M8 13h32M8 13 2 28h12zM40 13l-6 15h12zM2 28c1 5 11 5 12 0M34 28c1 5 11 5 12 0",
    scroll: "M12 6h26v30a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6v-2h22v2a6 6 0 0 0 6 6M12 6v28M18 14h14M18 21h14M18 28h8",
    columns: "M4 16 24 5l20 11zM8 20v18M16 20v18M24 20v18M32 20v18M40 20v18M5 38h38M3 43h42",
    book: "M24 12C18 7 10 7 4 9v30c6-2 14-2 20 3 6-5 14-5 20-3V9c-6-2-14-2-20 3zM24 12v30",
    mic: "M18 8a6 6 0 0 1 12 0v14a6 6 0 0 1-12 0zM11 20v3a13 13 0 0 0 26 0v-3M24 36v8M16 44h16",
    award: "M24 4a13 13 0 1 0 .01 0zM24 10a7 7 0 1 0 .01 0zM16 28l-4 16 12-6 12 6-4-16",
    people: "M24 8a6 6 0 1 0 .01 0zM12 42V32c0-7 24-7 24 0v10M8 16a4 4 0 1 0 .01 0zM40 16a4 4 0 1 0 .01 0zM2 40v-8c0-3 3-5 6-5M46 40v-8c0-3-3-5-6-5",
    search: "M20 6a14 14 0 1 0 .01 0zM30 30l13 13",
    shield: "M24 4 41 10v13c0 11-8 18-17 21C15 41 7 34 7 23V10zM16 24l6 6 11-12",
    check: "M8 25l11 11 21-23",
  };
  const icon = (n, w) => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="${w || 2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICONS[n] || ICONS.scales}"/></svg>`;
  const pic = (src, alt, ic) => src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">` : `<span class="art">${icon(ic, 1.5)}<small>Add your photo here</small></span>`;
  const list = (id, items, fn) => {
    if (items && items.length) { $(id).innerHTML = items.map(fn).join(""); return; }
    const s = $(id).closest("section"); s.hidden = true;
    document.querySelectorAll(`a[href="#${s.id}"]`).forEach((a) => a.remove());
  };

  document.querySelectorAll("[data-text]").forEach((el) => { el.innerHTML = txt(SITE[el.dataset.text]); });
  document.querySelectorAll("[data-hours]").forEach((el) => { el.innerHTML = SITE.hours.map((h) => `<div><dt>${txt(h.day)}</dt><dd>${txt(h.time)}</dd></div>`).join(""); });
  $("monogram").textContent = SITE.name.replace(/^Adv\.?\s*/i, "").replace("[", "").charAt(0);
  $("year").textContent = new Date().getFullYear();
  $("heroImg").innerHTML = SITE.heroImage ? `<img src="${esc(SITE.heroImage)}" alt="${esc(SITE.name)}">` : icon("scales", .5);
  $("aboutImg").innerHTML = pic(SITE.aboutImage, SITE.name, "book");
  $("aboutText").innerHTML = SITE.about.map((p) => `<p>${txt(p)}</p>`).join("");

  list("practice", SITE.practice, (p) => `<article class="card reveal"><div class="ico">${icon(p.icon, 2.5)}</div><h3>${txt(p.title)}</h3><p>${txt(p.text)}</p></article>`);
  list("depthRows", SITE.depth, (d) => `<article class="row reveal"><div class="frame">${pic(d.image, d.title, d.icon)}</div><div><h3>${txt(d.title)}</h3><p>${txt(d.text)}</p><ul>${d.points.map((x) => `<li>${icon("check", 5)}${txt(x)}</li>`).join("")}</ul></div></article>`);
  list("photos", SITE.gallery, (g, i) => `<button type="button" class="photo" data-i="${i}">${pic(g.image, g.title, g.icon)}<span class="cap">${txt(g.title)}</span></button>`);
  list("timeline", SITE.journey, (j) => `<li class="reveal"><span class="stage">${txt(j.stage)}</span><h3>${txt(j.title)}</h3><p>${txt(j.text)}</p></li>`);
  list("faqList", SITE.faq, (f) => `<details><summary>${txt(f.q)}</summary><p>${txt(f.a)}</p></details>`);

  /* Contact details */
  const tel = "tel:" + SITE.phone.replace(/[^\d+]/g, ""), wa = SITE.whatsapp.replace(/\D/g, "");
  $("call").innerHTML = (isSet(SITE.phone) ? `<a class="btn white" href="${esc(tel)}">${esc(SITE.phone)}</a>` : `<span class="btn white">${txt(SITE.phone)}</span>`) +
    (wa ? `<a class="btn line" href="https://wa.me/${wa}" target="_blank" rel="noopener">WhatsApp</a>` : "");
  if (isSet(SITE.phone)) { $("barCall").href = tel; $("barCall").hidden = false; }
  $("subject").innerHTML = '<option value="" disabled selected>Nature of your enquiry</option>' + SITE.subjects.map((s) => `<option>${esc(s)}</option>`).join("");
  $("map").innerHTML = SITE.mapSearch ? `<iframe title="Office location" loading="lazy" src="https://www.google.com/maps?q=${encodeURIComponent(SITE.mapSearch)}&output=embed"></iframe>` : '<span class="ph">[Google Map appears here]</span>';
  $("social").innerHTML = SITE.social.filter((s) => isUrl(s.url)).map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join("");

  $("form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target, data = new FormData(form), d = Object.fromEntries(data), out = $("formStatus");
    if (SITE.formEndpoint) {
      out.textContent = "Sending...";
      try {
        const r = await fetch(SITE.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!r.ok) throw new Error();
        form.reset(); out.textContent = "Your enquiry has been sent.";
      } catch (err) { out.textContent = "The enquiry could not be sent. Please call the office instead."; }
    } else if (isSet(SITE.email)) {
      location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(`${d.message}\n\n${d.name}\n${d.email}\n${d.phone}`)}`;
      out.textContent = "Your email app should open with the enquiry ready to send.";
    } else out.textContent = "This form is not connected yet. Add an email address in content.js.";
  });

  /* Photo viewer */
  const v = $("viewer"), G = SITE.gallery; let at = 0;
  const show = (i) => { at = (i + G.length) % G.length; $("viewerImg").innerHTML = pic(G[at].image, G[at].title, G[at].icon); $("viewerCap").innerHTML = txt(G[at].title); };
  $("photos").addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (b) { show(+b.dataset.i); v.showModal(); } });
  $("prev").onclick = () => show(at - 1); $("next").onclick = () => show(at + 1); $("close").onclick = () => v.close();
  v.addEventListener("click", (e) => { if (e.target === v) v.close(); });
  v.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); });

  /* Menu and entrance animation */
  const menu = $("menu"), btn = $("menuBtn");
  const toggle = (on) => { menu.classList.toggle("open", on); btn.setAttribute("aria-expanded", String(on)); };
  btn.onclick = () => toggle(!menu.classList.contains("open"));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) toggle(false); });
  const els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .1 });
    els.forEach((el) => io.observe(el));
  } else els.forEach((el) => el.classList.add("in"));
})();
