/* Builds the page from content.js. You should not need to edit this file. */
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  document.querySelectorAll("[data-text]").forEach((el) => {
    const v = SITE[el.dataset.text];
    el.textContent = v || ""; el.hidden = !v;
  });
  $("year").textContent = new Date().getFullYear();
  $("aboutText").innerHTML = SITE.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $("quals").innerHTML = SITE.qualifications.map((q) => `<li>${esc(q)}</li>`).join("");
  $("photo").innerHTML = SITE.photo ? `<img src="${esc(SITE.photo)}" alt="${esc(SITE.name)}">` : "";
  $("groups").innerHTML = SITE.practice.map((g) => `<div><h3>${esc(g.title)}</h3><ul>${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("");

  const rows = (list) => list.filter((r) => r[1]).map((r) => `<div><dt>${esc(r[0])}</dt><dd>${r[2] ? `<a href="${esc(r[2])}">${esc(r[1])}</a>` : esc(r[1])}</dd></div>`).join("");
  $("enrolment").innerHTML = rows(SITE.enrolment.map((e) => [e.label, e.value]));
  const tel = "tel:" + SITE.phone.replace(/[^\d+]/g, ""), wa = SITE.whatsapp.replace(/\D/g, "");
  $("contactFacts").innerHTML = rows([["Office address", SITE.address], ["Mobile", SITE.phone, tel], ["Email", SITE.email, "mailto:" + SITE.email], ["Office hours", SITE.hours]]);
  $("contactBtns").innerHTML = (SITE.phone ? `<a class="btn gold" href="${esc(tel)}">Call the office</a>` : "") + (wa ? `<a class="btn black" href="https://wa.me/${wa}" target="_blank" rel="noopener">WhatsApp</a>` : "");
  $("contactBtns").hidden = !SITE.phone && !wa;
  $("map").innerHTML = SITE.mapSearch ? `<iframe title="Map of the office location" loading="lazy" src="https://www.google.com/maps?q=${encodeURIComponent(SITE.mapSearch)}&output=embed"></iframe>` : "";
  $("map").hidden = !SITE.mapSearch;
  $("subject").innerHTML = '<option value="" disabled selected>Choose a subject</option>' + SITE.subjects.map((s) => `<option>${esc(s)}</option>`).join("");

  $("form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target, data = new FormData(form), d = Object.fromEntries(data), out = $("formStatus");
    if (SITE.formEndpoint) {
      out.textContent = "Sending...";
      try {
        const r = await fetch(SITE.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!r.ok) throw new Error();
        form.reset(); out.textContent = "Your message has been sent.";
      } catch (err) { out.textContent = "The message could not be sent. Please email " + SITE.email + " instead."; }
    } else {
      out.textContent = "Your email app should open with the message ready to send. If it does not, please email " + SITE.email + ".";
      location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(`${d.message}\n\n${d.name}\n${d.email}\n${d.phone}`)}`;
    }
  });

  const menu = $("menu"), btn = $("menuBtn");
  const toggle = (on) => { menu.classList.toggle("open", on); btn.setAttribute("aria-expanded", String(on)); };
  btn.onclick = () => toggle(!menu.classList.contains("open"));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) toggle(false); });
})();
