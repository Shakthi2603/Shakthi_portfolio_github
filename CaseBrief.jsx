// Short, editorial case study layout (used when a case study has layout: "brief").
import { Fragment } from "react";
import { shotSrc } from "./CaseStudy.jsx";

const BACK = "M19 12H5m6-6-6 6 6 6";
const NEXT = "M5 12h14m-6-6 6 6-6 6";
const OUT = "M7 17 17 7M8 7h9v9";
const LOCK = "M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3";

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const Intro = ({ title, text }) => (
  <div className="b-intro"><h3>{title}</h3><p>{text}</p></div>
);
const Tags = ({ items }) => (
  <ul className="b-tags">{items.map((t) => <li key={t}>{t}</li>)}</ul>
);
// Radio buttons drive the pieces through CSS alone (see case-brief.css).
const Radios = ({ name, names }) =>
  names.map((n, i) => (
    <input className="b-radio" type="radio" name={name} id={`${name}-${i + 1}`} aria-label={n} defaultChecked={i === 0} key={n} />
  ));

// The sync demo shows the same timetable twice, once for each side.
const Side = ({ sync, label, phone }) => (
  <div className={`sync__side${phone ? " sync__side--phone" : ""}`}>
    <b>{label}</b>
    <div className="sync__grid">
      <span />
      {sync.rooms.map((r) => <span className="room" key={r}>{r}</span>)}
      {sync.times.map((time, y) => (
        <Fragment key={time}>
          <span>{time}</span>
          {sync.rooms.map((r, x) => <label htmlFor={`sync-${y * 2 + x + 1}`} key={r}>Move here</label>)}
        </Fragment>
      ))}
      <div className="sync__lane"><div className="sync__class">{sync.subject}<small>{sync.batch}</small></div></div>
    </div>
  </div>
);

export default function CaseBrief({ cs }) {
  const { slug, banner, ops, sync, branches, apps, cost } = cs;
  const views = [branches.head, ...branches.items];
  const slots = sync.times.flatMap((time) => sync.rooms.map((room) => ({ time, room })));
  const phone = (p) => (
    <div className="b-phone" key={p.img}><img src={shotSrc(slug, p.img)} alt={p.alt} width="409" height="800" /></div>
  );

  return (
    <div className="cs brief">
      <section className="b-hero wrap">
        <a className="cs-back" href={`#${cs.home}`}><Icon d={BACK} /> All projects</a>
        <Tags items={cs.tags} />
        <h1>{cs.title}</h1>
        <p className="b-lede">{cs.lede}</p>
        <dl className="b-meta">
          {cs.meta.map((m) => <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>)}
          <div>
            <dt>Links</dt>
            <dd>
              {cs.links.map((l) => (
                <a className="b-link" href={l.href} title={l.title} target="_blank" rel="noopener" key={l.href}>{l.label} <Icon d={OUT} /></a>
              ))}
            </dd>
          </div>
        </dl>
      </section>

      <div className="wrap">
        <div className="b-banner">
          <div className="b-banner__text">
            <p>{banner.title.map((t) => <span key={t}>{t}</span>)}</p>
            <small>{banner.text}</small>
          </div>
          <div className="b-banner__phones">{banner.phones.map(phone)}</div>
        </div>
      </div>

      <div className="b-story wrap">
        {cs.story.map((s) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
            {s.points && <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>}
          </section>
        ))}
      </div>

      <section className="b-block wrap">
        <Intro title={ops.title} text={ops.text} />
        <div className="ops" role="group" aria-label={ops.title}>
          <Radios name="ops" names={ops.items.map((o) => o.label)} />
          <div className="ops__nodes">
            {ops.items.map((o, i) => <label htmlFor={`ops-${i + 1}`} key={o.label}><Icon d={o.icon} />{o.label}</label>)}
          </div>
          <div className="ops__hub">
            {ops.items.map((o) => (
              <div className="ops__panel" key={o.label}>
                <svg className="ops__art" viewBox="0 0 400 160" aria-hidden="true" dangerouslySetInnerHTML={{ __html: o.art }} />
                <h4>{o.label}</h4>
                <p>{o.text}</p>
                <ul className="ops__points">{o.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="b-block wrap">
        <Intro title={sync.title} text={sync.text} />
        <div className="sync" role="group" aria-label={sync.title}>
          <Radios name="sync" names={slots.map((s) => `${s.room}, ${s.time}`)} />
          <Side sync={sync} label={sync.admin} />
          <div className="sync__wire" aria-hidden="true" />
          <div className="sync__record" aria-live="polite">
            <small>{sync.record}</small>
            {slots.map((s) => <div className="sync__now" key={s.room + s.time}><b>{s.time}</b>{s.room}</div>)}
          </div>
          <div className="sync__wire" aria-hidden="true" />
          <Side sync={sync} label={sync.staff} phone />
        </div>
        <p className="b-claim">{sync.claim} <small>{sync.note}</small></p>
      </section>

      <section className="b-block wrap">
        <Intro title={branches.title} text={branches.text} />
        <div className="org" role="group" aria-label={branches.ask}>
          <Radios name="org" names={views.map((v) => v.label)} />
          <div className="org__views">
            {views.map((v, i) => <label htmlFor={`org-${i + 1}`} key={v.label}>{v.label}</label>)}
          </div>
          <div className="org__say" aria-live="polite">
            {views.map((v) => <p key={v.label}>{v.text || `${v.label} ${branches.own}`}</p>)}
          </div>
          <div className="org__head">
            <b>{branches.head.label}</b>
            <ul>{branches.head.does.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
          <div className="org__row">
            {branches.items.map((b) => (
              <div className="org__branch" key={b.label}>
                <b>{b.label}</b>
                <ul>{branches.measures.map((m, i) => <li key={m}>{m}<i style={{ "--w": `${b.bars[i]}%` }} /></li>)}</ul>
                <div className="org__lock"><Icon d={LOCK} />{branches.closed}</div>
              </div>
            ))}
          </div>
        </div>
        <p className="b-claim"><small>{branches.note}</small></p>
      </section>

      <section className="b-block wrap">
        <Intro title={apps.title} text={apps.text} />
        <div className="b-apps">
          {apps.groups.map((g) => (
            <div key={g.label}>
              <div className="b-apps__phones">{g.phones.map(phone)}</div>
              <h4>{g.label}</h4>
              <p>{g.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="b-block wrap">
        <div className="b-cost">
          <Intro title={cost.title} text={cost.text} />
          <div>
            <p className="b-cost__figure"><b>{cost.figure}</b>{cost.caption}</p>
            <div className="b-bars" aria-hidden="true">
              {cost.bars.map((b) => (
                <div key={b.label}><span>{b.label}</span><i style={{ "--from": `${b.from}%`, "--to": `${b.to || b.from}%` }} /></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="b-outcomes wrap">
        <h2>Outcomes</h2>
        <ul>{cs.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
        <p className="cs-note">{cs.disclaimer}</p>
      </section>

      <nav className="b-pager wrap" aria-label="More projects">
        <a href={cs.prev.href} target="_blank" rel="noopener">
          <Icon d={BACK} /><span><small>Previous project, on Behance</small>{cs.prev.label}</span>
        </a>
        <a href={`#/case/${cs.next.slug}`}>
          <span><small>Next project</small>{cs.next.label}</span>
          <img src={`${import.meta.env.BASE_URL}assets/${cs.next.thumb}.webp`} alt="" />
          <Icon d={NEXT} />
        </a>
      </nav>
    </div>
  );
}
