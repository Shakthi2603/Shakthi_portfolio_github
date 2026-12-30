// What every page shares: the window light, the header with its menu, and the footer line.
import { nav, profile } from "../data.js";
import Icon from "./Icon.jsx";

export const asset = (path) => `${import.meta.env.BASE_URL}assets/${path}`;

export function Label({ children }) {
  return <p className="s-label"><span>{children}</span></p>;
}

export function Light() {
  return <div className="s-light" aria-hidden="true"><i /></div>;
}

export function Socials() {
  return (
    <div className="s-socials">
      <a href={profile.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><Icon name="linkedin" /></a>
      <a href={profile.behance} target="_blank" rel="noopener" aria-label="Behance"><b aria-hidden="true">Bē</b></a>
    </div>
  );
}

// `inside` is true on the case study pages, where the name slides over to show "Back".
export function Header({ inside = false }) {
  return (
    <header className="s-header">
      <a className={`s-name${inside ? " has-back" : ""}`} href={inside ? "#work" : "#home"} aria-label={inside ? "Back to all projects" : "Shakthi M, back to the top"}>
        {inside && <span className="s-name__back"><Icon name="back" /> Back</span>}
        <span className="s-name__text">{profile.name}</span>
      </a>
      <div className="s-menu" data-menu>
        <button className="s-menu__button" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu"><i /><i /></button>
        <nav className="s-menu__panel" id="menu" aria-label="Main">
          <ul>{nav.map((n) => <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>)}</ul>
          <div className="s-menu__foot">
            <Socials />
          </div>
        </nav>
      </div>
    </header>
  );
}

export function Button({ href, icon = "arrow", children, className = "", ...rest }) {
  return (
    <a className={`s-button ${className}`.trim()} href={href} {...rest}>
      <span className="s-button__face">{children}<span className="s-button__icon"><Icon name={icon} /><Icon name={icon} /></span></span>
    </a>
  );
}
