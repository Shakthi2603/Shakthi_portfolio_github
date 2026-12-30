// A full case study page, rendered from a data file in src/caseStudies/.
const ASSETS = `${import.meta.env.BASE_URL}assets/`;
export const shotSrc = (slug, name) => `${ASSETS}${slug}/${name}.webp`;

const Arrow = ({ d }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const BACK = "M19 12H5m6-6-6 6 6 6";
const NEXT = "M5 12h14m-6-6 6 6-6 6";
const OUT = "M7 17 17 7M8 7h9v9";

// Section headings; a case study can replace any of them in its own `heads`.
const HEADS = {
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
};

export function Phone({ slug, img, alt, ratio, className = "" }) {
  return (
    <div className={`phone-mock ${className}`}>
      <div className="phone-mock__screen" style={ratio ? { aspectRatio: ratio } : undefined} tabIndex={0} aria-label={`${alt} (scrollable)`}>
        <img src={shotSrc(slug, img)} alt={alt} loading="lazy" />
      </div>
    </div>
  );
}

export function Web({ slug, img, alt, caption }) {
  return (
    <figure className="web-mock">
      <div className="web-mock__bar" aria-hidden="true"><i /><i /><i />{caption && <b>{caption}</b>}</div>
      <img src={shotSrc(slug, img)} alt={alt} loading="lazy" width="1279" height="718" />
    </figure>
  );
}

function Head({ title, lede }) {
  return (
    <div className="cs-head">
      <h2>{title}</h2>
      {lede && <p className="lede">{lede}</p>}
    </div>
  );
}

const Tags = ({ items }) => (
  <div className="tags">
    {items.map((t) => (
      <span className="tag" key={t}>{t}</span>
    ))}
  </div>
);

export default function CaseStudy({ cs }) {
  const { slug } = cs;
  const h = { ...HEADS, ...cs.heads };
  const P = (props) => <Phone slug={slug} {...props} />;

  return (
    <div className="cs">
      {/* Hero */}
      <section className="cs-hero">
        <div className="wrap">
          <a className="cs-back" href={`#${cs.home || "work"}`}><Arrow d={BACK} /> All projects</a>
          <div className="cs-hero__grid">
            <div>
              <h1>{cs.title}<span>{cs.titleAccent}</span></h1>
              <p className="lede">{cs.lede}</p>
              <dl className="cs-meta">
                {cs.meta.map((m) => (
                  <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>
                ))}
              </dl>
              {cs.links && (
                <p className="cs-links">
                  {cs.links.map((l) => (
                    <a className="btn btn--primary" href={l.href} target="_blank" rel="noopener" key={l.href}>{l.label} <Arrow d={OUT} /></a>
                  ))}
                </p>
              )}
              <p className="cs-note">{cs.disclaimer}</p>
            </div>
            <div className={`board ${cs.heroWeb ? "board--duo" : "board--hero"}`}>
              {cs.heroWeb && <Web slug={slug} {...cs.heroWeb} />}
              <div className="phones">
                {cs.heroScreens.map((s) => (
                  <P key={s.img} img={s.img} alt={s.alt} className={s.lead ? "phone-mock--lead" : "phone-mock--sm phone-mock--crop"} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="cs-section">
        <div className="wrap cs-two">
          <div>
            <Head title="About the project" />
            {cs.about.paragraphs.map((p) => <p className="lede" style={{ marginBottom: 14 }} key={p}>{p}</p>)}
          </div>
          <div className="cs-card" style={{ alignSelf: "center" }}>
            <h3>{h.scope}</h3>
            <ul className="cs-list">{cs.about.scope.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* Challenge */}
      <section className="cs-section">
        <div className="wrap">
          <Head title={h.challenge} />
          <div className="cs-two">
            {cs.challenge.paragraphs.map((p) => <p className="lede" key={p}>{p}</p>)}
          </div>
          <div className="problem-statement">
            <h3>Problem statement</h3>
            <p>{cs.challenge.problemStatement}</p>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="cs-section">
        <div className="wrap">
          <Head title={h.principles} />
          <ol className="principles">
            {cs.principles.map((p) => (
              <li className="cs-card" key={p.title}><h3>{p.title}</h3><p>{p.text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      {/* Map */}
      <section className="cs-section">
        <div className="wrap">
          <Head title={h.mapTitle} lede={h.mapLede} />
          <div className="map">
            <div className="map__head" aria-hidden="true">
              <span />
              {h.mapCols.map((c) => <span key={c}>{c}</span>)}
            </div>
            {cs.map.map((g) => (
              <section className="map__group" key={g.area}>
                <h3>{g.area}</h3>
                <ul>
                  {g.items.map((r) => (
                    <li key={r.saw}>
                      <div><span className="map__label">{h.mapCols[0]}</span><p>{r.saw}</p></div>
                      <div>
                        <span className="map__label">{h.mapCols[1]}</span><p>{r.why}</p>
                        {r.source && (
                          <p className="map__source">{r.source.text} <a href={r.source.href} target="_blank" rel="noopener">{r.source.label}</a></p>
                        )}
                      </div>
                      <div><span className="map__label">{h.mapCols[2]}</span><p className="map__fix">{r.fix}</p></div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="cs-section">
        <div className="wrap">
          <Head title="How I got here" />
          <ol className="process">
            {cs.process.map((p, i) => (
              <li className={p.next ? "is-next" : undefined} key={p.step}>
                <span className="process__step"><i>{i + 1}</i>{p.step}</span>
                <div className="cs-card"><p>{p.text}</p><span className="tag">{p.output}</span></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Flow */}
      <section className="cs-section">
        <div className="wrap">
          <Head title={h.flowTitle} lede={h.flowLede} />
          <div className="flow">
            {cs.flow.map((f, i) => (
              <div className="flow__node" key={f.title}>
                <div className="flow__card">
                  <img src={shotSrc(slug, f.img)} alt="" loading="lazy" />
                  <b>{f.title}</b><small>{f.note}</small>
                </div>
                {i < cs.flow.length - 1 && <span className="flow__arrow" aria-hidden="true"><Arrow d={NEXT} /></span>}
              </div>
            ))}
          </div>
          <ul className="cs-list flow-notes">{cs.flowNotes.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
      </section>

      {/* Visual design */}
      <section className="cs-section">
        <div className="wrap">
          <Head title="Typography" />
          <div className="type-specimen" style={cs.typography.font ? { "--cs-font": `'${cs.typography.font}'` } : undefined}>
            <div className="cs-card">
              <div className="aa">Aa</div>
              <h3 style={{ marginTop: 16 }}>{cs.typography.family}</h3>
              <p>{cs.typography.why}</p>
              <div className="weights">{cs.typography.weights.map((w) => <span key={w}>{w}</span>)}</div>
            </div>
            <div className="cs-card scale">
              {cs.typography.scale.map((t) => (
                <div className="scale__row" key={t.label}>
                  <span style={{ fontSize: t.size, fontWeight: t.weight }}>{t.sample}</span>
                  <small>{t.label} · {t.spec}</small>
                </div>
              ))}
            </div>
          </div>

          <div className="cs-head" style={{ marginTop: 72, marginBottom: 0 }}>
            <h2>Colour</h2>
            <p className="lede">{cs.colorNote}</p>
          </div>
          <div className="swatches">
            {cs.colors.map((c) => (
              <div className="swatch" key={c.hex}>
                <div className="swatch__chip" style={{ background: c.hex }}><span>{c.contrast.split(" ")[0]}</span></div>
                <div className="swatch__body"><b>{c.name}</b><code>{c.hex}</code><p>{c.role}</p><p>{c.contrast}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Screens */}
      <section className="cs-section">
        <div className="wrap">
          <Head title={h.screens} lede={h.screensLede} />
          {cs.chapters.map((c, i) => (
            <div className={`chapter${c.wide || c.mixed ? " chapter--wide" : i % 2 ? " chapter--flip" : ""}`} key={c.title}>
              <div className="chapter__text">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <ul className="decisions">
                  {c.decisions.map((d) => (
                    <li key={d.title}><b>{d.title}</b><span>{d.text}</span></li>
                  ))}
                </ul>
              </div>
              <div className="board">
                {c.hint && <span className="board__hint">{c.hint}</span>}
                <div className={c.wide ? `webs webs--${c.screens.length}` : c.mixed ? "duo" : "phones"}>
                  {c.screens.map((s) => s.web
                    ? <Web key={s.img} slug={slug} img={s.img} alt={s.alt} caption={s.caption} />
                    : <P key={s.img} img={s.img} alt={s.alt} ratio={s.ratio} className={c.small ? "phone-mock--sm" : ""} />)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Versions: one screen at several points in time */}
      {cs.versions && (
      <section className="cs-section">
        <div className="wrap">
          <Head title={cs.versions.title} lede={cs.versions.lede} />
          <ol className="versions">
            {cs.versions.items.map((v) => (
              <li key={v.label}>
                <div className="board"><P img={v.img} alt={v.label} ratio={v.ratio} /></div>
                <h3>{v.label}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      )}

      {/* Deep dives */}
      {cs.dives && (
      <section className="cs-section">
        <div className="wrap">
          <Head title="The two moves that matter most" lede="The price block and the payment step are where trust is won or lost." />
          {cs.dives.map((d) => (
            <div className="dive" key={d.title}>
              <div>
                <h3>{d.title}</h3>
                <div className="ba">
                  <div className="ba__before"><h4>Before: live app</h4><ul>{d.before.map((b) => <li key={b}>{b}</li>)}</ul></div>
                  <div className="ba__after"><h4>After: Heaven</h4><ul>{d.after.map((a) => <li key={a}>{a}</li>)}</ul></div>
                </div>
              </div>
              <div className="board"><div className="phones"><P img={d.img} alt={d.alt} className="phone-mock--crop" /></div></div>
            </div>
          ))}
        </div>
      </section>
      )}

      {/* Priorities */}
      {cs.priorities && (
      <section className="cs-section">
        <div className="wrap">
          <Head title="What to build first" lede={cs.priorities.note} />
          <div className="matrix">
            <span className="matrix__axis matrix__axis--y">Impact (estimated)</span>
            <div className="quad quad--win"><h4>Quick wins: high impact, low effort</h4><Tags items={cs.priorities.wins} /></div>
            <div className="quad quad--bet"><h4>Major bets: high impact, high effort</h4><Tags items={cs.priorities.bets} /></div>
            <div className="quad"><h4>Fill-ins: lower impact, low effort</h4><p style={{ color: "var(--muted)", fontSize: ".9rem" }}>Decided after baseline testing.</p></div>
            <div className="quad"><h4>Next round: designed later</h4><Tags items={cs.priorities.later} /></div>
            <span className="matrix__axis matrix__axis--x">Effort (estimated) →</span>
          </div>
        </div>
      </section>
      )}

      {/* Outcomes */}
      <section className="cs-section">
        <div className="wrap">
          <Head title={h.outcomes} lede={h.outcomesLede} />
          <div className="outcomes">
            {cs.outcomes.map((o) => <div className="outcome" key={o.area}><small>{o.area}</small><p>{o.goal}</p></div>)}
          </div>
        </div>
      </section>

      {/* Reflection */}
      <section className="cs-section">
        <div className="wrap">
          <Head title={h.reflection} />
          <div className="learned">
            {cs.learnings.map((l) => <div key={l.title}><h3>{l.title}</h3><p>{l.text}</p></div>)}
          </div>
        </div>
      </section>

      {/* Next */}
      <section className="cs-section cs-section--tight">
        <div className="wrap">
          <div className="cs-next">
            <div><small>Next case study</small><h3>{cs.next ? cs.next.label : "Fit&Flex gym booking app"}</h3></div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a className="btn btn--ghost" href="#work">All projects</a>
              {cs.next ? (
                <a className="btn btn--primary" href={`#/case/${cs.next.slug}`}>Read case study <Arrow d={NEXT} /></a>
              ) : (
              <a className="btn btn--primary" href="https://www.behance.net/gallery/219941115/My-casestudy-Fit-Flex" target="_blank" rel="noopener">
                View on Behance <Arrow d={OUT} />
              </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
