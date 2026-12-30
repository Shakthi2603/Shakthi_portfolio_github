// Renders a case study page from window.caseStudies[slug] (see heaven-data.js).
(function () {
  // ---- Render ----
  const main = document.getElementById("main");
  const cs = window.caseStudies[main.dataset.slug];
  const ASSETS = main.dataset.assets; // e.g. "../assets/heaven/"
  const src = (name) => `${ASSETS}${name}.webp`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const map = (arr, fn) => arr.map(fn).join("");

  const ICON = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m6-6-6 6 6 6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
    out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  };

  // Section headings; a case study can replace any of them in its own `heads`.
  const h = Object.assign({
    scope: "What I redesigned",
    challenge: "Prices you can't read at a glance",
    principles: "Five rules every screen had to pass",
    mapTitle: "What got in the way, and how I'd fix it",
    mapLede: "I went through six screenshots of the live app and wrote down everything that made shopping harder. Here is each problem, why I think it matters, and my fix.",
    mapCols: ["What I saw", "Why I think it matters", "My fix"],
    flowTitle: "One journey, welcome to doorstep",
    flowLede: "The core path a shopper takes through the ten screens.",
    screens: "Designed for trust, screen by screen",
    screensLede: "Long screens scroll inside the phone, just like on a real device.",
    outcomes: "What should change for shoppers",
    outcomesLede: "Each area has one goal the redesign is built to reach. Testing will show how close it gets.",
    reflection: "What I learned",
  }, cs.heads);

  const phone = (s, cls = "") =>
    `<div class="phone-mock ${cls}"><div class="phone-mock__screen" ${s.ratio ? `style="aspect-ratio:${s.ratio}"` : ""} tabindex="0" aria-label="${esc(s.alt || s.title || "")} (scrollable)"><img src="${src(s.img)}" alt="${esc(s.alt || "")}" loading="lazy" /></div></div>`;

  const web = (s) =>
    `<figure class="web-mock"><div class="web-mock__bar" aria-hidden="true"><i></i><i></i><i></i>${s.caption ? `<b>${esc(s.caption)}</b>` : ""}</div><img src="${src(s.img)}" alt="${esc(s.alt)}" loading="lazy" width="1279" height="718" /></figure>`;
  const screen = (s, cls) => (s.web ? web(s) : phone(s, cls));

  const head = (title, lede) => `
    <div class="cs-head">
      <h2>${esc(title)}</h2>
      ${lede ? `<p class="lede">${esc(lede)}</p>` : ""}
    </div>`;

  document.title = `${cs.title}: ${cs.titleAccent} | Shakthi M`;

  // Case studies with layout: "brief" have their own renderer (case-brief.js).
  if (cs.layout === "brief") {
    main.innerHTML = window.renderBrief(cs, ASSETS);
    return;
  }

  main.innerHTML = `
  <section class="cs-hero">
    <div class="wrap">
      <a class="cs-back" href="../index.html#${cs.home || "work"}">${ICON.back} All projects</a>
      <div class="cs-hero__grid">
        <div>
          <h1>${esc(cs.title)}<span>${esc(cs.titleAccent)}</span></h1>
          <p class="lede">${esc(cs.lede)}</p>
          <dl class="cs-meta">${map(cs.meta, (m) => `<div><dt>${esc(m.label)}</dt><dd>${esc(m.value)}</dd></div>`)}</dl>
          ${cs.links ? `<p class="cs-links">${map(cs.links, (l) => `<a class="btn btn--primary" href="${l.href}" target="_blank" rel="noopener">${esc(l.label)} ${ICON.out}</a>`)}</p>` : ""}
          <p class="cs-note">${esc(cs.disclaimer)}</p>
        </div>
        <div class="board ${cs.heroWeb ? "board--duo" : "board--hero"}">
          ${cs.heroWeb ? web(cs.heroWeb) : ""}
          <div class="phones">${map(cs.heroScreens, (s) => phone(s, s.lead ? "phone-mock--lead" : "phone-mock--sm phone-mock--crop"))}</div>
        </div>
      </div>
    </div>
  </section>

  <section class="cs-section" id="about-project">
    <div class="wrap cs-two">
      <div>${head("About the project")}${map(cs.about.paragraphs, (p) => `<p class="lede" style="margin-bottom:14px">${esc(p)}</p>`)}</div>
      <div class="cs-card" style="align-self:center">
        <h3>${esc(h.scope)}</h3>
        <ul class="cs-list">${map(cs.about.scope, (s) => `<li>${esc(s)}</li>`)}</ul>
      </div>
    </div>
  </section>

  <section class="cs-section">
    <div class="wrap">
      ${head(h.challenge)}
      <div class="cs-two">
        ${map(cs.challenge.paragraphs, (p) => `<p class="lede">${esc(p)}</p>`)}
      </div>
      <div class="problem-statement">
        <h3>Problem statement</h3>
        <p>${esc(cs.challenge.problemStatement)}</p>
      </div>
    </div>
  </section>

  <section class="cs-section">
    <div class="wrap">
      ${head(h.principles)}
      <ol class="principles">${map(cs.principles, (p) => `<li class="cs-card"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></li>`)}</ol>
    </div>
  </section>

  <section class="cs-section">
    <div class="wrap">
      ${head(h.mapTitle, h.mapLede)}
      <div class="map">
        <div class="map__head" aria-hidden="true"><span></span>${map(h.mapCols, (c) => `<span>${esc(c)}</span>`)}</div>
        ${map(cs.map, (g) => `
        <section class="map__group">
          <h3>${esc(g.area)}</h3>
          <ul>${map(g.items, (r) => `
            <li>
              <div><span class="map__label">${esc(h.mapCols[0])}</span><p>${esc(r.saw)}</p></div>
              <div><span class="map__label">${esc(h.mapCols[1])}</span><p>${esc(r.why)}</p>${r.source ? `<p class="map__source">${esc(r.source.text)} <a href="${r.source.href}" target="_blank" rel="noopener">${esc(r.source.label)}</a></p>` : ""}</div>
              <div><span class="map__label">${esc(h.mapCols[2])}</span><p class="map__fix">${esc(r.fix)}</p></div>
            </li>`)}
          </ul>
        </section>`)}
      </div>
    </div>
  </section>

  <section class="cs-section">
    <div class="wrap">
      ${head("How I got here")}
      <ol class="process">${map(cs.process, (p, i) => `
        <li class="${p.next ? "is-next" : ""}">
          <span class="process__step"><i>${i + 1}</i>${esc(p.step)}</span>
          <div class="cs-card"><p>${esc(p.text)}</p><span class="tag">${esc(p.output)}</span></div>
        </li>`)}
      </ol>
    </div>
  </section>

  <section class="cs-section">
    <div class="wrap">
      ${head(h.flowTitle, h.flowLede)}
      <div class="flow">${map(cs.flow, (f, i) => `
        <div class="flow__node">
          <div class="flow__card"><img src="${src(f.img)}" alt="" loading="lazy" /><b>${esc(f.title)}</b><small>${esc(f.note)}</small></div>
          ${i < cs.flow.length - 1 ? `<span class="flow__arrow" aria-hidden="true">${ICON.next}</span>` : ""}
        </div>`)}
      </div>
      <ul class="cs-list flow-notes">${map(cs.flowNotes, (n) => `<li>${esc(n)}</li>`)}</ul>
    </div>
  </section>

  <section class="cs-section">
    <div class="wrap">
      ${head("Typography")}
      <div class="type-specimen"${cs.typography.font ? ` style="--cs-font:'${cs.typography.font}'"` : ""}>
        <div class="cs-card">
          <div class="aa">Aa</div>
          <h3 style="margin-top:16px">${esc(cs.typography.family)}</h3>
          <p>${esc(cs.typography.why)}</p>
          <div class="weights">${map(cs.typography.weights, (w) => `<span>${esc(w)}</span>`)}</div>
        </div>
        <div class="cs-card scale">${map(cs.typography.scale, (t) => `
          <div class="scale__row"><span style="font-size:${t.size};font-weight:${t.weight}">${esc(t.sample)}</span><small>${esc(t.label)} · ${esc(t.spec)}</small></div>`)}
        </div>
      </div>

      <div class="cs-head" style="margin-top:72px;margin-bottom:0"><h2>Colour</h2><p class="lede">${esc(cs.colorNote)}</p></div>
      <div class="swatches">${map(cs.colors, (c) => `
        <div class="swatch">
          <div class="swatch__chip" style="background:${c.hex}"><span>${esc(c.contrast.split(" ")[0])}</span></div>
          <div class="swatch__body"><b>${esc(c.name)}</b><code>${esc(c.hex)}</code><p>${esc(c.role)}</p><p>${esc(c.contrast)}</p></div>
        </div>`)}
      </div>
    </div>
  </section>

  <section class="cs-section">
    <div class="wrap">
      ${head(h.screens, h.screensLede)}
      ${map(cs.chapters, (c, i) => `
        <div class="chapter ${c.wide || c.mixed ? "chapter--wide" : i % 2 ? "chapter--flip" : ""}">
          <div class="chapter__text">
            <h3>${esc(c.title)}</h3>
            <p>${esc(c.text)}</p>
            <ul class="decisions">${map(c.decisions, (d) => `<li><b>${esc(d.title)}</b><span>${esc(d.text)}</span></li>`)}</ul>
          </div>
          <div class="board">
            ${c.hint ? `<span class="board__hint">${esc(c.hint)}</span>` : ""}
            <div class="${c.wide ? `webs webs--${c.screens.length}` : c.mixed ? "duo" : "phones"}">${map(c.screens, (s) => screen(s, c.small ? "phone-mock--sm" : ""))}</div>
          </div>
        </div>`)}
    </div>
  </section>

  ${cs.versions ? `<section class="cs-section">
    <div class="wrap">
      ${head(cs.versions.title, cs.versions.lede)}
      <ol class="versions">${map(cs.versions.items, (v) => `
        <li><div class="board">${phone({ ...v, alt: v.label })}</div><h3>${esc(v.label)}</h3><p>${esc(v.text)}</p></li>`)}
      </ol>
    </div>
  </section>` : ""}

  ${cs.dives ? `<section class="cs-section">
    <div class="wrap">
      ${head("The two moves that matter most", "The price block and the payment step are where trust is won or lost.")}
      ${map(cs.dives, (d) => `
        <div class="dive">
          <div>
            <h3>${esc(d.title)}</h3>
            <div class="ba">
              <div class="ba__before"><h4>Before: live app</h4><ul>${map(d.before, (b) => `<li>${esc(b)}</li>`)}</ul></div>
              <div class="ba__after"><h4>After: Heaven</h4><ul>${map(d.after, (a) => `<li>${esc(a)}</li>`)}</ul></div>
            </div>
          </div>
          <div class="board"><div class="phones">${phone({ img: d.img, alt: d.alt }, "phone-mock--crop")}</div></div>
        </div>`)}
    </div>
  </section>` : ""}

  ${cs.priorities ? `<section class="cs-section">
    <div class="wrap">
      ${head("What to build first", cs.priorities.note)}
      <div class="matrix">
        <span class="matrix__axis matrix__axis--y">Impact (estimated)</span>
        <div class="quad quad--win"><h4>Quick wins: high impact, low effort</h4><div class="tags">${map(cs.priorities.wins, (t) => `<span class="tag">${esc(t)}</span>`)}</div></div>
        <div class="quad quad--bet"><h4>Major bets: high impact, high effort</h4><div class="tags">${map(cs.priorities.bets, (t) => `<span class="tag">${esc(t)}</span>`)}</div></div>
        <div class="quad"><h4>Fill-ins: lower impact, low effort</h4><p style="color:var(--muted);font-size:.9rem">Decided after baseline testing.</p></div>
        <div class="quad"><h4>Next round: designed later</h4><div class="tags">${map(cs.priorities.later, (t) => `<span class="tag">${esc(t)}</span>`)}</div></div>
        <span class="matrix__axis matrix__axis--x">Effort (estimated) →</span>
      </div>
    </div>
  </section>` : ""}

  <section class="cs-section">
    <div class="wrap">
      ${head(h.outcomes, h.outcomesLede)}
      <div class="outcomes">${map(cs.outcomes, (o) => `<div class="outcome"><small>${esc(o.area)}</small><p>${esc(o.goal)}</p></div>`)}</div>
    </div>
  </section>

  <section class="cs-section">
    <div class="wrap">
      ${head(h.reflection)}
      <div class="learned">${map(cs.learnings, (l) => `<div><h3>${esc(l.title)}</h3><p>${esc(l.text)}</p></div>`)}</div>
    </div>
  </section>

  <section class="cs-section cs-section--tight">
    <div class="wrap">
      <div class="cs-next">
        <div><small>Next case study</small><h3>${esc(cs.next ? cs.next.label : "Fit&Flex gym booking app")}</h3></div>
        <div style="display:flex;gap:12px;flex-wrap:wrap">
          <a class="btn btn--ghost" href="../index.html#work">All projects</a>
          ${cs.next
            ? `<a class="btn btn--primary" href="${cs.next.slug}.html">Read case study ${ICON.next}</a>`
            : `<a class="btn btn--primary" href="https://www.behance.net/gallery/219941115/My-casestudy-Fit-Flex" target="_blank" rel="noopener">View on Behance ${ICON.out}</a>`}
        </div>
      </div>
    </div>
  </section>`;
})();
