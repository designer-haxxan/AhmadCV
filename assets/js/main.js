(function () {
  const site = window.SITE || {};
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);

  // Small helper: build an element with text content (never raw HTML).
  function el(tag, props, ...children) {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children.filter(Boolean));
    return node;
  }
  const link = (href, text) => el("a", { href, textContent: text, target: "_blank", rel: "noopener" });

  const names = { linkedin: "LinkedIn", github: "GitHub", youtube: "YouTube" };
  $$("[data-socials]").forEach((box) => {
    Object.entries(site.links || {}).forEach(([key, url]) => { if (url) box.append(link(url, names[key] || key)); });
  });

  // Certificates without a title are shown only on your own computer, as a design preview.
  const local = location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(location.hostname);
  const certBox = $("[data-certs]");
  (site.certificates || []).forEach((c) => {
    if (!c.title && !local) return;
    certBox.append(el("article", { className: "cert " + (c.kind || "other") + (c.title ? "" : " preview") + " reveal" },
      el("span", { className: "medal", textContent: "★" }),
      el("p", { className: "issuer", textContent: c.issuer || (c.kind === "seo" ? "SEO" : "Certificate") }),
      el("h3", { textContent: c.title || "Your " + (c.kind === "seo" ? "SEO" : "next") + " certificate title" }),
      el("small", { textContent: c.title ? c.date || "" : "Preview: hidden from visitors until you add a title" }),
      c.url && link(c.url, "Verify")));
  });

  function fill(box, items, build, emptyText) {
    if (!items.length) box.append(el("p", { className: "empty", textContent: emptyText }));
    else items.forEach((item) => box.append(build(item)));
  }

  fill($("[data-videos]"), site.videos || [], (v) => {
    const media = v.linkedin
      ? el("iframe", { src: "https://www.linkedin.com/embed/feed/update/" + v.linkedin + "?compact=1", title: v.title, loading: "lazy", allowFullscreen: true, className: "li-post" })
      : v.youtube
      ? el("iframe", { src: "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.youtube), title: v.title,
          loading: "lazy", allow: "encrypted-media; picture-in-picture; fullscreen", referrerPolicy: "strict-origin-when-cross-origin" })
      : el("video", { src: v.file, controls: true, preload: "metadata" });
    return el("article", { className: "card video" }, media,
      el("h3", { textContent: v.title }), el("p", { textContent: v.text || "" }));
  }, "Videos are coming soon.");

  fill($("[data-posts]"), site.posts || [], (p) => el("article", { className: "card" },
    el("span", { className: "tag", textContent: p.date || "" }),
    el("h3", { textContent: p.title }),
    el("p", { textContent: p.text || "" }),
    p.url && link(p.url, "Read more")), "New articles and discussions are coming soon.");

  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  root.dataset.theme = saved || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  $(".theme-btn").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    localStorage.setItem("theme", root.dataset.theme);
  });

  const menuBtn = $(".menu-btn"), menu = $("#menu");
  const setMenu = (open) => { menu.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open); };
  menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", () => setMenu(false));

  $("[data-year]").textContent = new Date().getFullYear();
})();
