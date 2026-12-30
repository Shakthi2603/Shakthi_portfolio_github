// Short, editorial case study layout (used when a case study has layout: "brief").
// case-study.js calls window.renderBrief(cs, assets) and puts the result on the page.
window.renderBrief = function (cs, assets) {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const map = (arr, fn) => arr.map(fn).join("");
  const src = (name) => `${assets}${name}.webp`;
  const icon = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const BACK = "M19 12H5m6-6-6 6 6 6";
  const NEXT = "M5 12h14m-6-6 6 6-6 6";
  const OUT = "M7 17 17 7M8 7h9v9";

  const phone = (p) => `<div class="b-phone"><img src="${src(p.img)}" alt="${esc(p.alt)}" width="409" height="800" /></div>`;
  const intro = (b) => `<div class="b-intro"><h3>${esc(b.title)}</h3><p>${esc(b.text)}</p></div>`;
  const tags = (items) => `<ul class="b-tags">${map(items, (t) => `<li>${esc(t)}</li>`)}</ul>`;
  // Radio buttons drive the pieces through CSS alone (see case-brief.css).
  const radios = (name, names) => map(names, (n, i) => `<input class="b-radio" type="radio" name="${name}" id="${name}-${i + 1}" aria-label="${esc(n)}" ${i ? "" : "checked"} />`);
  const LOCK = "M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3";
  const { banner, ops, sync, branches, apps, cost } = cs;
  const views = [branches.head, ...branches.items];
  const slots = sync.times.flatMap((time) => sync.rooms.map((room) => ({ time, room })));
  // the same timetable, once for each side
  const side = (label, kind) => `<div class="sync__side${kind}">
        <b>${esc(label)}</b>
        <div class="sync__grid">
          <span></span>${map(sync.rooms, (r) => `<span class="room">${esc(r)}</span>`)}
          ${map(sync.times, (time, y) => `<span>${esc(time)}</span>${map(sync.rooms, (r, x) => `<label for="sync-${y * 2 + x + 1}">Move here</label>`)}`)}
          <div class="sync__lane"><div class="sync__class">${esc(sync.subject)}<small>${esc(sync.batch)}</small></div></div>
        </div>
      </div>`;

  return `<div class="brief">
  <section class="b-hero wrap">
    <a class="cs-back" href="../index.html#${cs.home}">${icon(BACK)} All projects</a>
    ${tags(cs.tags)}
    <h1>${esc(cs.title)}</h1>
    <p class="b-lede">${esc(cs.lede)}</p>
    <dl class="b-meta">
      ${map(cs.meta, (m) => `<div><dt>${esc(m.label)}</dt><dd>${esc(m.value)}</dd></div>`)}
      <div><dt>Links</dt><dd>${map(cs.links, (l) => `<a class="b-link" href="${l.href}" title="${esc(l.title)}" target="_blank" rel="noopener">${esc(l.label)} ${icon(OUT)}</a>`)}</dd></div>
    </dl>
  </section>

  <div class="wrap">
    <div class="b-banner">
      <div class="b-banner__text"><p>${map(banner.title, (t) => `<span>${esc(t)}</span>`)}</p><small>${esc(banner.text)}</small></div>
      <div class="b-banner__phones">${map(banner.phones, phone)}</div>
    </div>
  </div>

  <div class="b-story wrap">${map(cs.story, (s) => `
    <section>
      <h2>${esc(s.title)}</h2>
      <p>${esc(s.text)}</p>
      ${s.points ? `<ul>${map(s.points, (p) => `<li>${esc(p)}</li>`)}</ul>` : ""}
    </section>`)}
  </div>

  <section class="b-block wrap">
    ${intro(ops)}
    <div class="ops" role="group" aria-label="${esc(ops.title)}">
      ${radios("ops", ops.items.map((o) => o.label))}
      <div class="ops__nodes">${map(ops.items, (o, i) => `<label for="ops-${i + 1}">${icon(o.icon)}${esc(o.label)}</label>`)}</div>
      <div class="ops__hub">${map(ops.items, (o) => `
        <div class="ops__panel"><svg class="ops__art" viewBox="0 0 400 160" aria-hidden="true">${o.art}</svg><h4>${esc(o.label)}</h4><p>${esc(o.text)}</p><ul class="ops__points">${map(o.points, (p) => `<li>${esc(p)}</li>`)}</ul></div>`)}
      </div>
    </div>
  </section>

  <section class="b-block wrap">
    ${intro(sync)}
    <div class="sync" role="group" aria-label="${esc(sync.title)}">
      ${radios("sync", slots.map((s) => `${s.room}, ${s.time}`))}
      ${side(sync.admin, "")}
      <div class="sync__wire" aria-hidden="true"></div>
      <div class="sync__record" aria-live="polite"><small>${esc(sync.record)}</small>${map(slots, (s) => `<div class="sync__now"><b>${esc(s.time)}</b>${esc(s.room)}</div>`)}</div>
      <div class="sync__wire" aria-hidden="true"></div>
      ${side(sync.staff, " sync__side--phone")}
    </div>
    <p class="b-claim">${esc(sync.claim)} <small>${esc(sync.note)}</small></p>
  </section>

  <section class="b-block wrap">
    ${intro(branches)}
    <div class="org" role="group" aria-label="${esc(branches.ask)}">
      ${radios("org", views.map((v) => v.label))}
      <div class="org__views">${map(views, (v, i) => `<label for="org-${i + 1}">${esc(v.label)}</label>`)}</div>
      <div class="org__say" aria-live="polite">${map(views, (v) => `<p>${esc(v.text || `${v.label} ${branches.own}`)}</p>`)}</div>
      <div class="org__head"><b>${esc(branches.head.label)}</b><ul>${map(branches.head.does, (d) => `<li>${esc(d)}</li>`)}</ul></div>
      <div class="org__row">${map(branches.items, (b) => `
        <div class="org__branch"><b>${esc(b.label)}</b><ul>${map(branches.measures, (m, i) => `<li>${esc(m)}<i style="--w:${b.bars[i]}%"></i></li>`)}</ul><div class="org__lock">${icon(LOCK)}${esc(branches.closed)}</div></div>`)}
      </div>
    </div>
    <p class="b-claim"><small>${esc(branches.note)}</small></p>
  </section>

  <section class="b-block wrap">
    ${intro(apps)}
    <div class="b-apps">${map(apps.groups, (g) => `
      <div><div class="b-apps__phones">${map(g.phones, phone)}</div><h4>${esc(g.label)}</h4><p>${esc(g.text)}</p></div>`)}
    </div>
  </section>

  <section class="b-block wrap">
    <div class="b-cost">
      ${intro(cost)}
      <div>
        <p class="b-cost__figure"><b>${esc(cost.figure)}</b>${esc(cost.caption)}</p>
        <div class="b-bars" aria-hidden="true">${map(cost.bars, (b) => `
          <div><span>${esc(b.label)}</span><i style="--from:${b.from}%;--to:${b.to || b.from}%"></i></div>`)}
        </div>
      </div>
    </div>
  </section>

  <section class="b-outcomes wrap">
    <h2>Outcomes</h2>
    <ul>${map(cs.outcomes, (o) => `<li>${esc(o)}</li>`)}</ul>
    <p class="cs-note">${esc(cs.disclaimer)}</p>
  </section>

  <nav class="b-pager wrap" aria-label="More projects">
    <a href="${cs.prev.href}" target="_blank" rel="noopener">${icon(BACK)}<span><small>Previous project, on Behance</small>${esc(cs.prev.label)}</span></a>
    <a href="${cs.next.slug}.html"><span><small>Next project</small>${esc(cs.next.label)}</span><img src="../assets/${cs.next.thumb}.webp" alt="" />${icon(NEXT)}</a>
  </nav>
</div>`;
};
