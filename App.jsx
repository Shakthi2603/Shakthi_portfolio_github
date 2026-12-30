import { useEffect, useState } from "react";
import { Header, Light } from "./components/Shell.jsx";
import Home from "./components/Home.jsx";
import CaseStudy from "./components/CaseStudy.jsx";
import CaseBrief from "./components/CaseBrief.jsx";
import arm from "./caseStudies/arm.js";
import heaven from "./caseStudies/heaven.js";
import { initMotion } from "./motion.js";

// Case studies live at #/case/<name>; every other address is a section of the home page.
const caseStudies = { arm, heaven };
const caseFrom = (hash) => caseStudies[hash.match(/^#\/case\/([\w-]+)/)?.[1]] || null;

export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const change = () => setHash(window.location.hash);
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  const cs = caseFrom(hash);

  // a new page starts at its top; coming home lands on the right section
  useEffect(() => {
    document.title = cs ? `${cs.title} | Shakthi M` : "Shakthi M, UX/UI Developer";
    const target = !cs && hash.length > 1 && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    else if (cs) window.scrollTo({ top: 0, behavior: "instant" });
    return initMotion();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cs]);

  return (
    <>
      <a className="s-skip" href="#main">Skip to content</a>
      <Light />
      <Header inside={Boolean(cs)} />
      <main id="main" key={cs ? cs.slug : "home"}>{cs ? cs.layout === "brief" ? <CaseBrief cs={cs} /> : <CaseStudy cs={cs} /> : <Home />}</main>
    </>
  );
}
