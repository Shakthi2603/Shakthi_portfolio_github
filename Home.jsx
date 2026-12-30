// The home page, section by section. The movement is in motion.js; the words are in data.js.
import { profile, hero, wall, intro, process, beliefs, work, about, skills, toolbox, certificates, faq, contact } from "../data.js";
import { asset, Button, Label, Socials } from "./Shell.jsx";
import Icon from "./Icon.jsx";

const Chip = ({ kind }) => {
  if (kind === "me") {
    return (
      <button className="s-chip s-chip--me" type="button" data-hello aria-label={hero.greeting}>
        <img src={asset("hero/work.webp")} alt="" width="1313" height="1198" />
        <img src={asset("hero/hi.webp")} alt="" width="1313" height="1198" />
        <span className="s-chip__say">{hero.greeting}</span>
      </button>
    );
  }
  return (
    <span className={`s-chip s-chip--${kind}`} data-reel="x" aria-hidden="true">
      <span className="s-chip__track">
        {hero.tools.map((t) => <b key={t}>{t}</b>)}
      </span>
    </span>
  );
};

export function Hero() {
  return (
    <section className="s-hero s-wrap" id="home">
      <div className="s-rays" aria-hidden="true"><i /></div>
      <p className="s-status"><i />{hero.status}</p>
      <h1 className="s-hero__title" data-letters aria-label="Every design starts with empathize.">
        {hero.headline.map((line, n) => (
          <span className="s-hero__line" key={n}>
            {line.map((part) => part.chip ? <Chip key={part.chip} kind={part.chip} /> : <span className={part.soft ? "is-soft" : undefined} key={part.text}>{part.text}</span>)}
          </span>
        ))}
      </h1>
      <p className="s-hero__text">{hero.text}</p>
      <div className="s-hero__actions">
        <Button href="#work">View projects</Button>
        {/* <a className="s-plain" href={asset(profile.resume)} download>Download CV</a> */}
      </div>
    </section>
  );
}

export function Wall() {
  return (
    <section className="s-wall" aria-label="Screens I designed for ARM, Heaven, Fit&Flex and VoyageX">
      <div className="s-wall__window" data-window>
        {wall.rows.map((row, n) => (
          <div className="s-wall__row" data-wall={n % 2 ? -1 : 1} key={row[0]}>
            {row.map((s) => {
              const wide = wall.wide.includes(s);
              return <img className={wide ? "is-wide" : undefined} key={s} src={asset(`${s}.webp`)} alt="" width={wide ? 1279 : 590} height={wide ? 718 : 1270} decoding="async" draggable="false" />;
            })}
          </div>
        ))}
        <div className="s-wall__film" />
        <a className="s-folder" href="#work">
          <span className="s-folder__label">{wall.label}</span>
          <span className="s-folder__body" aria-hidden="true">
            <img src={asset("heaven/home.webp")} alt="" /><img src={asset("arm/m-student.webp")} alt="" /><img src={asset("heaven/splash.webp")} alt="" />
            <i />
          </span>
        </a>
      </div>
    </section>
  );
}

export function Intro() {
  return (
    <section className="s-intro s-wrap" data-intro>
      <Label>{intro.label}</Label>
      <p className="s-intro__text" data-fill>{intro.text}</p>
      <ul className="s-tags">
        {intro.tags.map((t) => (
          <li key={t.label}><span className="s-tag" data-tag={t.words}><span className="s-tag__icon"><Icon name={t.icon} /></span>{t.label}</span></li>
        ))}
      </ul>
    </section>
  );
}

export function Process() {
  return (
    <section className="s-section s-wrap" id="process">
      <Label>{process.label}</Label>
      <h2 className="s-title" data-rise>{process.title}</h2>
      <div className="s-steps" data-steps>
        <svg className="s-steps__lines" aria-hidden="true"><path pathLength="1" /><path pathLength="1" /></svg>
        {process.steps.map((s, n) => (
          <article className="s-step" key={s.title}>
            <span className="s-step__number" aria-hidden="true">{n + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
      <p className="s-steps__hint" aria-hidden="true">{process.hint}</p>
      <div className="s-beliefs">
        {beliefs.map((b) => <figure key={b.about}><p data-fill>{b.text}</p><figcaption>{b.about}</figcaption></figure>)}
      </div>
    </section>
  );
}

const Shot = ({ shot, className }) => <span className={`s-shot s-shot--${shot.kind} ${className}`}><img src={asset(`${shot.img}.webp`)} alt="" loading="lazy" /></span>;

export function Work() {
  return (
    <section className="s-section s-wrap" id="work">
      <Label>{work.label}</Label>
      <h2 className="s-title" data-rise>{work.title}</h2>
      <div className="s-works">
        {work.items.map((p) => (
          <a className={`s-work s-work--${p.key}`} id={p.id} key={p.key} data-work href={p.case ? `#/case/${p.case}` : p.link} {...(p.link ? { target: "_blank", rel: "noopener" } : {})}>
            <span className="s-work__cover" aria-hidden="true">
              {p.sides.map((s, n) => <Shot shot={s} key={s.img} className={`is-side is-side-${n + 1}`} />)}
              <Shot shot={p.front} className="is-front" />
              <span className="s-work__go"><Icon name={p.case ? "arrow" : "out"} /></span>
            </span>
            <div className="s-work__foot">
              <h3>{p.title}</h3>
              <span className="s-work__tags">{p.tags.map((t) => <i key={t}>{t}</i>)}</span>
              <span className="s-work__line">{p.line}{p.link && <span className="s-hidden"> Opens on Behance.</span>}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

// One row that opens and closes. Used by the journey and by the questions.
const Fold = ({ id, head, text, level: Level = "h3" }) => (
  <div className="s-fold" data-fold>
    <Level><button type="button" aria-expanded="false" aria-controls={id}>{head}<Icon name="plus" className="s-icon s-fold__plus" /></button></Level>
    <div className="s-fold__body" id={id}><div><p>{text}</p></div></div>
  </div>
);

export function About() {
  return (
    <section className="s-section s-wrap" id="about">
      <Label>{about.label}</Label>
      <h2 className="s-title" data-rise>{about.title} <span className="is-soft">{about.titleSoft}</span></h2>
      <div className="s-about">
        <div className="s-about__side">
          <button className="s-photo" type="button" data-hello aria-label={hero.greeting}>
            <span className="s-photo__frame">
              <img src={asset("hero/work.webp")} alt="Shakthi wearing headphones, working at a red laptop" width="1313" height="1198" />
              <img src={asset("hero/hi.webp")} alt="" width="1313" height="1198" />
            </span>
            <span className="s-photo__say">{hero.greeting}</span>
          </button>
          <div className="s-about__who"><Socials /><p><b>{profile.name}</b>UX/UI Developer</p></div>
        </div>
        <div className="s-about__main">
          <svg className="s-face" data-face viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" /><path d="M15 29c4 7 14 7 18 0" /><g><circle cx="18" cy="20" r="2.4" /><circle cx="30" cy="20" r="2.4" /></g></svg>
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <div className="s-journey">
            {about.journey.map((j, n) => <Fold key={j.title} id={`journey-${n + 1}`} text={j.text} head={<><b>{j.title}</b><span>{j.org}</span><time>{j.when}</time></>} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

const ToolMark = ({ name }) => {
  const t = toolbox[name];
  return t.icon ? <img src={asset(`tools/${t.icon}.svg`)} alt="" width="24" height="24" /> : <i style={{ background: t.bg, color: t.fg }} aria-hidden="true">{t.short}</i>;
};

const SkillList = ({ stage, className }) => (
  <ul className={className} aria-label="Skills">{stage.skills.map((k, n) => <li key={k}><Icon name={stage.icons[n]} />{k}</li>)}</ul>
);

// What each stage looks like on the board
const STAGE = {
  notes: (s) => <ul className="s-notes" aria-label="Skills">{s.skills.map((k) => <li key={k} data-note>{k}</li>)}</ul>,
  flow: (s) => <SkillList stage={s} className="s-flow" />,
  make: (s) => (
    <div className="s-make">
      <div className="s-phone s-wipe" data-wipe>
        <img src={asset("heaven/home.webp")} alt="Home screen of Heaven, my Amazon redesign" loading="lazy" width="590" height="1799" />
        <img className="s-wipe__wire" src={asset("heaven/home-wire.svg")} alt="" loading="lazy" width="590" height="1799" />
        <span className="s-wipe__bar" aria-hidden="true" />
        <input type="range" min="0" max="100" defaultValue="50" aria-label="Slide between the wireframe and the finished screen" />
      </div>
      <SkillList stage={s} className="s-props" />
    </div>
  ),
  proto: (s) => (
    <div className="s-proto">
      <div className="s-phone"><img src={asset("heaven/product.webp")} alt="" loading="lazy" width="558" height="2000" /><span className="s-proto__tap" /></div>
      <svg className="s-proto__wire" viewBox="0 0 60 80" aria-hidden="true"><path pathLength="1" d="M4 58C34 58 24 20 52 20" /><path d="m46 14 7 6-7 6" /></svg>
      <div className="s-phone"><img src={asset("heaven/checkout.webp")} alt="" loading="lazy" width="590" height="1889" /></div>
      <SkillList stage={s} className="s-props" />
    </div>
  ),
  code: (s) => (
    <div className="s-code">
      <p aria-hidden="true"><i /><i /><i /><span>skills.js</span></p>
      <p aria-hidden="true"><b>export const</b> build = [</p>
      <ul aria-label="Skills">{s.skills.map((k) => <li key={k}>{k}</li>)}</ul>
      <p aria-hidden="true">];<span className="s-code__caret" /></p>
    </div>
  ),
};

export function Skills() {
  return (
    <section className="s-section s-wrap" id="skills">
      <Label>{skills.label}</Label>
      <h2 className="s-title" data-rise>{skills.title}</h2>
      <p className="s-skills__text">{skills.text}</p>
      <div className="s-board" data-board>
        <ol className="s-board__canvas">
          {skills.stages.map((s, n) => (
            <li className={`s-zone s-zone--${s.kind}`} key={s.title} data-zone={s.tools.join("|")}>
              <div className="s-zone__head">
                <h3><span aria-hidden="true">{n + 1}</span>{s.title}</h3>
                <span className="s-zone__tools">{s.tools.map((t) => <span key={t} title={t}><ToolMark name={t} /><span className="s-hidden">{t}</span></span>)}</span>
              </div>
              <p className="s-zone__line">{s.line}</p>
              {STAGE[s.kind](s)}
            </li>
          ))}
        </ol>
        <div className="s-tools" role="group" aria-label="Tools">
          {Object.keys(toolbox).map((t) => <button className="s-tool" type="button" key={t} data-tool={t} aria-pressed="false"><ToolMark name={t} />{t}</button>)}
        </div>
        <span className="s-me" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 3l16 7-7 2.5L10 20z" /></svg><b>{skills.cursor}</b></span>
      </div>
      <p className="s-steps__hint">{skills.hint}</p>
    </section>
  );
}

export function Certificates() {
  return (
    <section className="s-section s-wrap" id="certificates">
      <Label>{certificates.label}</Label>
      <h2 className="s-title" data-rise>{certificates.title}</h2>
      <ul className="s-certs">
        {certificates.items.map((c) => (
          <li key={c.file}>
            <a href={c.link} target="_blank" rel="noopener">
              <span className="s-certs__paper"><img src={asset(`certs/${c.file}-s.webp`)} alt="" loading="lazy" /></span>
              <b>{c.title}</b><span>{c.issuer}, {c.date}</span><em>{c.action} <Icon name="out" /></em>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Faq() {
  return (
    <section className="s-section s-wrap" id="faq">
      <Label>{faq.label}</Label>
      <h2 className="s-title" data-rise>{faq.title}</h2>
      <div className="s-faq">
        <div className="s-ask" data-tilt>
          <span className="s-ask__face"><img src={asset("hero/hi.webp")} alt="" width="1313" height="1198" /></span>
          <p className="s-ask__title">{faq.card}</p>
          <Button href={`mailto:${profile.email}`}>Email me</Button>
          <button className="s-copy" type="button" data-copy={profile.email}><Icon name="copy" /><span aria-live="polite">{profile.email}</span></button>
        </div>
        <div>{faq.items.map((f, n) => <Fold key={f.q} id={`answer-${n + 1}`} head={<span>{f.q}</span>} text={f.a} />)}</div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="s-contact" id="contact" data-contact>
      <div className="s-contact__room">
        <div className="s-contact__lamp" aria-hidden="true" />
        <Label>{contact.label}</Label>
        <h2 className="s-contact__title" data-letters aria-label={`${contact.title} ${contact.titleSoft}`}><span>{contact.title}</span> <span className="is-soft">{contact.titleSoft}</span></h2>
        <p>{contact.text}</p>
        <Button className="s-button--light" href={`mailto:${profile.email}`} data-magnet>{contact.button}</Button>
        <footer>
          <p><a href={profile.phoneHref}>{profile.phone}</a><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <p>Designed and built by Shakthi</p>
          <Socials />
        </footer>
      </div>
    </section>
  );
}

export default function Home() {
  return <><Hero /><Wall /><Intro /><Process /><Work /><About /><Skills /><Certificates /><Faq /><Contact /></>;
}
