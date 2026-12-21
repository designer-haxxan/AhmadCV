// Animation, 3D effects and site search. The page stays readable if this file fails to load.
(function () {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Fade sections in as they appear, start the code window and count the numbers up.
  function countUp(node) {
    const end = Number(node.dataset.count), start = performance.now();
    const show = (v) => { node.textContent = (node.dataset.before || "") + v + (node.dataset.after || ""); };
    const step = (now) => {
      const p = Math.min((now - start) / 1400, 1);
      show(Math.round(end * p));
      if (p < 1) requestAnimationFrame(step);
    };
    if (!calm) requestAnimationFrame(step);
  }
  $$(".code pre span").forEach((line, i) => { line.style.animationDelay = i * 0.18 + "s"; });
  const seen = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("in");
    entry.target.querySelectorAll("[data-count]").forEach(countUp);
    seen.unobserve(entry.target);
  }), { threshold: 0.12 });
  $$(".reveal").forEach((node) => seen.observe(node));

  // Typing effect in the hero.
  const typing = $("[data-typing]");
  if (typing && !calm) {
    const words = typing.dataset.typing.split("|");
    let word = 0, length = words[0].length, removing = true;
    const tick = () => {
      length += removing ? -1 : 1;
      typing.textContent = words[word].slice(0, length);
      let wait = removing ? 35 : 75;
      if (removing && length === 0) { removing = false; word = (word + 1) % words.length; }
      else if (!removing && length === words[word].length) { removing = true; wait = 1800; }
      setTimeout(tick, wait);
    };
    setTimeout(tick, 1800);
  }

  // 3D tilt that follows the mouse.
  if (!calm && matchMedia("(pointer: fine)").matches) {
    $$("[data-tilt]").forEach((node) => {
      node.addEventListener("pointermove", (e) => {
        const box = node.getBoundingClientRect();
        node.style.setProperty("--ry", ((e.clientX - box.left) / box.width - 0.5) * 10 + "deg");
        node.style.setProperty("--rx", (0.5 - (e.clientY - box.top) / box.height) * 10 + "deg");
      });
      node.addEventListener("pointerleave", () => { node.style.removeProperty("--rx"); node.style.removeProperty("--ry"); });
    });
  }

  // Technology badges orbiting the photo: nearer ones are bigger and pass in front of it.
  const badges = $$(".orbit li"), stage = $(".stage");
  if (badges.length && !calm) {
    let angle = 0, last = performance.now(), visible = true;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(stage);
    const orbit = (now) => {
      angle += Math.min(now - last, 50) * 0.00028;
      last = now;
      if (visible) {
        const rx = Math.min(stage.clientWidth / 2 - 50, 250), ry = stage.clientHeight * 0.34;
        badges.forEach((badge, i) => {
          const a = angle + (i * Math.PI * 2) / badges.length;
          const depth = (Math.sin(a) + 1) / 2;
          badge.style.transform = `translate(${Math.cos(a) * rx}px, ${Math.sin(a) * ry}px) scale(${0.7 + depth * 0.4})`;
          badge.style.zIndex = depth > 0.5 ? 3 : 1;
          badge.style.opacity = 0.55 + depth * 0.45;
        });
      }
      requestAnimationFrame(orbit);
    };
    requestAnimationFrame(orbit);
  }

  // Background: a network of connected nodes, like agents passing messages.
  const canvas = $(".network"), ctx = canvas.getContext("2d");
  let dots = [], width = 0, height = 0;
  function resize() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    width = innerWidth; height = innerHeight;
    canvas.width = width * ratio; canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    dots = Array.from({ length: Math.min(Math.round(width / 18), 70) }, () => ({
      x: Math.random() * width, y: Math.random() * height, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, width, height);
    dots.forEach((d, i) => {
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0 || d.x > width) d.vx *= -1;
      if (d.y < 0 || d.y > height) d.vy *= -1;
      ctx.fillStyle = "rgba(124, 92, 255, .8)";
      ctx.beginPath(); ctx.arc(d.x, d.y, 1.8, 0, Math.PI * 2); ctx.fill();
      for (let j = i + 1; j < dots.length; j++) {
        const gap = Math.hypot(d.x - dots[j].x, d.y - dots[j].y);
        if (gap > 130) continue;
        ctx.strokeStyle = `rgba(42, 169, 255, ${0.28 * (1 - gap / 130)})`;
        ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(dots[j].x, dots[j].y); ctx.stroke();
      }
    });
    if (!calm) requestAnimationFrame(draw);
  }
  addEventListener("resize", () => { resize(); if (calm) draw(); });
  resize(); draw();

  // Navbar: progress bar, shadow, back-to-top and highlight of the current section.
  const nav = $(".nav"), progress = $(".progress"), toTop = $(".to-top");
  const links = $$("#menu a");
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    nav.classList.toggle("scrolled", scrollY > 20);
    toTop.classList.toggle("show", scrollY > 600);
    let current = "";
    links.forEach((a) => { if ($(a.hash).getBoundingClientRect().top < innerHeight * 0.35) current = a.hash; });
    links.forEach((a) => a.classList.toggle("active", a.hash === current));
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" }));

  // Project filters.
  $$(".filters button").forEach((button) => button.addEventListener("click", () => {
    $$(".filters button").forEach((b) => b.setAttribute("aria-pressed", b === button));
    $$(".project").forEach((card) => {
      card.hidden = button.dataset.filter !== "all" && !card.dataset.tags.split(" ").includes(button.dataset.filter);
      card.classList.add("in");
    });
  }));

  // Site search (button, Ctrl+K or "/").
  const palette = $(".palette"), input = palette.querySelector("input"), list = palette.querySelector("ul");
  let results = [], selected = 0;
  function index() {
    return $$("main section").flatMap((section) => {
      const title = section.querySelector("h2") || section.querySelector("h1");
      const name = section.id === "top" ? "Home" : [...title.childNodes].filter((n) => n.nodeName !== "SMALL").map((n) => n.textContent).join("").trim();
      const items = [{ label: name, where: "Section", text: section.textContent, node: section }];
      section.querySelectorAll(".card, .cert, .node, .layer, details").forEach((node) => {
        const head = node.querySelector("h3, b, summary");
        if (head) items.push({ label: head.textContent, where: name, text: node.textContent, node });
      });
      return items;
    });
  }
  function open(item) {
    palette.close();
    const project = item.node.closest(".project");
    if (project && project.hidden) $('.filters button[data-filter="all"]').click();
    if (item.node.tagName === "DETAILS") item.node.open = true;
    item.node.scrollIntoView({ block: item.where === "Section" ? "start" : "center" });
  }
  function mark() {
    [...list.querySelectorAll("button")].forEach((b, i) => b.classList.toggle("sel", i === selected));
    list.children[selected]?.scrollIntoView({ block: "nearest" });
  }
  function search() {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    results = index().filter((item) => words.every((w) => item.text.toLowerCase().includes(w)));
    // Titles that match come first.
    results.sort((a, b) => words.some((w) => b.label.toLowerCase().includes(w)) - words.some((w) => a.label.toLowerCase().includes(w)));
    results = results.slice(0, 12);
    selected = 0;
    list.replaceChildren(...results.map((item) => {
      const li = document.createElement("li"), button = document.createElement("button"), where = document.createElement("small");
      button.type = "button";
      where.textContent = item.where;
      button.append(item.label, where);
      button.addEventListener("click", () => open(item));
      li.append(button);
      return li;
    }));
    if (!results.length) list.textContent = "Nothing found.";
    mark();
  }
  function show() { if (!palette.open) { input.value = ""; search(); palette.showModal(); input.focus(); } }
  $(".search-btn").addEventListener("click", show);
  input.addEventListener("input", search);
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      selected = (selected + (e.key === "ArrowDown" ? 1 : -1) + results.length) % (results.length || 1);
      mark();
    }
    if (e.key === "Enter" && results[selected]) { e.preventDefault(); open(results[selected]); }
  });
  palette.addEventListener("click", (e) => { if (e.target === palette) palette.close(); });
  addEventListener("keydown", (e) => {
    const typingNow = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
    if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") || (e.key === "/" && !typingNow)) { e.preventDefault(); show(); }
  });
})();
