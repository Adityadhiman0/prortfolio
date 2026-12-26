import { useState } from "react";
import * as d from "./data.js";

const NAV = ["About", "Skills", "Experience", "Projects", "Education", "Contact"];

const Section = ({ id, title, children }) => (
  <section id={id}><h2>{title}</h2><div>{children}</div></section>
);
const Timeline = ({ items }) => items.map((e) => (
  <article className="row" key={e.title}>
    <h3>{e.title}</h3>
    <p className="muted">{e.org}, {e.date}</p>
    {e.points?.length > 0 && <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>}
  </article>
));

export default function App() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { profile: p } = d;
  const copy = () => navigator.clipboard?.writeText(p.email).then(() => setCopied(true)).catch(() => {});

  return (
    <>
      <header>
        <a href="#top" className="logo">AD</a>
        <button className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
        <nav className={open ? "open" : ""}>
          {NAV.map((n) => <a key={n} href={"#" + n.toLowerCase()} onClick={() => setOpen(false)}>{n}</a>)}
        </nav>
      </header>
      <main id="top">
        <div className="hero">
          <div className="detect">
            <span className="tag">Detected: {p.role}</span>
            <h1>{p.name}</h1>
          </div>
          <p className="lead">{p.intro}</p>
          <div className="actions">
            <a className="btn" href="#projects">View projects</a>
            <a className="btn ghost" href={p.github} target="_blank" rel="noreferrer">GitHub</a>
            {p.resume && <a className="btn ghost" href={p.resume} download>Download resume</a>}
          </div>
        </div>

        <Section id="about" title="About">
          <p>With a computer science degree and an MCA in progress, I enjoy turning everyday problems into working software, from automatic attendance to replacing a drawer full of remotes.</p>
          <p>I also design with Photoshop and Figma, so I care how things look as well as how they run.</p>
          <p className="muted">{d.interests}</p>
        </Section>
        <Section id="skills" title="Skills">
          {Object.entries(d.skills).map(([k, v]) => (
            <div className="row" key={k}><h3>{k}</h3><ul className="chips">{v.map((s) => <li key={s}>{s}</li>)}</ul></div>
          ))}
        </Section>
        <Section id="experience" title="Experience"><Timeline items={d.experience} /></Section>
        <Section id="projects" title="Projects">
          <div className="grid">
            {d.projects.map((x) => (
              <article className="card" key={x.name}>
                <p className="muted">{x.date}</p><h3>{x.name}</h3><p>{x.text}</p>
                <ul className="chips">{x.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              </article>
            ))}
          </div>
          <h3>Open source</h3><p>{d.openSource}</p>
        </Section>
        <Section id="education" title="Education">
          <Timeline items={d.education} />
          <h3>Certifications</h3>
          <ul>{d.certifications.map(([n, o]) => <li key={n}>{n}, <span className="muted">{o}</span></li>)}</ul>
        </Section>
        <Section id="contact" title="Contact">
          <p className="lead">Have an internship or a project in mind? Write to me.</p>
          <div className="actions">
            <a className="btn" href={"mailto:" + p.email}>Email me</a>
            <button className="btn ghost" onClick={copy}>{copied ? "Email copied" : "Copy email"}</button>
            {p.linkedin && <a className="btn ghost" href={p.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          </div>
          <p className="muted">{p.email}<br />{p.location}</p>
        </Section>
      </main>
      <footer>© {new Date().getFullYear()} {p.name}</footer>
    </>
  );
}
