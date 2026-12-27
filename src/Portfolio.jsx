import React, { useState, useEffect, useRef } from "react";

/**
 * Karthik GVS — Portfolio
 * Pastel minimal single-file React component
 * Cool modern fonts + soft color palette
 */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap');

.kg {
  --bg: #F7F5F2;
  --bg-2: #FFFFFF;
  --bg-3: #F0EDE8;
  --ink: #2D2A32;
  --ink-soft: #6B6770;
  --line: #E8E4DF;
  --accent: #B8A4E8;
  --accent-2: #A8D5BA;
  --accent-3: #F5C6AA;
  --accent-soft: rgba(184, 164, 232, 0.15);
  --display: "Outfit", system-ui, sans-serif;
  --body: "Outfit", system-ui, sans-serif;
  --serif: "Instrument Serif", Georgia, serif;
  --maxw: 1120px;
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--body);
  font-size: 16.5px;
  line-height: 1.6;
  font-weight: 400;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}
.kg * { box-sizing: border-box; margin: 0; padding: 0; }
.kg a { color: inherit; text-decoration: none; }
.kg button { font: inherit; }
.kg ::selection { background: var(--accent); color: white; }
.kg .wrap { max-width: var(--maxw); margin: 0 auto; padding: 0 clamp(20px, 5vw, 48px); width: 100%; }

/* nav */
.kg header {
  position: sticky; top: 0; z-index: 60;
  background: color-mix(in srgb, var(--bg) 85%, transparent);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid transparent;
  transition: border-color .3s;
}
.kg header.scrolled { border-bottom-color: var(--line); }
.kg .nav { display: flex; align-items: center; justify-content: space-between; height: 64px; }
.kg .brand {
  font-weight: 600; font-size: 0.95rem; letter-spacing: -0.02em;
  background: none; border: 0; cursor: pointer; color: var(--ink);
}
.kg .brand span { color: var(--accent); }
.kg .nav-right { display: flex; align-items: center; gap: 28px; }
.kg .nav-links { display: flex; gap: 26px; }
.kg .nav-links button {
  background: none; border: 0; cursor: pointer;
  font-size: 0.88rem; font-weight: 500; color: var(--ink-soft);
  transition: color .2s; position: relative; padding: 4px 0;
}
.kg .nav-links button:hover, .kg .nav-links button.active { color: var(--ink); }
.kg .nav-links button.active::after {
  content: ""; position: absolute; left: 0; right: 0; bottom: -2px;
  height: 2px; background: var(--accent); border-radius: 2px;
}
.kg .burger { display: none; background: none; border: 0; cursor: pointer; font-size: 0.9rem; color: var(--ink); }

/* main */
.kg main { flex: 1; animation: viewIn .6s cubic-bezier(.2,.7,.2,1) both; }
@keyframes viewIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
.kg .view-pad { padding: clamp(48px, 8vw, 88px) 0; }

/* headers */
.kg .vhead { margin-bottom: clamp(36px, 5vw, 56px); }
.kg .eyebrow {
  font-size: 0.78rem; font-weight: 600; letter-spacing: 0.12em;
  text-transform: uppercase; color: var(--accent); display: inline-flex; align-items: center; gap: 10px;
}
.kg .eyebrow::before { content: ""; width: 6px; height: 6px; background: var(--accent); border-radius: 50%; }
.kg .vtitle {
  font-weight: 600; font-size: clamp(2.4rem, 7vw, 4.6rem);
  letter-spacing: -0.04em; line-height: 0.95; margin-top: 12px;
}
.kg .vtitle em { font-family: var(--serif); font-style: italic; font-weight: 400; color: var(--accent); }
.kg .vsub { color: var(--ink-soft); max-width: 52ch; margin-top: 16px; font-size: 1.05rem; font-weight: 400; }

/* HOME */
.kg .home { min-height: calc(100svh - 64px); display: flex; flex-direction: column; justify-content: center; padding: 24px 0 48px; }
.kg .status {
  display: inline-flex; align-items: center; gap: 8px;
  font-size: 0.72rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase;
  color: var(--ink-soft); background: var(--bg-3); border-radius: 100px; padding: 6px 14px; margin-bottom: 20px;
}
.kg .status .pulse { width: 6px; height: 6px; border-radius: 50%; background: var(--accent-2); animation: pulse 2.4s infinite; }
@keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(168,213,186,.4); } 70% { box-shadow: 0 0 0 8px transparent; } 100% { box-shadow: 0 0 0 0 transparent; } }
.kg .home-eyebrow { font-size: 0.82rem; font-weight: 500; letter-spacing: 0.04em; color: var(--ink-soft); margin-bottom: 18px; }
.kg .home-eyebrow b { color: var(--accent); font-weight: 600; }
.kg .name {
  font-weight: 600; letter-spacing: -0.05em; line-height: 0.88;
  font-size: clamp(3.2rem, 14vw, 9.5rem); color: var(--ink);
}
.kg .name em { font-family: var(--serif); font-style: italic; font-weight: 400; color: var(--accent); }
.kg .home-statement {
  font-weight: 400; font-size: clamp(1.15rem, 2vw, 1.45rem); line-height: 1.4;
  max-width: 36ch; margin-top: 28px; color: var(--ink-soft);
}
.kg .home-statement b { font-weight: 600; color: var(--ink); }

/* marquee */
.kg .marquee { overflow: hidden; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); padding: 14px 0; margin-top: 40px; }
.kg .track { display: inline-flex; white-space: nowrap; animation: scroll 40s linear infinite; }
.kg .marquee:hover .track { animation-play-state: paused; }
.kg .track span { font-size: 0.82rem; font-weight: 500; letter-spacing: 0.02em; color: var(--ink-soft); display: inline-flex; align-items: center; }
.kg .track span b { color: var(--accent); margin: 0 32px; font-weight: 600; }
@keyframes scroll { to { transform: translateX(-50%); } }

/* explore */
.kg .explore { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 40px; }
.kg .ex-card {
  border: 1px solid var(--line); border-radius: 16px; background: var(--bg-2);
  padding: 20px; cursor: pointer; text-align: left; transition: .25s;
  display: flex; flex-direction: column; justify-content: space-between; min-height: 120px;
}
.kg .ex-card:hover { border-color: var(--accent); transform: translateY(-4px); background: #FFFcfA; }
.kg .ex-card .num { font-size: 0.72rem; font-weight: 600; color: var(--ink-soft); letter-spacing: 0.04em; }
.kg .ex-card .bot { display: flex; align-items: center; justify-content: space-between; margin-top: 28px; }
.kg .ex-card .nm { font-weight: 600; font-size: 1.1rem; letter-spacing: -0.02em; }
.kg .ex-card .ar { color: var(--accent); font-size: 1.1rem; transition: transform .25s; }
.kg .ex-card:hover .ar { transform: translateX(3px); }

/* stats */
.kg .stats { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid var(--line); margin-top: clamp(44px, 6vw, 72px); }
.kg .stat { padding: 28px 18px 0 0; border-right: 1px solid var(--line); }
.kg .stat:last-child { border-right: 0; }
.kg .stat .n { font-weight: 600; font-size: clamp(2rem, 4vw, 3.2rem); letter-spacing: -0.03em; line-height: 1; color: var(--ink); }
.kg .stat .l { font-size: 0.7rem; font-weight: 500; letter-spacing: 0.04em; color: var(--ink-soft); margin-top: 10px; text-transform: uppercase; }

/* about strip */
.kg .home-about { display: grid; grid-template-columns: 1.15fr .85fr; gap: 40px; align-items: end; margin-top: clamp(44px, 6vw, 72px); }
.kg .home-about .lead {
  font-weight: 500; font-size: clamp(1.4rem, 3.2vw, 2.2rem); line-height: 1.2;
  letter-spacing: -0.02em; max-width: 18ch;
}
.kg .home-about .lead em { font-family: var(--serif); font-style: italic; color: var(--accent); }
.kg .home-about .side { color: var(--ink-soft); font-size: 1rem; }
.kg .home-about .side b { color: var(--ink); font-weight: 600; }
.kg .home-about .side p + p { margin-top: 12px; }

/* WORK cards */
.kg .work-card {
  border: 1px solid var(--line); border-radius: 20px; background: var(--bg-2);
  padding: clamp(24px, 3.5vw, 36px); transition: .25s;
}
.kg .work-card + .work-card { margin-top: 16px; }
.kg .work-card:hover { border-color: var(--accent); background: #FFFcfA; }
.kg .wc-top { display: flex; justify-content: space-between; gap: 16px; align-items: flex-start; flex-wrap: wrap; margin-bottom: 22px; }
.kg .wc-idx { font-size: 0.78rem; font-weight: 600; color: var(--accent); letter-spacing: 0.04em; }
.kg .wc-title { font-weight: 600; font-size: clamp(1.4rem, 2.8vw, 2rem); letter-spacing: -0.02em; line-height: 1.1; margin-top: 6px; max-width: 24ch; }
.kg .wc-domain {
  font-size: 0.7rem; font-weight: 600; color: var(--ink-soft); text-transform: uppercase;
  letter-spacing: 0.06em; background: var(--bg-3); border-radius: 100px; padding: 6px 12px; white-space: nowrap;
}
.kg .wc-body { display: grid; grid-template-columns: 1fr minmax(140px, auto); gap: 36px; align-items: start; }
.kg .wc-body ul { list-style: none; display: grid; gap: 10px; max-width: 62ch; }
.kg .wc-body li { position: relative; padding-left: 22px; color: var(--ink-soft); font-size: 0.98rem; }
.kg .wc-body li::before { content: "→"; position: absolute; left: 0; color: var(--accent); font-weight: 600; }
.kg .wc-body li b { color: var(--ink); font-weight: 600; }
.kg .wc-stack { display: flex; flex-direction: column; gap: 8px; }
.kg .wc-stack .sh { font-size: 0.66rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink-soft); margin-bottom: 2px; }
.kg .wc-stack .chip {
  font-size: 0.74rem; font-weight: 500; color: var(--ink);
  border: 1px solid var(--line); border-radius: 8px; padding: 6px 10px; background: var(--bg);
  text-align: center;
}

/* EXPERIENCE */
.kg .exp-card {
  border: 1px solid var(--line); border-radius: 18px; background: var(--bg-2);
  padding: clamp(22px, 3vw, 32px); transition: .25s;
}
.kg .exp-card + .exp-card { margin-top: 14px; }
.kg .exp-card:hover { border-color: var(--accent); }
.kg .exp-top { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; align-items: baseline; margin-bottom: 16px; }
.kg .exp-role { font-weight: 600; font-size: 1.3rem; letter-spacing: -0.01em; }
.kg .exp-org { color: var(--accent); font-weight: 600; font-size: 0.85rem; margin-top: 4px; }
.kg .exp-date { font-size: 0.74rem; font-weight: 500; color: var(--ink-soft); white-space: nowrap; }
.kg .exp-list { list-style: none; display: grid; gap: 8px; }
.kg .exp-list li { position: relative; padding-left: 18px; color: var(--ink-soft); font-size: 0.98rem; }
.kg .exp-list li::before { content: "·"; position: absolute; left: 4px; color: var(--accent); font-weight: 700; font-size: 1.4rem; top: -6px; }
.kg .exp-list li b { color: var(--ink); font-weight: 600; }

/* SKILLS */
.kg .skills-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
.kg .skill-card {
  border: 1px solid var(--line); border-radius: 16px; background: var(--bg-2); padding: 24px; transition: .25s;
}
.kg .skill-card:hover { border-color: var(--accent); }
.kg .skill-card h4 {
  font-size: 0.7rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase;
  color: var(--accent); margin-bottom: 16px;
}
.kg .pills { display: flex; flex-wrap: wrap; gap: 8px; }
.kg .pill {
  font-size: 0.86rem; font-weight: 500; color: var(--ink);
  border: 1px solid var(--line); border-radius: 10px; padding: 7px 12px; background: var(--bg);
  transition: .2s;
}
.kg .pill:hover { border-color: var(--accent); background: var(--accent-soft); }

/* CONTACT */
.kg .contact-view { min-height: calc(100svh - 64px); display: flex; flex-direction: column; justify-content: center; padding: 48px 0; }
.kg .big {
  font-weight: 600; font-size: clamp(2.2rem, 8vw, 5.8rem); letter-spacing: -0.04em; line-height: 0.95;
}
.kg .big em { font-family: var(--serif); font-style: italic; color: var(--accent); }
.kg .bigmail {
  display: inline-block; font-weight: 500; font-size: clamp(1.3rem, 4.5vw, 2.8rem);
  letter-spacing: -0.03em; margin-top: 28px; transition: color .25s;
}
.kg .bigmail:hover { color: var(--accent); }
.kg .contact-row { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 36px; }
.kg .contact-row a {
  font-size: 0.82rem; font-weight: 500; border: 1px solid var(--line); border-radius: 10px;
  padding: 10px 16px; color: var(--ink-soft); transition: .2s; background: var(--bg-2);
}
.kg .contact-row a:hover { color: var(--ink); border-color: var(--accent); background: var(--accent-soft); }

/* footer */
.kg footer { border-top: 1px solid var(--line); padding: 22px 0; }
.kg .foot {
  display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;
  font-size: 0.72rem; font-weight: 500; color: var(--ink-soft);
}

/* responsive */
@media (max-width: 860px) {
  .kg .explore { grid-template-columns: 1fr 1fr; }
  .kg .stats { grid-template-columns: 1fr 1fr; }
  .kg .stat { border-bottom: 1px solid var(--line); padding-bottom: 22px; }
  .kg .stat:nth-child(2) { border-right: 0; }
  .kg .home-about { grid-template-columns: 1fr; gap: 24px; }
  .kg .wc-body { grid-template-columns: 1fr; gap: 20px; }
  .kg .wc-stack { flex-direction: row; flex-wrap: wrap; }
  .kg .skills-grid { grid-template-columns: 1fr; }
}
@media (max-width: 600px) {
  .kg .nav-links { display: none; }
  .kg .nav-links.open {
    display: flex; position: fixed; inset: 64px 0 auto 0; flex-direction: column; gap: 0;
    background: var(--bg); border-bottom: 1px solid var(--line); z-index: 60;
  }
  .kg .nav-links.open button { padding: 16px clamp(20px, 5vw, 48px); border-bottom: 1px solid var(--line); text-align: left; }
  .kg .burger { display: block; }
  .kg .explore { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) {
  .kg * { animation: none !important; transition: none !important; }
  .kg .track { transform: none; }
}
`;

const MARQUEE = ["Python", "Automation", "Multi-Agent Systems", "GitHub Actions", "Data Pipelines", "PII Masking", "SQL", "LangChain", "RAG", "FAISS", "Pandas", "REST APIs", "CI/CD"];

const WORK = [
  {
    idx: "01",
    title: "Test Data Management End-to-End Automation",
    domain: "Multi-Agent · Automation",
    bullets: [
      ["", "Built a multi-agent system (Data Stewards, Jira fetcher, PII Masking, Script Generator) that reduced manual Test Data Management from 4 hours to 25 minutes via GitHub Actions."],
      ["", "Implemented Sensitive Column PII masking using custom algorithms and generated TPT scripts for loading masked data from PROD to Pre-PROD."],
      ["", "Created an end-to-end flow that pulls Jira tickets, requests approvals in comments, generates required sheets, and schedules data loads to GCC/IST environments."],
    ],
    stack: ["Python", "GitHub Actions", "Multi-Agent", "PII Masking", "TPT", "Jira"],
  },
  {
    idx: "02",
    title: "Royal Bank of Canada — Data Validation Automation",
    domain: "Automation · Data Pipelines",
    bullets: [
      ["", "Built automated data-validation pipelines in PyTest, cutting test execution time by 80%."],
      ["", "Designed and maintained Source-to-Target (S2T) validation and schema compliance checks across large Teradata environments."],
      ["", "Wrote reusable SQL and Python utilities for data quality and regression testing."],
    ],
    stack: ["Python", "SQL", "PyTest", "Teradata", "GitHub"],
  },
  {
    idx: "03",
    title: "MediBot — AI-Powered Medical Chatbot",
    domain: "Generative AI · RAG",
    bullets: [
      ["", "Designed and deployed a medical advisory chatbot using LangChain and Llama-2-7b-chat-hf."],
      ["", "Implemented Retrieval-Augmented Generation with FAISS vector database for context-aware responses."],
    ],
    stack: ["Python", "LangChain", "FAISS", "Llama-2", "Hugging Face"],
  },
];

const SKILLS = [
  { h: "Languages", items: ["Python", "SQL", "JavaScript"] },
  { h: "Automation & Engineering", items: ["GitHub Actions", "CI/CD", "Multi-Agent Systems", "Data Pipelines", "PII Masking", "Test Automation"] },
  { h: "AI & Libraries", items: ["LangChain", "RAG", "FAISS", "Pandas", "NumPy", "Scikit-learn"] },
  { h: "Tools", items: ["GitHub", "Jira", "VS Code", "Azure", "Teradata"] },
];

const NAV = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function Portfolio() {
  const [view, setView] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    setView(id);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="kg">
      <style>{CSS}</style>
      <header className={scrolled ? "scrolled" : ""}>
        <div className="wrap nav">
          <button className="brand" onClick={() => go("home")}>
            Karthik <span>GVS</span>
          </button>
          <div className="nav-right">
            <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
              {NAV.map((n) => (
                <button key={n.id} className={view === n.id ? "active" : ""} onClick={() => go(n.id)}>
                  {n.label}
                </button>
              ))}
            </nav>
            <button className="burger" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      <main>
        {view === "home" && (
          <div className="home wrap">
            <div className="status"><span className="pulse" /> Open to opportunities</div>
            <div className="home-eyebrow">Software Engineer <b>/ Automation & Agents</b></div>
            <div className="name">Karthik<br /><em>GVS.</em></div>
            <p className="home-statement">
              I build <b>automation systems and multi-agent pipelines</b> that turn hours of manual work into minutes.
            </p>

            <div className="marquee">
              <div className="track">
                {[...MARQUEE, ...MARQUEE].map((item, i) => (
                  <span key={i}>{item}<b>✦</b></span>
                ))}
              </div>
            </div>

            <div className="explore">
              {NAV.slice(1).map((n, i) => (
                <button key={n.id} className="ex-card" onClick={() => go(n.id)}>
                  <div className="num">0{i + 1}</div>
                  <div className="bot">
                    <div className="nm">{n.label}</div>
                    <div className="ar">→</div>
                  </div>
                </button>
              ))}
            </div>

            <div className="stats">
              <div className="stat"><div className="n">2</div><div className="l">Years Experience</div></div>
              <div className="stat"><div className="n">80%</div><div className="l">Faster Validation</div></div>
              <div className="stat"><div className="n">4h → 25m</div><div className="l">TDM Automation</div></div>
              <div className="stat"><div className="n">Multi-Agent</div><div className="l">Systems Built</div></div>
            </div>

            <div className="home-about">
              <div className="lead">Building systems that <em>remove toil</em> from data workflows.</div>
              <div className="side">
                <p><b>Software Engineer</b> at Tech Mahindra with 2 years of experience designing automation, multi-agent systems, and data pipelines.</p>
                <p>Recently led the Test Data Management end-to-end automation that reduced a 4-hour manual process to a 25-minute GitHub Actions run.</p>
              </div>
            </div>
          </div>
        )}

        {view === "work" && (
          <div className="view-pad wrap">
            <div className="vhead">
              <div className="eyebrow">Selected Work</div>
              <h2 className="vtitle">Projects that <em>ship</em></h2>
              <p className="vsub">Automation systems, multi-agent workflows, and data pipelines with measurable impact.</p>
            </div>
            {WORK.map((w) => (
              <article key={w.idx} className="work-card">
                <div className="wc-top">
                  <div>
                    <div className="wc-idx">{w.idx}</div>
                    <h3 className="wc-title">{w.title}</h3>
                  </div>
                  <div className="wc-domain">{w.domain}</div>
                </div>
                <div className="wc-body">
                  <ul>
                    {w.bullets.map((b, i) => (
                      <li key={i}>{b[0] && <b>{b[0]}</b>}{b[1]}</li>
                    ))}
                  </ul>
                  <div className="wc-stack">
                    <div className="sh">Stack</div>
                    {w.stack.map((s) => <div key={s} className="chip">{s}</div>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {view === "experience" && (
          <div className="view-pad wrap">
            <div className="vhead">
              <div className="eyebrow">Experience</div>
              <h2 className="vtitle">Where I <em>build</em></h2>
            </div>
            <article className="exp-card">
              <div className="exp-top">
                <div>
                  <div className="exp-role">Associate Software Engineer</div>
                  <div className="exp-org">Tech Mahindra</div>
                </div>
                <div className="exp-date">Nov 2024 — Present · 2 years</div>
              </div>
              <ul className="exp-list">
                <li><b>Multi-Agent Automation:</b> Led development of the Test Data Management end-to-end system with 4 specialized agents, reducing manual effort from 4 hours to 25 minutes.</li>
                <li><b>Data Pipelines:</b> Built PII masking workflows and TPT script generation for secure data movement from PROD to Pre-PROD environments.</li>
                <li><b>Automation Engineering:</b> Designed PyTest-based validation pipelines that cut test execution time by 80% on large Teradata datasets.</li>
                <li>Collaborated with data stewards and business teams to automate approval flows directly inside Jira.</li>
              </ul>
            </article>
          </div>
        )}

        {view === "skills" && (
          <div className="view-pad wrap">
            <div className="vhead">
              <div className="eyebrow">Capabilities</div>
              <h2 className="vtitle">What I <em>use</em></h2>
            </div>
            <div className="skills-grid">
              {SKILLS.map((s) => (
                <div key={s.h} className="skill-card">
                  <h4>{s.h}</h4>
                  <div className="pills">
                    {s.items.map((item) => <span key={item} className="pill">{item}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === "contact" && (
          <div className="contact-view wrap">
            <div className="big">Let’s <em>build</em> something.</div>
            <a className="bigmail" href="mailto:karthikgvs7@gmail.com">karthikgvs7@gmail.com</a>
            <div className="contact-row">
              <a href="https://www.linkedin.com/in/karthikgvs/" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="https://github.com/Karthikgvs7" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://karthikgvs.netlify.app/" target="_blank" rel="noreferrer">Portfolio</a>
            </div>
          </div>
        )}
      </main>

      <footer>
        <div className="wrap foot">
          <div>© 2026 Karthik GVS</div>
          <div>Hyderabad, India</div>
        </div>
      </footer>
    </div>
  );
}
