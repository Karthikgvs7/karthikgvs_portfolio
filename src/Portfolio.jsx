import React, { useState, useEffect, useRef } from "react";

/**
 * Karthik GVS — Portfolio (single-file React component)
 * Navigated multi-view layout (Home / Work / Experience / Skills / Contact).
 * Self-contained: injects its own fonts + styles. Usage:
 *   import Portfolio from "./Portfolio"; <Portfolio />
 */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@500;600;700;800&family=Inter:wght@400;500;600&family=Space+Mono:wght@400;700&display=swap');

.kg{
  --paper:#0B0C10; --paper-2:#13141B; --paper-3:#181A22; --ink:#ECEDF2; --ink-soft:#888B9C;
  --line:#222431; --accent:#7C83FF; --accent-2:#34E0C4; --accent-soft:rgba(124,131,255,.12); --glow:rgba(124,131,255,.20);
  --display:"Syne",system-ui,sans-serif; --body:"Inter",system-ui,sans-serif; --mono:"Space Mono",ui-monospace,monospace;
  --maxw:1240px;
  position:relative; min-height:100vh; display:flex; flex-direction:column;
  background:var(--paper); color:var(--ink);
  font-family:var(--body); font-size:16px; line-height:1.55; -webkit-font-smoothing:antialiased; overflow-x:hidden;
  transition:background .4s ease,color .4s ease;
}
.kg[data-theme="light"]{
  --paper:#F2F1EC; --paper-2:#FBFAF6; --paper-3:#FFFFFF; --ink:#15140F; --ink-soft:#6A685E;
  --line:#DCDAD0; --accent:#2A2AE0; --accent-2:#0E9C82; --accent-soft:rgba(42,42,224,.09); --glow:rgba(42,42,224,.14);
}
.kg *{box-sizing:border-box;margin:0;padding:0}
.kg a{color:inherit;text-decoration:none}
.kg button{font:inherit}
.kg ::selection{background:var(--accent);color:var(--paper)}
.kg .wrap{max-width:var(--maxw);margin:0 auto;padding:0 clamp(22px,5vw,56px);width:100%}

/* shared ambient atmosphere (ties every view to the hero) */
.kg .ambient{position:fixed;inset:0;z-index:0;pointer-events:none;background:radial-gradient(46% 46% at 50% 20%,var(--glow),transparent 72%)}
.kg .ambient::after{content:"";position:absolute;inset:0;opacity:.45;
  background-image:radial-gradient(var(--line) 1px,transparent 1px);background-size:32px 32px;
  -webkit-mask-image:radial-gradient(ellipse 78% 58% at 50% 18%,#000,transparent 80%);
          mask-image:radial-gradient(ellipse 78% 58% at 50% 18%,#000,transparent 80%)}
.kg .grain{position:fixed;inset:0;z-index:4;pointer-events:none;opacity:.35;mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");}
.kg .progress{position:fixed;top:0;left:0;height:2px;width:0;background:var(--accent);z-index:80;transition:width .08s linear;box-shadow:0 0 12px var(--accent)}

/* nav */
.kg header{position:sticky;top:0;z-index:60;transition:background .3s,border-color .3s}
.kg header.scrolled{background:color-mix(in srgb,var(--paper) 78%,transparent);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
.kg .nav{display:flex;align-items:center;justify-content:space-between;height:68px;position:relative;z-index:1}
.kg .brand{font-family:var(--mono);font-weight:700;font-size:.74rem;letter-spacing:.06em;white-space:nowrap;background:none;border:0;cursor:pointer;color:var(--ink)}
.kg .brand i{color:var(--accent);font-style:normal}
.kg .nav-right{display:flex;align-items:center;gap:22px}
.kg .nav-links{display:flex;gap:22px}
.kg .nav-links button{background:none;border:0;cursor:pointer;font-family:var(--mono);font-size:.74rem;letter-spacing:.05em;color:var(--ink-soft);text-transform:uppercase;transition:color .2s;position:relative;padding:4px 0}
.kg .nav-links button:hover,.kg .nav-links button.active{color:var(--ink)}
.kg .nav-links button.active::after{content:"";position:absolute;left:0;right:0;bottom:-3px;height:1.5px;background:var(--accent)}
.kg .toggle{width:34px;height:34px;border:1px solid var(--line);border-radius:50%;background:none;color:var(--ink);cursor:pointer;display:grid;place-items:center;font-size:.9rem;transition:.25s}
.kg .toggle:hover{border-color:var(--accent);color:var(--accent);transform:rotate(18deg)}
.kg .burger{display:none;background:none;border:0;cursor:pointer;font-family:var(--mono);font-size:.74rem;letter-spacing:.05em;color:var(--ink);text-transform:uppercase}

/* view container */
.kg main{flex:1;position:relative;z-index:1;animation:viewIn .55s cubic-bezier(.2,.7,.2,1) both}
@keyframes viewIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
.kg .view-pad{padding:clamp(46px,8vw,96px) 0}

/* shared view header */
.kg .vhead{margin-bottom:clamp(40px,6vw,64px)}
.kg .eyebrow{font-family:var(--mono);font-size:.74rem;letter-spacing:.18em;text-transform:uppercase;color:var(--ink-soft);display:inline-flex;align-items:center;gap:12px}
.kg .eyebrow::before{content:"";width:8px;height:8px;background:var(--accent);border-radius:50%;box-shadow:0 0 10px var(--accent)}
.kg .vtitle{font-family:var(--display);font-weight:800;text-transform:uppercase;font-size:clamp(2.6rem,8vw,5.4rem);letter-spacing:-.035em;line-height:.9;margin-top:18px}
.kg .vtitle .dot{color:var(--accent)}
.kg .vsub{color:var(--ink-soft);max-width:56ch;margin-top:18px;font-size:1.02rem}

/* ---------- HOME ---------- */
.kg .home{min-height:calc(100svh - 68px);display:flex;flex-direction:column;justify-content:center;padding:30px 0 50px}
.kg .status{display:inline-flex;align-items:center;gap:9px;font-family:var(--mono);font-size:.7rem;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-soft);border:1px solid var(--line);border-radius:100px;padding:7px 14px;margin-bottom:22px}
.kg .status .pulse{width:7px;height:7px;border-radius:50%;background:var(--accent-2);animation:pulse 2.2s infinite}
@keyframes pulse{0%{box-shadow:0 0 0 0 var(--accent-soft)}70%{box-shadow:0 0 0 8px transparent}100%{box-shadow:0 0 0 0 transparent}}
.kg .home-eyebrow{font-family:var(--mono);font-size:.78rem;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-soft);display:flex;flex-wrap:wrap;gap:8px 16px;margin-bottom:24px}
.kg .home-eyebrow b{color:var(--accent);font-weight:400}
.kg .namewrap{position:relative;display:block;cursor:default}
.kg .name{font-family:var(--display);font-weight:800;text-transform:uppercase;line-height:.84;letter-spacing:-.04em;
  font-size:clamp(3rem,16vw,12rem);position:relative;color:var(--ink);display:block;max-width:100%;white-space:nowrap}
.kg .name .layer{display:block}
.kg .name .spot{position:absolute;inset:0;color:var(--accent);
  -webkit-mask-image:radial-gradient(circle 160px at var(--mx,-600px) var(--my,-600px),#000 0%,#000 32%,transparent 70%);
          mask-image:radial-gradient(circle 160px at var(--mx,-600px) var(--my,-600px),#000 0%,#000 32%,transparent 70%);}
.kg .name .dot{color:var(--accent)}
.kg .home-statement{font-family:var(--display);font-weight:500;font-size:clamp(1.1rem,2.2vw,1.55rem);line-height:1.3;max-width:34ch;margin-top:36px}
.kg .home-statement b{font-weight:700;color:var(--accent)}

/* marquee */
.kg .marquee{overflow:hidden;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:15px 0;margin-top:46px}
.kg .track{display:inline-flex;white-space:nowrap;animation:scroll 36s linear infinite;will-change:transform}
.kg .marquee:hover .track{animation-play-state:paused}
.kg .track span{font-family:var(--mono);font-size:.84rem;letter-spacing:.04em;text-transform:uppercase;color:var(--ink-soft);display:inline-flex;align-items:center}
.kg .track span b{color:var(--accent);margin:0 36px;font-weight:400}
@keyframes scroll{to{transform:translateX(-50%)}}

/* explore cards */
.kg .explore{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:46px}
.kg .ex-card{border:1px solid var(--line);border-radius:15px;background:var(--paper-2);padding:22px;cursor:pointer;color:inherit;text-align:left;transition:.25s;display:flex;flex-direction:column;justify-content:space-between;min-height:128px}
.kg .ex-card:hover{border-color:var(--accent);transform:translateY(-5px);background:var(--paper-3)}
.kg .ex-card .num{font-family:var(--mono);color:var(--ink-soft);font-size:.74rem;letter-spacing:.05em}
.kg .ex-card .bot{display:flex;align-items:center;justify-content:space-between;margin-top:34px}
.kg .ex-card .nm{font-family:var(--display);font-weight:700;font-size:1.2rem;letter-spacing:-.01em}
.kg .ex-card .ar{color:var(--accent);font-size:1.2rem;transition:transform .25s}
.kg .ex-card:hover .ar{transform:translateX(4px)}

/* ---------- STATS ---------- */
.kg .stats{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid var(--line);margin-top:clamp(50px,7vw,90px)}
.kg .stat{padding:30px 22px 0 0;border-right:1px solid var(--line)}
.kg .stat:last-child{border-right:0}
.kg .stat .n{font-family:var(--display);font-weight:700;font-size:clamp(2.2rem,4.6vw,3.6rem);letter-spacing:-.03em;line-height:1}
.kg .stat .l{font-family:var(--mono);font-size:.72rem;letter-spacing:.04em;color:var(--ink-soft);margin-top:12px;text-transform:uppercase;line-height:1.5}

/* about strip on home */
.kg .home-about{display:grid;grid-template-columns:1.2fr .8fr;gap:48px;align-items:end;margin-top:clamp(50px,7vw,84px)}
.kg .home-about .lead{font-family:var(--display);font-weight:600;font-size:clamp(1.5rem,3.6vw,2.5rem);line-height:1.18;letter-spacing:-.02em;max-width:20ch}
.kg .home-about .lead .q{color:var(--accent)}
.kg .home-about .side{color:var(--ink-soft);font-size:1rem}
.kg .home-about .side b{color:var(--ink);font-weight:600}
.kg .home-about .side p+p{margin-top:14px}

/* ---------- WORK ---------- */
.kg .work-card{border:1px solid var(--line);border-radius:20px;background:var(--paper-2);padding:clamp(26px,4vw,42px);transition:.25s}
.kg .work-card+.work-card{margin-top:22px}
.kg .work-card:hover{border-color:var(--accent);background:var(--paper-3)}
.kg .wc-top{display:flex;justify-content:space-between;gap:20px;align-items:flex-start;flex-wrap:wrap;margin-bottom:26px}
.kg .wc-idx{font-family:var(--mono);color:var(--accent);font-size:.8rem;letter-spacing:.05em}
.kg .wc-title{font-family:var(--display);font-weight:700;font-size:clamp(1.5rem,3.2vw,2.3rem);letter-spacing:-.02em;line-height:1.05;margin-top:8px;max-width:22ch}
.kg .wc-domain{font-family:var(--mono);font-size:.72rem;color:var(--ink-soft);text-transform:uppercase;letter-spacing:.05em;border:1px solid var(--line);border-radius:100px;padding:7px 14px;white-space:nowrap}
.kg .wc-body{display:grid;grid-template-columns:1fr minmax(150px,auto);gap:44px;align-items:start}
.kg .wc-body ul{list-style:none;display:grid;gap:12px;max-width:64ch}
.kg .wc-body li{position:relative;padding-left:26px;color:var(--ink-soft);font-size:.99rem}
.kg .wc-body li::before{content:"→";position:absolute;left:0;color:var(--accent);font-family:var(--mono)}
.kg .wc-body li b{color:var(--ink);font-weight:600}
.kg .wc-stack{display:flex;flex-direction:column;gap:9px}
.kg .wc-stack .sh{font-family:var(--mono);font-size:.68rem;letter-spacing:.12em;text-transform:uppercase;color:var(--ink-soft);margin-bottom:4px}
.kg .wc-stack .chip{font-family:var(--mono);font-size:.74rem;color:var(--ink);border:1px solid var(--line);border-radius:8px;padding:7px 11px;background:var(--paper);text-align:center}

/* ---------- EXPERIENCE ---------- */
.kg .exp-card{border:1px solid var(--line);border-radius:18px;background:var(--paper-2);padding:clamp(24px,3.5vw,36px);transition:.25s}
.kg .exp-card+.exp-card{margin-top:20px}
.kg .exp-card:hover{border-color:var(--accent)}
.kg .exp-top{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;align-items:baseline;margin-bottom:20px}
.kg .exp-role{font-family:var(--display);font-weight:700;font-size:1.4rem;letter-spacing:-.01em}
.kg .exp-org{color:var(--accent);font-family:var(--mono);font-size:.82rem;margin-top:6px;letter-spacing:.03em}
.kg .exp-date{font-family:var(--mono);font-size:.74rem;color:var(--ink-soft);letter-spacing:.04em;white-space:nowrap}
.kg .exp-list{list-style:none;display:grid;gap:10px}
.kg .exp-list li{position:relative;padding-left:22px;color:var(--ink-soft);font-size:.99rem}
.kg .exp-list li::before{content:"·";position:absolute;left:6px;color:var(--accent);font-weight:700;font-size:1.3rem;top:-4px}
.kg .exp-list li b{color:var(--ink);font-weight:600}

/* ---------- SKILLS ---------- */
.kg .skills-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
.kg .skill-card{border:1px solid var(--line);border-radius:18px;background:var(--paper-2);padding:28px;transition:.25s}
.kg .skill-card:hover{border-color:var(--accent)}
.kg .skill-card h4{font-family:var(--mono);font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);margin-bottom:20px;display:flex;align-items:center;gap:10px}
.kg .skill-card h4 .ix{color:var(--ink-soft)}
.kg .pills{display:flex;flex-wrap:wrap;gap:9px}
.kg .pill{font-family:var(--body);font-size:.88rem;font-weight:500;color:var(--ink);border:1px solid var(--line);border-radius:10px;padding:8px 13px;background:var(--paper);transition:.2s;cursor:default}
.kg .pill:hover{border-color:var(--accent);color:var(--accent);background:var(--accent-soft);transform:translateY(-2px)}
.kg .info-grid{display:grid;grid-template-columns:1.4fr .6fr;gap:16px;margin-top:16px}
.kg .info-card{border:1px solid var(--line);border-radius:18px;background:var(--paper-2);padding:28px}
.kg .info-card .deg{font-family:var(--display);font-weight:700;font-size:1.25rem;letter-spacing:-.01em}
.kg .info-card .sub{color:var(--ink-soft);margin-top:6px;font-size:.95rem}
.kg .info-card .meta{display:flex;justify-content:space-between;gap:12px;font-family:var(--mono);font-size:.74rem;color:var(--ink-soft);margin-top:14px;flex-wrap:wrap}
.kg .info-card .note{margin-top:16px;padding-top:16px;border-top:1px solid var(--line);color:var(--ink-soft);font-size:.92rem}
.kg .info-card .note b{color:var(--ink)}
.kg .cert-inner{display:flex;flex-direction:column;gap:14px;height:100%;justify-content:center}
.kg .cert-mk{width:54px;height:54px;border:1px solid var(--accent);color:var(--accent);border-radius:50%;display:grid;place-items:center;font-family:var(--mono);font-size:.72rem;font-weight:700;text-align:center;line-height:1.1}
.kg .cert-t{font-family:var(--display);font-weight:600;font-size:1.05rem}
.kg .cert-s{font-family:var(--mono);font-size:.7rem;color:var(--ink-soft);margin-top:4px;word-break:break-word}

/* ---------- CONTACT ---------- */
.kg .contact-view{min-height:calc(100svh - 68px);display:flex;flex-direction:column;justify-content:center;padding:60px 0}
.kg .big{font-family:var(--display);font-weight:800;font-size:clamp(2.4rem,9vw,7rem);letter-spacing:-.04em;line-height:.92;text-transform:uppercase}
.kg .big .q{color:var(--accent)}
.kg .bigmail{display:inline-block;font-family:var(--display);font-weight:600;font-size:clamp(1.4rem,5.2vw,3.6rem);letter-spacing:-.03em;line-height:1;margin-top:34px;word-break:break-word;transition:color .25s}
.kg .bigmail:hover{color:var(--accent)}
.kg .contact-row{display:flex;gap:14px;flex-wrap:wrap;margin-top:44px}
.kg .contact-row a{font-family:var(--mono);font-size:.8rem;letter-spacing:.03em;border:1px solid var(--line);border-radius:10px;padding:12px 18px;color:var(--ink-soft);transition:.2s}
.kg .contact-row a:hover{color:var(--ink);border-color:var(--accent);background:var(--accent-soft)}

/* footer */
.kg footer{border-top:1px solid var(--line);padding:26px 0;position:relative;z-index:1}
.kg .foot{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;font-family:var(--mono);font-size:.72rem;color:var(--ink-soft);letter-spacing:.03em}

/* responsive */
@media(max-width:860px){
  .kg .explore{grid-template-columns:1fr 1fr}
  .kg .stats{grid-template-columns:1fr 1fr}
  .kg .stat{border-bottom:1px solid var(--line);padding-bottom:26px}
  .kg .stat:nth-child(2){border-right:0}
  .kg .home-about{grid-template-columns:1fr;gap:30px;align-items:start}
  .kg .wc-body{grid-template-columns:1fr;gap:24px}
  .kg .wc-stack{flex-direction:row;flex-wrap:wrap}
  .kg .skills-grid{grid-template-columns:1fr}
  .kg .info-grid{grid-template-columns:1fr}
}
@media(max-width:600px){
  .kg .nav-links{display:none}
  .kg .nav-links.open{display:flex;position:fixed;inset:68px 0 auto 0;flex-direction:column;gap:0;background:var(--paper);border-bottom:1px solid var(--line);z-index:60}
  .kg .nav-links.open button{padding:18px clamp(22px,5vw,56px);border-bottom:1px solid var(--line);text-align:left}
  .kg .burger{display:block}
  .kg .explore{grid-template-columns:1fr}
}
@media(prefers-reduced-motion:reduce){
  .kg *{animation:none !important;transition:none !important}
  .kg .track{transform:none}
}
`;

const MARQUEE = ["Python", "SQL", "PyTest", "Teradata", "ETL Validation", "S2T Testing", "Data Quality", "LangChain", "RAG", "FAISS", "Pandas", "Scikit-learn", "Apache Spark", "Azure AI-900"];

const WORK = [
  {
    idx: "01",
    title: "Royal Bank of Canada — DNA Quality Engineering",
    domain: "Data Quality · BigData",
    bullets: [
      ["Test automation: ", "built automated data-validation pipelines in PyTest, cutting test execution time by 80%."],
      ["BigData testing: ", "ran Source-to-Target (S2T) and DDL testing across BigData infrastructure, verifying schema compliance end-to-end."],
      ["Query engineering: ", "designed SQL testing queries tailored to project data and table-mapping requirements."],
      ["Collaboration: ", "partnered with TSA and Business Analysts; GitHub & Copilot for version control and reviews."],
    ],
    stack: ["Python", "SQL", "PyTest", "Teradata", "GitHub", "Copilot"],
  },
  {
    idx: "02",
    title: "MediBot — AI-Powered Medical Chatbot",
    domain: "Generative AI · RAG",
    bullets: [
      ["", "Designed and deployed a medical advisory chatbot using LangChain and the Llama-2-7b-chat-hf LLM."],
      ["", "Implemented Retrieval-Augmented Generation and supervised fine-tuning to expand medical-domain knowledge."],
      ["", "Integrated a FAISS vector database for embeddings and semantic search — fast, context-aware responses."],
    ],
    stack: ["Python", "LangChain", "FAISS", "Llama-2", "Hugging Face"],
  },
];

const SKILLS = [
  { h: "Languages", items: ["Python", "SQL", "OOP"] },
  { h: "Testing & QA", items: ["PyTest", "Test Automation", "Data Validation", "Regression", "S2T", "DDL", "ETL Validation", "BigData Testing"] },
  { h: "Libraries & AI", items: ["Pandas", "NumPy", "Scikit-learn", "LangChain", "FAISS", "RAG", "LLMs", "Apache Spark"] },
  { h: "Tools & Cloud", items: ["GitHub", "Copilot", "Teradata", "VS Code", "PyCharm", "Azure", "Agile"] },
];

const NAV = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

function CountUp({ end, decimals = 0, suffix = "", dur = 1500 }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const done = useRef(false);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !done.current) {
          done.current = true;
          if (reduce) { setVal(end); return; }
          const start = performance.now();
          const tick = (now) => {
            const t = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - t, 3);
            setVal(end * eased);
            if (t < 1) requestAnimationFrame(tick); else setVal(end);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [end, dur]);
  return <span ref={ref}>{val.toFixed(decimals)}{suffix}</span>;
}

export default function Portfolio() {
  const [theme, setTheme] = useState("dark");
  const [view, setView] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const nameRef = useRef(null);
  const progRef = useRef(null);
  const headerRef = useRef(null);

  const go = (id) => { setView(id); setMenuOpen(false); window.scrollTo({ top: 0, behavior: "auto" }); };

  // scroll progress + header state
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const p = max > 0 ? h.scrollTop / max : 0;
      if (progRef.current) progRef.current.style.width = p * 100 + "%";
      if (headerRef.current) headerRef.current.classList.toggle("scrolled", h.scrollTop > 30);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [view]);

  // fit the giant name to available width (prevents clipping, keeps it as big as possible)
  useEffect(() => {
    if (view !== "home") return;
    const fit = () => {
      const el = nameRef.current;
      if (!el) return;
      el.style.fontSize = "";
      const avail = el.clientWidth;
      const longest = el.scrollWidth;
      if (avail > 0 && longest > avail) {
        const base = parseFloat(getComputedStyle(el).fontSize);
        el.style.fontSize = Math.floor(base * (avail / longest)) + "px";
      }
    };
    const run = () => requestAnimationFrame(fit);
    run();
    window.addEventListener("resize", run);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
    return () => window.removeEventListener("resize", run);
  }, [view]);

  // kinetic name spotlight
  const onNameMove = (e) => {
    const el = nameRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", e.clientX - r.left + "px");
    el.style.setProperty("--my", e.clientY - r.top + "px");
  };
  const onNameLeave = () => {
    const el = nameRef.current;
    if (el) { el.style.setProperty("--mx", "-600px"); el.style.setProperty("--my", "-600px"); }
  };

  const year = new Date().getFullYear();

  return (
    <div className="kg" data-theme={theme}>
      <style>{CSS}</style>
      <div className="ambient" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="progress" ref={progRef} aria-hidden="true" />

      <header ref={headerRef}>
        <div className="wrap nav">
          <button className="brand" onClick={() => go("home")}>KARTHIK <i>/</i> GVS</button>
          <div className="nav-right">
            <nav className={`nav-links${menuOpen ? " open" : ""}`}>
              {NAV.map((n) => (
                <button key={n.id} className={view === n.id ? "active" : ""} onClick={() => go(n.id)}>{n.label}</button>
              ))}
            </nav>
            <button className="toggle" aria-label="Toggle colour theme" onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}>
              {theme === "dark" ? "☀" : "☾"}
            </button>
            <button className="burger" aria-label="Menu" onClick={() => setMenuOpen((o) => !o)}>{menuOpen ? "Close" : "Menu"}</button>
          </div>
        </div>
      </header>

      <main key={view}>
        {view === "home" && (
          <>
            <section className="home wrap">
              <span className="status"><span className="pulse" /> Open to opportunities</span>
              <div className="home-eyebrow">
                <span>Software Engineer</span>
                <span><b>/</b> Data Quality Engineering</span>
                <span><b>/</b> Generative AI</span>
              </div>
              <h1 className="name namewrap" ref={nameRef} aria-label="Karthik GVS" onMouseMove={onNameMove} onMouseLeave={onNameLeave}>
                <span className="layer base" aria-hidden="true">Karthik<br />GVS<span className="dot">.</span></span>
                <span className="layer spot" aria-hidden="true">Karthik<br />GVS<span className="dot">.</span></span>
              </h1>
              <p className="home-statement">
                I build the tests that keep <b>data honest</b> — and the AI systems that make it useful.
              </p>
            </section>

            <div className="marquee" aria-hidden="true">
              <div className="track">
                {[...MARQUEE, ...MARQUEE].map((m, i) => <span key={i}>{m}<b>✦</b></span>)}
              </div>
            </div>

            <section className="wrap view-pad">
              <div className="home-about">
                <h2 className="lead">Quality is a <span className="q">system</span>, not a checkpoint.</h2>
                <div className="side">
                  <p>Associate Software Engineer at <b>Tech Mahindra</b> with <b>1.5+ years</b> in data quality testing, PyTest automation and Python analytics across large Teradata environments.</p>
                  <p>I turn manual checks into automated suites — and build with <b>LangChain, RAG and open-source LLMs</b> to go beyond the spreadsheet.</p>
                </div>
              </div>

              <div className="stats">
                <div className="stat"><div className="n"><CountUp end={80} suffix="%" /></div><div className="l">Faster test<br />execution</div></div>
                <div className="stat"><div className="n"><CountUp end={60} suffix="%" /></div><div className="l">Less manual<br />testing effort</div></div>
                <div className="stat"><div className="n"><CountUp end={86} suffix="%" /></div><div className="l">ML prediction<br />accuracy</div></div>
                <div className="stat"><div className="n"><CountUp end={98.88} decimals={2} /></div><div className="l">JEE Mains<br />percentile</div></div>
              </div>

              <div className="explore">
                <button className="ex-card" onClick={() => go("work")}><span className="num">01</span><span className="bot"><span className="nm">Work</span><span className="ar">→</span></span></button>
                <button className="ex-card" onClick={() => go("experience")}><span className="num">02</span><span className="bot"><span className="nm">Experience</span><span className="ar">→</span></span></button>
                <button className="ex-card" onClick={() => go("skills")}><span className="num">03</span><span className="bot"><span className="nm">Skills</span><span className="ar">→</span></span></button>
                <button className="ex-card" onClick={() => go("contact")}><span className="num">04</span><span className="bot"><span className="nm">Contact</span><span className="ar">→</span></span></button>
              </div>
            </section>
          </>
        )}

        {view === "work" && (
          <section className="wrap view-pad">
            <div className="vhead">
              <span className="eyebrow">Selected Work</span>
              <h2 className="vtitle">Projects<span className="dot">.</span></h2>
              <p className="vsub">Two projects that show both sides of how I work — rigorous data engineering at enterprise scale, and applied Generative AI.</p>
            </div>
            {WORK.map((w) => (
              <article className="work-card" key={w.idx}>
                <div className="wc-top">
                  <div>
                    <div className="wc-idx">PROJECT {w.idx}</div>
                    <h3 className="wc-title">{w.title}</h3>
                  </div>
                  <span className="wc-domain">{w.domain}</span>
                </div>
                <div className="wc-body">
                  <ul>{w.bullets.map((b, bi) => <li key={bi}><b>{b[0]}</b>{b[1]}</li>)}</ul>
                  <div className="wc-stack">
                    <span className="sh">Stack</span>
                    {w.stack.map((s) => <span className="chip" key={s}>{s}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}

        {view === "experience" && (
          <section className="wrap view-pad">
            <div className="vhead">
              <span className="eyebrow">Experience</span>
              <h2 className="vtitle">Work history<span className="dot">.</span></h2>
            </div>
            <article className="exp-card">
              <div className="exp-top">
                <div>
                  <div className="exp-role">Associate Software Engineer</div>
                  <div className="exp-org">Tech Mahindra</div>
                </div>
                <div className="exp-date">NOV 2024 — PRESENT</div>
              </div>
              <ul className="exp-list">
                <li>Engineered <b>PyTest</b> automated test suites for data validation and regression, cutting manual effort by over <b>60%</b>.</li>
                <li>Performed end-to-end data quality testing and analytics with SQL and Python across <b>Teradata</b>, ensuring data integrity in enterprise pipelines.</li>
                <li>Collaborated with TSA and Business Analysts to map data flows and table structures for accurate <b>S2T and ETL validation</b>.</li>
                <li>Ran BigData testing using S2T, Count, Delta, Regression and View validation across large-scale infrastructure.</li>
                <li>Used <b>GitHub & Copilot</b> for version control, code reviews and Agile delivery.</li>
              </ul>
            </article>
            <article className="exp-card">
              <div className="exp-top">
                <div>
                  <div className="exp-role">Machine Learning Research Intern</div>
                  <div className="exp-org">IIT Indore</div>
                </div>
                <div className="exp-date">MAY 2023 — JUN 2023</div>
              </div>
              <ul className="exp-list">
                <li>Built data pipelines with Python, Pandas and Scikit-learn to clean and analyse historical stock data — price, volume and news-sentiment features.</li>
                <li>Developed and compared ML models including <b>Random Forest</b> and linear regression for stock-price prediction.</li>
                <li>Evaluated with MSE and R-squared, reaching <b>86%</b> prediction accuracy.</li>
              </ul>
            </article>
          </section>
        )}

        {view === "skills" && (
          <section className="wrap view-pad">
            <div className="vhead">
              <span className="eyebrow">Toolkit & Background</span>
              <h2 className="vtitle">Skills<span className="dot">.</span></h2>
            </div>
            <div className="skills-grid">
              {SKILLS.map((s, i) => (
                <div className="skill-card" key={s.h}>
                  <h4><span className="ix">0{i + 1}</span> {s.h}</h4>
                  <div className="pills">{s.items.map((it) => <span className="pill" key={it}>{it}</span>)}</div>
                </div>
              ))}
            </div>
            <div className="info-grid">
              <div className="info-card">
                <div className="deg">B.Tech, Electronics & Communication Engineering</div>
                <div className="sub">National Institute of Technology, Durgapur (NIT Durgapur)</div>
                <div className="meta"><span>2020 — 2024</span><span>CGPA 7.86 / 10.0</span></div>
                <div className="note"><b>Achievement —</b> 98.88 percentile in JEE Mains 2020, top 1.2% of 1M+ candidates nationwide.</div>
              </div>
              <div className="info-card">
                <div className="cert-inner">
                  <div className="cert-mk">AI<br />900</div>
                  <div>
                    <div className="cert-t">Microsoft Azure AI Fundamentals</div>
                    <div className="cert-s">AI-900 · F98CDE347ECFE5DA</div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {view === "contact" && (
          <section className="contact-view wrap">
            <span className="eyebrow">Contact</span>
            <h2 className="big" style={{ marginTop: 20 }}>Got data that needs<br />to be <span className="q">trusted?</span></h2>
            <a className="bigmail" href="mailto:gvsk500@gmail.com">gvsk500@gmail.com</a>
            <div className="contact-row">
              <a href="https://linkedin.com/in/karthik-gvs" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a href="tel:+919177559313">+91 91775 59313</a>
              <a href="mailto:gvsk500@gmail.com">Email</a>
            </div>
          </section>
        )}
      </main>

      <footer>
        <div className="wrap foot">
          <span>© {year} Karthik GVS</span>
          <span>Hyderabad, India</span>
        </div>
      </footer>
    </div>
  );
}
