/* =========================================================
   All the movement on the site. initMotion() starts it and
   returns a function that stops it again.

   1  Smooth scroll         7  Process cards and their lines
   2  Menu                  8  Project covers
   3  Letters and rises     9  Say hello, the face, the tilting card
   4  Moving chips         10  Rows that open, copy my email
   5  Wall of screens      11  Contact room
   6  Text and tags        12  Window light
   13 Skills: the design file, my cursor, the wireframe slider, the tool bar
   14 Getting ready: draws every section once, so the first scroll is smooth
   ========================================================= */

const SPEED = {
  wheel: 6.5,       // how quickly the page follows a mouse wheel (lower is softer and slower)
  touchpad: 11,     // the same for a touchpad
  distance: 0.8,    // how far one scroll goes (1 is the normal distance)
  glide: 1.7,       // seconds a menu link takes to reach its section
  chip: 34,         // pixels a second inside the headline chips
  small: 0.86,      // the size the wall and the Let's Connect card start from (1 = no growing)
  wall: 38,         // pixels a second on the wall
  wallPush: 0.5,    // how much your own scrolling pushes the wall
  spring: 0.1,      // how strongly a pulled card goes home
  bounce: 0.78,     // how long it keeps swinging, 0 to 1
};

export function initMotion() {
  const root = document.documentElement;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const stop = new AbortController();
  const on = (el, type, fn, more) => el.addEventListener(type, fn, { signal: stop.signal, ...more });
  const all = (q, el = document) => [...el.querySelectorAll(q)];
  const one = (q, el = document) => el.querySelector(q);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (t) => t * t * (3 - 2 * t);
  const ticks = [];          // functions that run on every frame
  const watchers = [];

  // tells fn when el comes on screen and leaves it
  const watch = (el, fn, margin = "0px") => {
    const io = new IntersectionObserver((list) => fn(list[list.length - 1].isIntersecting), { rootMargin: margin });
    io.observe(el);
    watchers.push(io);
  };
  // a tick that only runs while el is on screen
  const tickWhile = (el, fn, margin = "100px") => {
    let seen = false;
    watch(el, (v) => { seen = v; }, margin);
    ticks.push((dt, t) => { if (seen) fn(dt, t); });
  };
  // how far down the page el is; measured once, and again only when the page changes its height
  const tops = new Map();
  const topOf = (el) => {
    if (!tops.has(el)) {
      let top = 0;
      for (let n = el; n; n = n.offsetParent) top += n.offsetTop;
      tops.set(el, top);
    }
    return tops.get(el);
  };
  const resized = new ResizeObserver(() => tops.clear());
  resized.observe(document.body);
  watchers.push(resized);
  let at = scrollY; // where the page is in this frame
  // where el is on its way through the screen: 0 when its top is at `from`, 1 at `to` (parts of the screen height)
  const travel = (el, from, to) => clamp((from - (topOf(el) - at) / innerHeight) / (from - to));
  // small to big while it scrolls up the screen: the wall of screens and the Let's Connect card share this
  const grow = (el) => `scale(${SPEED.small + (1 - SPEED.small) * ease(travel(el, 1, 0.3))})`;

  /* ---------- 1. Smooth scroll ----------
     The page follows the wheel, touchpad or keys like something with a little weight:
     it speeds up gently and slows down gently. Phones keep their own smooth scrolling. */
  const lowest = () => root.scrollHeight - innerHeight;
  let goal = null, pos = scrollY, speed = 0, follow = SPEED.wheel; // following the wheel
  let glide = null;                                                // gliding to a section
  const rest = () => { goal = glide = null; speed = 0; };
  const push = (by, quick) => {
    if (goal === null) pos = scrollY;
    glide = null;
    follow = quick;
    goal = clamp((goal ?? pos) + by, 0, lowest());
  };
  const glideTo = (el) => {
    const to = clamp(topOf(el) - parseFloat(getComputedStyle(root).scrollPaddingTop || 0), 0, lowest());
    if (calm) { rest(); scrollTo({ top: to, behavior: "instant" }); return; }
    rest();
    pos = scrollY;
    glide = { from: pos, to, time: 0, long: SPEED.glide * 1000 * clamp(0.55 + Math.abs(to - pos) / 6000, 0.55, 1.5) };
  };
  if (!calm && mouse) {
    on(window, "wheel", (e) => {
      if (e.ctrlKey || e.shiftKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      // a phone screen on a case study scrolls by itself, until it reaches its end
      for (let n = e.target; n && n !== document.body; n = n.parentElement) {
        if (n.scrollHeight > n.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(n).overflowY)
          && (e.deltaY > 0 ? n.scrollTop + n.clientHeight < n.scrollHeight - 1 : n.scrollTop > 0)) return;
      }
      e.preventDefault();
      const step = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
      push(step * SPEED.distance, Math.abs(step) < 50 ? SPEED.touchpad : SPEED.wheel); // small steps come from a touchpad
    }, { passive: false });
    on(window, "keydown", (e) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target.closest?.("input, textarea, select, [contenteditable], [tabindex='0']")) return;
      if (e.key === " " && e.target.closest?.("a, button")) return;
      const page = innerHeight * 0.85;
      const by = { ArrowDown: 110, ArrowUp: -110, PageDown: page, PageUp: -page, " ": e.shiftKey ? -page : page, Home: -1e6, End: 1e6 }[e.key];
      if (!by) return;
      e.preventDefault();
      push(by, SPEED.wheel);
    });
  }
  for (const type of ["pointerdown", "touchstart"]) on(window, type, rest, { passive: true }); // also the scroll bar
  const scroll = (dt) => {
    if (goal === null && !glide) return;
    if (Math.abs(scrollY - pos) > 3) { rest(); return; } // something else moved the page
    if (glide) {
      glide.time += dt;
      const p = clamp(glide.time / glide.long);
      pos = glide.from + (glide.to - glide.from) * (p < 0.5 ? 8 * p ** 4 : 1 - (2 - 2 * p) ** 4 / 2);
      if (p === 1) glide = null;
    } else {
      const s = dt / 1000, fade = Math.exp(-follow * s), away = pos - goal, pull = (speed + follow * away) * s;
      speed = (speed - follow * pull) * fade;
      pos = goal + (away + pull) * fade;
      if (Math.abs(pos - goal) < 0.4 && Math.abs(speed) < 12) { pos = goal; goal = null; speed = 0; }
    }
    scrollTo({ top: pos, behavior: "instant" });
  };
  // links to a section on this page glide there
  on(document, "click", (e) => {
    const link = e.target.closest?.('a[href^="#"]');
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const id = link.getAttribute("href").slice(1), target = id && !id.startsWith("/") && document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    if (location.hash !== `#${id}`) history.pushState(null, "", `#${id}`);
    glideTo(target);
    // the keyboard carries on from the section too
    if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
    target.focus({ preventScroll: true });
  });

  /* ---------- 2. Menu ---------- */
  const menu = one("[data-menu]");
  if (menu) {
    const button = one("button", menu);
    const open = (yes) => { menu.classList.toggle("is-open", yes); button.setAttribute("aria-expanded", yes); };
    on(button, "click", () => open(!menu.classList.contains("is-open")));
    on(menu, "click", (e) => { if (e.target.closest("li a")) open(false); });
    on(document, "pointerdown", (e) => { if (!menu.contains(e.target)) open(false); });
    on(document, "keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("is-open")) { open(false); button.focus(); } });
    // a blue dot shows where you are
    const links = all("li a", menu).map((a) => [a, document.getElementById(a.getAttribute("href").split("#")[1])]).filter((l) => l[1]);
    const place = () => {
      let here = null;
      for (const l of links) if (l[1].getBoundingClientRect().top < innerHeight * 0.45) here = l;
      for (const l of links) l[0].classList.toggle("is-here", l === here);
    };
    on(button, "click", place);
    on(window, "scroll", () => { if (menu.classList.contains("is-open")) place(); }, { passive: true });
    stop.signal.addEventListener("abort", () => open(false));
  }

  /* ---------- 3. Letters that fall into place, headings that rise ---------- */
  // wraps every word (and, if asked, every letter) of the plain text inside el
  const split = (el, letters) => {
    if (el.dataset.split) return;
    el.dataset.split = "done";
    let n = 0;
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, (t) => (t.parentElement.closest(".s-chip") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT));
    const texts = [];
    while (walk.nextNode()) texts.push(walk.currentNode);
    for (const t of texts) {
      const out = document.createDocumentFragment();
      for (const bit of t.textContent.split(/(\s+)/)) {
        if (!bit.trim()) { out.append(bit); continue; }
        const word = document.createElement("span");
        if (letters) {
          word.className = "s-word";
          word.ariaHidden = "true"; // the heading's label is read out instead
          for (const c of bit) {
            const s = Object.assign(document.createElement("span"), { className: "s-letter", textContent: c });
            s.style.setProperty("--n", n++);
            word.append(s);
          }
        } else {
          word.className = "s-fill";
          word.textContent = bit;
        }
        out.append(word);
      }
      t.replaceWith(out);
    }
  };
  for (const el of all("[data-letters]")) { split(el, true); watch(el, (v) => { if (v) requestAnimationFrame(() => el.classList.add("is-in")); }, "0px 0px -8% 0px"); }
  for (const el of all("[data-rise]")) watch(el, (v) => { if (v) el.classList.add("is-in"); }, "0px 0px -10% 0px");

  /* Pulling things about: el follows the pointer, then springs home. */
  const pull = (el, frame, moved) => {
    let held = null, x = 0, y = 0, vx = 0, vy = 0;
    on(el, "pointerdown", (e) => {
      if (e.button) return;
      held = { id: e.pointerId, x: e.clientX - x, y: e.clientY - y };
      el.setPointerCapture(e.pointerId);
    });
    on(el, "pointermove", (e) => {
      if (held?.id !== e.pointerId) return;
      const nx = e.clientX - held.x, ny = e.clientY - held.y;
      vx = nx - x; vy = ny - y; x = nx; y = ny;
    });
    const drop = () => { held = null; };
    on(el, "pointerup", drop);
    on(el, "pointercancel", drop);
    tickWhile(frame, (dt) => {
      if (!held) {
        if (!x && !y && !vx && !vy) return;
        const f = Math.min(2, dt / 16.7);
        vx = (vx - x * SPEED.spring * f) * Math.pow(SPEED.bounce, f);
        vy = (vy - y * SPEED.spring * f) * Math.pow(SPEED.bounce, f);
        x += vx * f; y += vy * f;
        if (calm || Math.hypot(x, y) + Math.hypot(vx, vy) < 0.2) x = y = vx = vy = 0;
      }
      el.style.setProperty("--dx", `${x}px`);
      el.style.setProperty("--dy", `${y}px`);
      el.style.setProperty("--swing", `${clamp(vx, -30, 30) * 0.18}deg`);
      moved?.();
    }, "300px");
  };

  /* Something that repeats for ever in one direction. */
  const copyInside = (box) => {
    if (box.dataset.twice) return;
    box.dataset.twice = "done";
    for (const c of [...box.children]) {
      const again = c.cloneNode(true);
      if (again.alt) again.alt = "";
      again.ariaHidden = "true";
      box.append(again);
    }
  };

  /* ---------- 4. The chips in the headline: they run by themselves, and you can pull them ---------- */
  for (const chip of all("[data-reel]")) {
    const track = chip.firstElementChild, across = chip.dataset.reel === "x";
    copyInside(track);
    let at = 0, speed = 1, held = null, over = false;
    on(chip, "pointerenter", () => { over = true; });
    on(chip, "pointerleave", () => { over = false; });
    on(chip, "pointerdown", (e) => { held = across ? e.clientX : e.clientY; chip.setPointerCapture(e.pointerId); e.preventDefault(); });
    on(chip, "pointermove", (e) => {
      if (held === null) return;
      const p = across ? e.clientX : e.clientY;
      at += held - p; speed = (held - p) * 1.6; held = p;
    });
    for (const type of ["pointerup", "pointercancel"]) on(chip, type, () => { held = null; });
    tickWhile(chip, (dt) => {
      if (held === null) {
        speed += ((calm ? 0 : over ? 0.25 : 1) - speed) * Math.min(1, dt / 500);
        at += (speed * SPEED.chip * dt) / 1000;
      }
      const loop = (across ? track.scrollWidth : track.scrollHeight) / 2;
      if (!loop) return;
      at = ((at % loop) + loop) % loop;
      track.style.transform = across ? `translateX(${-at}px)` : `translateY(${-at}px)`;
    });
  }

  /* ---------- 5. The wall of screens: two rows that always move by themselves, in opposite directions ---------- */
  const wall = one("[data-window]");
  if (wall) {
    let before = at;
    const rows = all("[data-wall]", wall).map((el) => {
      copyInside(el);
      const way = Number(el.dataset.wall);
      return { el, way, at: way > 0 && innerWidth < 700 ? 280 : 0 }; // on a phone, start where a web and a phone screen both show
    });
    tickWhile(wall, (dt) => {
      const pushed = at - before; // scrolling the page moves them a little faster
      before = at;
      for (const r of rows) {
        if (!calm) r.at += (SPEED.wall * dt) / 1000 + clamp(Math.abs(pushed), 0, 90) * SPEED.wallPush;
        const loop = r.el.scrollWidth / 2;
        if (!loop) continue;
        r.at %= loop;
        r.el.style.transform = `translateX(${r.way > 0 ? -r.at : r.at - loop}px)`;
      }
      if (!calm) wall.style.transform = grow(wall);
    });
  }

  /* ---------- 6. Text that fills in, and the tags beside it ---------- */
  for (const el of all("[data-fill]")) {
    split(el, false);
    const words = all(".s-fill", el);
    let shown = -1;
    tickWhile(el, () => {
      const p = (calm ? 1 : travel(el, 0.86, 0.38)) * (words.length + 3);
      if (p === shown) return;
      shown = p;
      words.forEach((w, i) => w.style.setProperty("--o", (0.16 + 0.84 * clamp((p - i) / 3)).toFixed(2)));
    });
  }
  const intro = one("[data-intro]");
  if (intro) {
    const text = one("[data-fill]", intro), words = all(".s-fill", text);
    const plain = (s) => s.toLowerCase().replace(/[^a-z]/g, "");
    const said = words.map((w) => plain(w.textContent));
    all("[data-tag]", intro).forEach((tag, i) => {
      // light up the words this tag is about
      const mine = tag.dataset.tag.split(" ").map(plain);
      const from = said.findIndex((_, k) => mine.every((m, j) => said[k + j] === m));
      const light = (yes) => {
        text.classList.toggle("has-lit", yes);
        words.forEach((w, k) => w.classList.toggle("is-lit", yes && k >= from && k < from + mine.length));
      };
      if (from >= 0) {
        on(tag, "pointerenter", () => light(true));
        on(tag, "pointerleave", () => light(false));
      }
      pull(tag, intro);
      if (!calm) {
        let was = -1;
        tickWhile(intro, () => {
          const p = ease(clamp(travel(intro, 0.62, 0.12) * 1.5 - i * 0.08));
          if (p === was) return;
          was = p;
          tag.style.setProperty("--fly", `${(1 - p) * (i % 2 ? 1 : -1) * innerWidth * 0.32}px`);
          tag.style.opacity = p;
        });
      }
    });
  }

  /* ---------- 7. Process cards: pull one and the line stays pinned to it ---------- */
  const steps = one("[data-steps]");
  if (steps) {
    const cards = all(".s-step", steps), lines = all("path", steps);
    // where a pin (drawn by the style sheet on ::before or ::after) is, with the card's tilt and pull
    const pin = (card, which) => {
      const s = getComputedStyle(card, which), m = new DOMMatrix(getComputedStyle(card).transform);
      const w = card.offsetWidth, h = card.offsetHeight, edge = card.clientLeft, half = parseFloat(s.width) / 2;
      const p = m.transformPoint({ x: parseFloat(s.left) + edge + half - w / 2, y: parseFloat(s.top) + edge + half - h / 2 });
      return [p.x + card.offsetLeft + w / 2, p.y + card.offsetTop + h / 2];
    };
    let was = -1, pulled = true, wide = 0;
    tickWhile(steps, () => {
      const p = calm ? 1 : travel(steps, 0.92, 0.34);
      if (p === was && !pulled && wide === innerWidth) return;
      was = p; pulled = false; wide = innerWidth;
      cards.forEach((c, i) => c.style.setProperty("--rise", `${(1 - ease(clamp(p * 2.4 - i * 0.28))) * 180}px`));
      const tall = cards[1].offsetTop > cards[0].offsetTop + cards[0].offsetHeight / 2; // one under the other, on phones
      lines.forEach((line, i) => {
        const [ax, ay] = pin(cards[i], "::after"), [bx, by] = pin(cards[i + 1], "::before");
        const d = tall ? `M${ax} ${ay}C${ax + 60} ${ay + 20} ${bx + 60} ${by - 20} ${bx} ${by}`
          : i === 0 ? `M${ax} ${ay}C${ax + 10} ${ay - 110} ${bx - 90} ${by - 90} ${bx} ${by}`
          : `M${ax} ${ay}C${ax + 10} ${ay - 90} ${bx - 60} ${by - 190} ${bx - 34} ${by - 120}S${bx - 120} ${by - 50} ${bx - 104} ${by - 104}S${bx - 6} ${by - 96} ${bx} ${by}`;
        line.setAttribute("d", d);
        line.style.setProperty("--left", 1 - clamp(p * 2.6 - 1.1 - i * 0.5));
        line.style.opacity = p * 2.6 - 1.1 - i * 0.5 > 0 ? 1 : 0;
      });
    }, "200px");
    for (const c of cards) pull(c, steps, () => { pulled = true; });
  }

  /* ---------- 8. Project covers: they fan out, lean with the pointer, and an arrow follows it ---------- */
  for (const card of all("[data-work]")) {
    const cover = one(".s-work__cover", card), go = one(".s-work__go", card);
    if (mouse) {
      let x = 0, y = 0, tx = 0, ty = 0, over = false;
      const aim = (e) => {
        const r = cover.getBoundingClientRect();
        tx = clamp(e.clientX - r.left, 0, r.width); ty = clamp(e.clientY - r.top, 0, r.height);
        card.style.setProperty("--px", (tx / r.width - 0.5).toFixed(3));
        card.style.setProperty("--py", (ty / r.height - 0.5).toFixed(3));
      };
      on(card, "pointerenter", (e) => { over = true; aim(e); x = tx; y = ty; card.classList.add("is-fan"); });
      on(card, "pointermove", aim);
      on(card, "pointerleave", () => { over = false; card.classList.remove("is-fan"); card.style.setProperty("--px", 0); card.style.setProperty("--py", 0); });
      on(card, "focus", () => { if (card.matches(":focus-visible")) card.classList.add("is-fan"); });
      on(card, "blur", () => card.classList.remove("is-fan"));
      tickWhile(card, (dt) => {
        if (!over) return;
        const f = calm ? 1 : 1 - Math.pow(0.82, dt / 16.7);
        x += (tx - x) * f; y += (ty - y) * f;
        go.style.transform = `translate(${x}px, ${y}px)`;
      });
    } else watch(cover, (v) => card.classList.toggle("is-fan", v), "-28% 0px -28% 0px"); // on touch, the one in the middle opens
  }

  /* ---------- 9. Say hello, the watching face, and the card that tilts ---------- */
  for (const b of all("[data-hello]")) {
    let timer;
    const hello = (yes) => { clearTimeout(timer); b.classList.toggle("is-hello", yes); };
    if (mouse) { on(b, "pointerenter", () => hello(true)); on(b, "pointerleave", () => hello(false)); }
    on(b, "focus", () => { if (b.matches(":focus-visible")) hello(true); });
    on(b, "blur", () => hello(false));
    on(b, "click", () => { hello(true); timer = setTimeout(() => hello(false), 3500); });
    stop.signal.addEventListener("abort", () => clearTimeout(timer));
  }
  const face = one("[data-face]"), tilt = one("[data-tilt]");
  if (mouse && !calm) {
    on(window, "pointermove", (e) => {
      if (face) {
        const r = face.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, far = Math.hypot(x, y) || 1, go = Math.min(4, far / 40);
        one("g", face).setAttribute("transform", `translate(${(x / far) * go} ${(y / far) * go})`);
      }
    }, { passive: true });
    if (tilt) {
      on(tilt, "pointermove", (e) => {
        const r = tilt.getBoundingClientRect();
        tilt.style.setProperty("--px", (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(2));
        tilt.style.setProperty("--py", (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(2));
      });
      on(tilt, "pointerleave", () => { tilt.style.setProperty("--px", 0); tilt.style.setProperty("--py", 0); });
    }
  }

  /* ---------- 10. Rows that open (one at a time in each list), and copying my email ---------- */
  for (const row of all("[data-fold]")) {
    on(one("button", row), "click", () => {
      const open = !row.classList.contains("is-open");
      for (const r of all(":scope > [data-fold]", row.parentElement)) {
        r.classList.toggle("is-open", r === row && open);
        one("button", r).setAttribute("aria-expanded", r === row && open);
      }
    });
  }
  for (const b of all("[data-copy]")) {
    const text = one("span", b);
    let timer;
    on(b, "click", async () => {
      try { await navigator.clipboard.writeText(b.dataset.copy); text.textContent = "Email copied"; } catch { text.textContent = "Select and copy: " + b.dataset.copy; }
      clearTimeout(timer);
      timer = setTimeout(() => { text.textContent = b.dataset.copy; }, 2200);
    });
    stop.signal.addEventListener("abort", () => { clearTimeout(timer); text.textContent = b.dataset.copy; });
  }

  /* ---------- 11. The contact room: it opens up, and a lamp follows the pointer ---------- */
  const contact = one("[data-contact]");
  if (contact && !calm) {
    const room = contact.firstElementChild, magnet = one("[data-magnet]", contact);
    let x = 0.3, y = 0.1, tx = x, ty = y;
    on(contact, "pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = room.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width; ty = (e.clientY - r.top) / r.height;
      const m = magnet.getBoundingClientRect(), dx = e.clientX - m.left - m.width / 2, dy = e.clientY - m.top - m.height / 2;
      const near = clamp(1 - Math.hypot(dx, dy) / 170);
      magnet.style.translate = `${dx * near * 0.4}px ${dy * near * 0.4}px`;
    });
    on(contact, "pointerleave", () => { magnet.style.translate = "0px 0px"; });
    if (magnet) magnet.style.transition = "translate .35s cubic-bezier(.2, .8, .2, 1)";
    tickWhile(contact, (dt) => {
      const f = 1 - Math.pow(0.9, dt / 16.7);
      x += (tx - x) * f; y += (ty - y) * f;
      room.style.setProperty("--mx", `${x * 100}%`);
      room.style.setProperty("--my", `${y * 100}%`);
      room.style.transform = grow(contact);
    });
  }

  /* ---------- 12. Window light: leans towards the pointer and drifts as you scroll ---------- */
  const light = one(".s-light i");
  if (light && !calm) {
    let x = 0, tx = 0, was = NaN;
    if (mouse) on(window, "pointermove", (e) => { tx = e.clientX / innerWidth - 0.5; }, { passive: true });
    ticks.push((dt) => {
      x += (tx - x) * (1 - Math.pow(0.95, dt / 16.7));
      const now = x * 9 + ((at / innerHeight) * 2.2) % 24;
      if (Math.abs(now - was) < 0.01) return;
      was = now;
      light.style.transform = `translateX(${now.toFixed(2)}%) rotate(${(x * 5).toFixed(2)}deg)`;
    });
  }

  // the light black rays in the hero lean the other way
  const rays = one(".s-rays i");
  if (rays && mouse && !calm) {
    let x = 0, y = 0, tx = 0, ty = 0;
    on(window, "pointermove", (e) => { tx = 0.5 - e.clientX / innerWidth; ty = 0.5 - e.clientY / innerHeight; }, { passive: true });
    ticks.push((dt) => {
      if (at > innerHeight * 1.2 || Math.abs(tx - x) + Math.abs(ty - y) < 0.001) return;
      const f = 1 - Math.pow(0.95, dt / 16.7);
      x += (tx - x) * f; y += (ty - y) * f;
      rays.style.transform = `translate(${(x * 5).toFixed(2)}%, ${(y * 5).toFixed(2)}%)`;
    });
  }

  /* ---------- 13. Skills: a design file. My cursor walks through the five stages once,
     then goes wherever you point. Pick a tool to frame every stage that uses it. ---------- */
  const board = one("[data-board]");
  if (board) {
    const zones = all("[data-zone]", board), keys = all("[data-tool]", board), me = one(".s-me", board);
    const uses = (zone) => zone.dataset.zone.split("|");
    const wipe = one("[data-wipe]", board), range = one("input", wipe);
    let kept = null, walking = null;
    const cut = (v, slowly) => {
      wipe.classList.toggle("is-gliding", Boolean(slowly));
      wipe.style.setProperty("--cut", `${v}%`);
      range.value = v;
    };
    const goTo = (zone) => { me.style.transform = `translate(${zone.offsetLeft + zone.offsetWidth - 58}px, ${zone.offsetTop + zone.offsetHeight - 18}px)`; };
    // look at one stage: a frame round it, and its tools light up in the bar
    const visit = (zone) => {
      board.classList.remove("has-tool");
      for (const z of zones) z.classList.toggle("is-on", z === zone);
      for (const k of keys) { k.classList.toggle("is-used", Boolean(zone) && uses(zone).includes(k.dataset.tool)); k.classList.remove("is-picked"); }
      if (zone) goTo(zone);
    };
    // pick a tool: every stage that uses it is framed, the others step back
    const pick = (name) => {
      const mine = zones.filter((z) => uses(z).includes(name));
      for (const z of zones) z.classList.toggle("is-on", mine.includes(z));
      for (const k of keys) { k.classList.toggle("is-picked", k.dataset.tool === name); k.classList.remove("is-used"); }
      board.classList.add("has-tool");
      goTo(mine[0]);
    };
    const keep = (name) => {
      kept = name;
      for (const k of keys) k.setAttribute("aria-pressed", k.dataset.tool === name);
      if (name) pick(name); else visit(null);
    };
    const halt = () => { clearTimeout(walking); walking = "done"; };
    stop.signal.addEventListener("abort", halt);

    me.classList.add("is-here");
    goTo(zones[0]);
    if (mouse) {
      const walk = (n) => {
        if (n === zones.length) { walking = "done"; return; }
        visit(zones[n]);
        if (zones[n].contains(wipe)) { cut(94, true); walking = setTimeout(() => { cut(38, true); walking = setTimeout(walk, 1300, n + 1); }, 900); }
        else walking = setTimeout(walk, 1400, n + 1);
      };
      if (!calm) watch(board, (v) => { if (v && walking === null) walk(0); }, "-45% 0px -45% 0px");
      for (const z of zones) on(z, "pointerenter", () => { halt(); if (!kept) visit(z); });
      for (const k of keys) {
        on(k, "pointerenter", () => { halt(); pick(k.dataset.tool); });
        on(k, "pointerleave", () => { if (kept) pick(kept); else visit(null); });
      }
      on(wipe, "pointermove", (e) => { const r = wipe.getBoundingClientRect(); cut(Math.round(clamp((e.clientX - r.left) / r.width) * 100)); });
    } else for (const z of zones) watch(z, (v) => { if (!kept) z.classList.toggle("is-on", v); }, "-49% 0px -49% 0px"); // on touch, the stage in the middle

    on(range, "input", () => cut(range.value));
    for (const k of keys) on(k, "click", () => { halt(); keep(kept === k.dataset.tool ? null : k.dataset.tool); });
    on(document, "pointerdown", (e) => { if (kept && !e.target.closest("[data-tool]")) keep(null); });
    on(document, "keydown", (e) => { if (kept && e.key === "Escape") keep(null); });
    for (const note of all("[data-note]", board)) pull(note, board);
  }

  /* ---------- 14. Getting ready ----------
     A browser draws each new shadow, corner and picture slowly the first time. So just after the
     page opens, a see-through copy of each section is drawn once, a screen at a time, and thrown away. */
  const wait = (ms) => new Promise((go) => { setTimeout(go, ms); });
  const drawn = () => new Promise((go) => { requestAnimationFrame(() => requestAnimationFrame(go)); });
  const getReady = async () => {
    const box = Object.assign(document.createElement("div"), { className: "s-ready", inert: true, ariaHidden: "true" });
    stop.signal.addEventListener("abort", () => box.remove());
    await wait(1500); // after the headline has landed
    await Promise.race([document.fonts.ready, wait(3000)]); // and once the fonts are here
    for (const section of all("main > section")) {
      if (stop.signal.aborted) return;
      const tall = section.offsetHeight, copy = section.cloneNode(true);
      copy.removeAttribute("id");
      for (const el of all("[id]", copy)) el.removeAttribute("id");
      for (const el of all("[style]", copy)) el.removeAttribute("style");
      // the copy starts like the real section does: nothing has come in yet, and the moving parts are halfway
      const come = all("[data-rise], [data-letters], [data-zone]", copy);
      for (const el of come) el.classList.remove("is-in", "is-on");
      for (const el of all("[data-window]", copy)) el.style.transform = `scale(${(1 + SPEED.small) / 2})`;
      for (const el of all(".s-fill", copy)) el.style.setProperty("--o", 0.5);
      for (const el of all("img", copy)) { el.loading = "eager"; el.decoding = "async"; }
      box.replaceChildren(copy);
      document.body.append(box);
      await Promise.race([Promise.all(all("img", copy).map((img) => img.decode().catch(() => {}))), wait(1500)]);
      for (let y = 0; y < tall; y += innerHeight) {
        while (goal !== null || glide) await wait(120); // never while the page is moving
        if (stop.signal.aborted) return;
        copy.style.transform = `translateY(${-y}px)`;
        await drawn();
        for (const el of come) el.classList.add("is-in", "is-on"); // the entrances play here too
        await wait(110);
      }
    }
    box.remove();
    root.dataset.ready = "yes"; // once per visit is enough
  };
  if (!root.dataset.ready && one("main > section")) getReady();

  let raf = 0, last = performance.now();
  const frame = (t) => {
    const dt = Math.min(64, t - last);
    last = t;
    scroll(Math.min(dt, 34)); // after a slow frame, carry on instead of jumping
    at = scrollY;
    for (const fn of ticks) fn(dt, t);
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    stop.abort();
    cancelAnimationFrame(raf);
    for (const w of watchers) w.disconnect();
  };
}
