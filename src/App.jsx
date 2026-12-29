// Page layout and the live self-test. To change text, edit content.js instead.
import { useEffect, useRef, useState } from "react";
import { content } from "./content.js";

const { settings, personal, contact, about, tools, ai, experience, skills, certifications, education, languages } = content;
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const all = (selector) => [...document.querySelectorAll(selector)];

/* ---------- Live self-test ----------
   These are real checks on the real page. Each returns a list of problems;
   an empty list means it passed. "section" is where the check runs. */

// Reads "rgb(1, 2, 3)" and returns its brightness, for the contrast formula in WCAG
const brightness = (color) => {
  const [r, g, b] = color.match(/[\d.]+/g).map((n) => {
    const v = n / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const backgroundOf = (el) => {
  for (let node = el; node; node = node.parentElement) {
    const color = getComputedStyle(node).backgroundColor;
    if (color !== "rgba(0, 0, 0, 0)" && color !== "transparent") return color;
  }
  return "rgb(255, 255, 255)";
};
const lowContrast = (el) => {
  const [dark, light] = [brightness(getComputedStyle(el).color), brightness(backgroundOf(el))].sort((a, b) => a - b);
  return (light + 0.05) / (dark + 0.05) < 4.5;
};
const badLink = (a) => {
  const href = a.getAttribute("href") || "";
  if (href.startsWith("#")) return !document.getElementById(href.slice(1));
  if (href.startsWith("mailto:")) return !/^mailto:\S+@\S+\.\S+$/.test(href);
  if (href.startsWith("tel:")) return !/^tel:\+?\d{8,15}$/.test(href);
  return !href.startsWith("/") && !/^https:\/\/\S+\.\S+/.test(href);
};

const CHECKS = [
  {
    name: "Headings are in order",
    section: "home",
    test: () => {
      const levels = all("h1, h2, h3, h4").map((h) => +h.tagName[1]);
      const skipped = levels.filter((level, i) => i > 0 && level > levels[i - 1] + 1);
      return levels.filter((l) => l === 1).length === 1 ? skipped : ["h1", ...skipped];
    },
  },
  {
    name: "Text contrast meets WCAG AA",
    section: "about",
    test: () => all("h1, h2, h3, p, a, li, dt, dd, button").filter(lowContrast),
  },
  {
    name: "Images load and have alt text",
    section: "tools",
    test: async () => {
      const images = all("img");
      const loaded = await Promise.all(images.map((img) => img.decode().then(() => true, () => false)));
      return images.filter((img, i) => !loaded[i] || !img.alt.trim());
    },
  },
  { name: "Links have valid addresses", section: "ai", test: () => all("a").filter(badLink) },
  {
    name: "Nothing overflows the screen",
    section: "experience",
    test: () => (document.documentElement.scrollWidth > document.documentElement.clientWidth ? ["page"] : []),
  },
  {
    name: "Links and buttons have names",
    section: "skills",
    test: () => all("a, button").filter((el) => !(el.getAttribute("aria-label") || el.textContent || el.querySelector("img")?.alt || "").trim()),
  },
  {
    name: "PDF files open",
    section: "certifications",
    test: async () => {
      const files = [...new Set(all('a[href$=".pdf"]').map((a) => a.getAttribute("href")))].filter((f) => f.startsWith("/"));
      const ok = await Promise.all(
        files.map((f) => fetch(f, { method: "HEAD" }).then((r) => r.ok && /pdf/.test(r.headers.get("content-type")), () => false)),
      );
      return files.filter((f, i) => !ok[i]);
    },
  },
  {
    name: "Buttons are big enough to tap",
    section: "contact",
    test: () =>
      all(".button, nav a").filter((el) => {
        const box = el.getBoundingClientRect();
        return box.width > 0 && (box.width < 24 || box.height < 24);
      }),
  },
];

function useSelfTest() {
  const [results, setResults] = useState({});
  const [atEnd, setAtEnd] = useState(false);
  const started = useRef(new Set());

  async function run(checks) {
    for (const check of checks) {
      if (started.current.has(check.name)) continue;
      started.current.add(check.name);
      const section = document.getElementById(check.section);
      section?.classList.add("inspecting");
      setTimeout(() => section?.classList.remove("inspecting"), 1600);

      const start = performance.now();
      let problems;
      try {
        problems = (await check.test()).length;
      } catch {
        problems = 1;
      }
      const ms = performance.now() - start;
      setResults((old) => ({ ...old, [check.name]: { problems, ms } }));
      await wait(220); // short pause so visitors can follow the results
    }
  }

  // Scrolling runs the checks for each section as it is reached
  useEffect(() => {
    if (!settings.selfTest) return;
    let observer;
    const begin = () => {
      observer = new IntersectionObserver(
        (entries) =>
          entries.forEach(({ isIntersecting, target }) => {
            const isLast = target.id === "contact";
            if (isLast) setAtEnd(isIntersecting);
            if (isIntersecting) run(isLast ? CHECKS : CHECKS.filter((c) => c.section === target.id));
          }),
        { rootMargin: "-35% 0px -35% 0px" },
      );
      all("main > section").forEach((s) => observer.observe(s));
    };
    window.addEventListener("scroll", begin, { once: true, passive: true });
    return () => {
      window.removeEventListener("scroll", begin);
      observer?.disconnect();
    };
  }, []);

  const list = CHECKS.filter((c) => results[c.name]).map((c) => ({ name: c.name, ...results[c.name] }));
  const restart = () => {
    started.current.clear();
    setResults({});
    run(CHECKS);
  };
  const busy = list.length > 0 && list.length < CHECKS.length;
  return { list, restart, busy, atEnd, done: list.length === CHECKS.length };
}

function Result({ name, problems }) {
  return (
    <li className={problems ? "fail" : "pass"}>
      <span aria-hidden="true">{problems ? "✕" : "✓"}</span> {name}
      <span className="sr-only">{problems ? " failed" : " passed"}</span>
      {problems > 0 && ` (${problems})`}
    </li>
  );
}

function TestPanel({ test, onClose }) {
  return (
    <aside className="panel" aria-label="Live self-test">
      <div className="panel-top">
        <strong>
          {test.done ? "Self-test finished" : "Testing this page"} {test.list.length}/{CHECKS.length}
        </strong>
        <button type="button" onClick={onClose} aria-label="Close self-test panel">✕</button>
      </div>
      <progress value={test.list.length} max={CHECKS.length} aria-label="Self-test progress" />
      <ul>{test.list.slice(-3).map((r) => <Result key={r.name} {...r} />)}</ul>
    </aside>
  );
}

function TestReport({ test }) {
  const passed = test.list.filter((r) => !r.problems).length;
  const time = test.list.reduce((sum, r) => sum + r.ms, 0);
  return (
    <div className="report">
      <h3>Test report: this page</h3>
      <p role="status">
        {test.done
          ? `${passed} of ${CHECKS.length} checks passed in ${Math.max(1, Math.round(time))} ms of testing, in your browser.`
          : "Running real checks on this page, in your browser."}
      </p>
      <ul>{test.list.map((r) => <Result key={r.name} {...r} />)}</ul>
      <button type="button" className="button" onClick={test.restart} disabled={test.busy}>Run again</button>
    </div>
  );
}

/* ---------- Floating background ---------- */
const DRAWINGS = {
  check: <path d="M8 26l12 12 22-26" />,
  nodes: <><circle cx="10" cy="38" r="5" /><circle cx="26" cy="12" r="5" /><circle cx="41" cy="34" r="5" /><path d="M13 34l10-18M29 16l9 14M15 38l21-3" /></>,
  browser: <><rect x="4" y="8" width="42" height="34" rx="4" /><path d="M4 18h42M10 13h1M16 13h1M12 27h18M12 34h11" /></>,
};
// [drawing, left %, top % of the whole page, size in px, scroll speed]
const SHAPES = [
  ["browser", 47, 1.5, 96, 0.1], ["check", 91, 2, 60, 0.22], ["nodes", 1, 9, 72, 0.14], ["check", 88, 16, 80, 0.1],
  ["browser", -3, 27, 110, 0.08], ["nodes", 92, 34, 90, 0.12], ["check", 1, 44, 60, 0.1], ["browser", 89, 52, 104, 0.07],
  ["nodes", 0, 61, 72, 0.09], ["check", 93, 69, 70, 0.08], ["browser", 90, 78, 90, 0.06], ["nodes", 86, 88, 84, 0.05],
];

function Background() {
  const layer = useRef(null);
  useEffect(() => {
    if (calm()) return;
    let waiting = false;
    const move = () => {
      if (waiting) return;
      waiting = true;
      requestAnimationFrame(() => {
        layer.current?.style.setProperty("--scroll", window.scrollY);
        waiting = false;
      });
    };
    window.addEventListener("scroll", move, { passive: true });
    return () => window.removeEventListener("scroll", move);
  }, []);
  return (
    <div className="background" ref={layer} aria-hidden="true">
      {SHAPES.map(([drawing, left, top, size, speed], i) => (
        <span key={i} style={{ left: `${left}%`, top: `${top}%`, width: size, "--speed": speed }}>
          <svg viewBox="0 0 50 50" style={{ animationDelay: `${i * -1.7}s` }}>{DRAWINGS[drawing]}</svg>
        </span>
      ))}
    </div>
  );
}

/* ---------- Page ---------- */
const NAV = [
  ["tools", "Tools", tools.length],
  ["experience", "Experience", experience.length],
  ["skills", "Skills", skills.length],
  ["contact", "Contact", true],
].filter(([, , show]) => show);

// Links to other websites open in a new tab
const Link = ({ to, children, ...rest }) => (
  <a href={to} {...(/^https?:/.test(to) || to.endsWith(".pdf") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
    {children}
  </a>
);

const Section = ({ id, title, show = true, children }) =>
  show ? (
    <section id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  ) : null;

export default function App() {
  const test = useSelfTest();
  const [panelOpen, setPanelOpen] = useState(true);

  // Tool cards rise into place the first time they are seen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("seen")),
      { threshold: 0.1 },
    );
    all(".tool").forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={settings.animations ? "page motion" : "page"}>
      <a className="skip" href="#main">Skip to content</a>
      <Background />

      <header>
        <a className="logo" href="#home">{personal.name}</a>
        <nav aria-label="Main">
          {NAV.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        <section id="home">
          <div>
            <p className="role">{personal.title}, {personal.location}</p>
            <h1>{personal.name}</h1>
            <p className="headline">{personal.headline}</p>
            <div className="actions">
              <Link className="button" to={personal.resume}>View resume</Link>
              {settings.selfTest && (
                <button type="button" className="button quiet" disabled={test.busy} onClick={() => { setPanelOpen(true); test.restart(); }}>
                  Test this page
                </button>
              )}
            </div>
            {settings.selfTest && <p className="hint">This portfolio tests itself as you scroll. The checks are real.</p>}
          </div>
          <div className="photo"><img src={personal.photo} alt={personal.photoAlt} /></div>
        </section>

        <Section id="about" title="About me" show={about.length}>
          <div className="prose">{about.map((text) => <p key={text}>{text}</p>)}</div>
        </Section>

        <Section id="tools" title="Tools I've built" show={tools.length}>
          <p className="intro">My own ideas, designed and built by me with AI-assisted development.</p>
          {tools.map((tool) => (
            <article className={tool.image ? "tool" : "tool no-image"} key={tool.name}>
              <div className="tool-top">
                <h3>{tool.name}</h3>
                <p className={`status ${tool.statusColor}`}>{tool.status}</p>
              </div>
              <div className="tool-body">
                {tool.image && <Link to={tool.image} className="shot" target="_blank"><img src={tool.image} alt={tool.imageAlt} /></Link>}
                <div className="tool-summary">
                  <p>{tool.summary}</p>
                  {tool.link && <p><Link to={tool.link}>{tool.linkText || "Visit site"}</Link></p>}
                  {tool.note && <p className="note">{tool.note}</p>}
                </div>
                <dl>
                  {tool.details.map((row) => (
                    <div key={row.label}><dt>{row.label}</dt><dd>{row.text}</dd></div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        </Section>

        <Section id="ai" title="AI in my testing" show={ai.items.length}>
          <p className="intro">{ai.intro}</p>
          <ul className="ai-list">
            {ai.items.map((item) => <li key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>)}
          </ul>
        </Section>

        <Section id="experience" title="Experience" show={experience.length}>
          {experience.map((job) => (
            <article className="job" key={job.company + job.dates}>
              <p className="dates">{job.dates}</p>
              <div>
                <h3>{job.role}</h3>
                <p className="company">{job.company}, {job.place}</p>
                <dl>
                  {job.projects.map((p) => <div key={p.name}><dt>{p.name}</dt><dd>{p.text}</dd></div>)}
                </dl>
                <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
              </div>
            </article>
          ))}
        </Section>

        <Section id="skills" title="Skills" show={skills.length}>
          <div className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <h3>{s.group}</h3>
                <ul>
                  {s.items.map((name) => <li key={name}>{name}</li>)}
                  {s.working.map((name) => <li key={name}>{name} <span>(working knowledge)</span></li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="certifications" title="Certification and education" show={certifications.length + education.length}>
          <ul className="records">
            {certifications.map((c) => (
              <li key={c.name}>
                <h3>{c.name}</h3>
                <p>{c.issuer}, {c.date}</p>
                <p className="record-links">
                  {c.file && <Link to={c.file}>View certificate</Link>}
                  {c.link && <Link to={c.link}>Verify on {c.issuer}</Link>}
                </p>
              </li>
            ))}
            {education.map((e) => <li key={e.name}><h3>{e.name}</h3><p>{e.place}, {e.date}</p></li>)}
            {languages.length > 0 && <li><h3>Languages</h3><p>{languages.join(", ")}</p></li>}
          </ul>
        </Section>

        <section id="contact">
          <div>
            <h2>{settings.selfTest ? "Tested by Pawan. Want this for your product?" : "Let's work together"}</h2>
            <p>I'm looking for a full-time QA role.</p>
            <dl>
              {contact.map((c) => <div key={c.label}><dt>{c.label}</dt><dd><Link to={c.link}>{c.text}</Link></dd></div>)}
            </dl>
            <Link className="button" to={personal.resume}>View resume</Link>
          </div>
          {settings.selfTest && <TestReport test={test} />}
        </section>
      </main>

      {settings.selfTest && panelOpen && !test.atEnd && test.list.length > 0 && <TestPanel test={test} onClose={() => setPanelOpen(false)} />}
    </div>
  );
}
