import { lazy, Suspense, useEffect, useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  ArrowUp,
  Download,
  Menu,
  X,
  MapPin,
  Plus,
  Minus,
  Copy,
  Check,
  Box,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import Lenis from "lenis";
import { projects, history, email, github, linkedin, resume } from "./data";
import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/space-grotesk";
import "@fontsource/jetbrains-mono/latin-400.css";
import "lenis/dist/lenis.css";
import "./style.css";
const Portrait = lazy(() => import("./Portrait"));
const Lab = lazy(() => import("./Lab"));
const nav = ["Home", "Work", "About", "Playground", "Contact"];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
function Logo() {
  return (
    <a className="logo" href="#home" aria-label="Mohit Khairanar home">
      <img src="./mk.svg" alt="" /> <i />
    </a>
  );
}
function Header() {
  const [open, toggle] = useState(false),
    [active, set] = useState("Home");
  useEffect(() => {
    const update = () => {
      document.body.classList.toggle("scrolled", scrollY > 48);
      set(
        nav
          .filter(
            (n) =>
              document.getElementById(n.toLowerCase())!.getBoundingClientRect()
                .top <=
              innerHeight * 0.47,
          )
          .pop() || "Home",
      );
    };
    update();
    addEventListener("scroll", update);
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") toggle(false);
    };
    addEventListener("keydown", esc);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("keydown", esc);
    };
  }, []);
  return (
    <header>
      <Logo />
      <nav className={open ? "open" : ""}>
        {nav.map((n) => (
          <a
            key={n}
            onClick={() => toggle(false)}
            aria-current={active === n ? "location" : undefined}
            href={"#" + n.toLowerCase()}
          >
            {n}
          </a>
        ))}
      </nav>
      <a className="outline pill" href={resume} download>
        Résumé <Download size={16} />
      </a>
      <button
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => toggle(!open)}
        className="menu"
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function Hero() {
  const [wire, set] = useState(false);
  return (
    <section id="home">
      <div className="aura" />
      <div className="scene">
        <div className="orbit">
          <div />
          <div />
          <div />
          <i />
          <i />
        </div>
        <div className="photo">
          <Suspense fallback={<img src="./mohit.jpg" alt="Mohit Khairanar" />}>
            <Portrait wire={wire} />
          </Suspense>
        </div>
        <button
          className="wire micro"
          aria-pressed={wire}
          onClick={() => set(!wire)}
        >
          <Box size={16} /> Wireframe <span />
        </button>
      </div>
      <div className="intro">
        <div className="micro status">
          <b /> Available for internships
        </div>
        <h1>
          <span>MOHIT</span> <br />
          <span>
            KHAIRANAR<em>.</em>
          </span>
        </h1>
        <p>
          Full Stack Developer <em>&</em> AI/ML Enthusiast
        </p>
        <div className="actions">
          <a className="pill primary" href="#work">
            Explore work <ArrowDownRight size={19} />
          </a>
          <a className="pill outline" href="#contact">
            Let’s talk <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
      <div className="bar micro">
        <span>
          <MapPin size={15} /> Pune, India
        </span>
        <a href="#work">
          <ArrowDown size={15} /> Scroll to explore
        </a>
        <div>
          <a href={github}>
            GitHub <ArrowUpRight size={14} />
          </a>
          <a href={linkedin}>
            LinkedIn <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
function Art({ index: i }: { index: number }) {
  return (
    <div className={"art art" + i} aria-hidden="true">
      <svg viewBox="0 0 500 300" fill="none">
        {i === 0 ? (
          <>
            {[0, 1, 2].map((k) => (
              <path
                key={k}
                stroke="#ff5575"
                strokeWidth="2"
                d={
                  "M132 150 C215 150 160 " +
                  (65 + 85 * k) +
                  " 250 " +
                  (65 + 85 * k) +
                  " S300 150 370 150"
                }
              />
            ))}
            {[
              [82, 150, "Data"],
              [250, 65, "Clean"],
              [250, 150, "Encode"],
              [250, 235, "Scale"],
              [418, 150, "Train"],
            ].map(([x, y, t]) => (
              <g key={t} transform={"translate(" + x + "," + y + ")"}>
                <rect
                  x="-52"
                  y="-23"
                  width="104"
                  height="46"
                  fill="#210b12"
                  rx="9"
                  stroke="#ff456b"
                />
                <text fill="white" textAnchor="middle" y="5">
                  {t}
                </text>
              </g>
            ))}
          </>
        ) : i === 1 ? (
          <>
            {Array.from({ length: 32 }, (_, j) => (
              <rect
                key={j}
                x={45 + j * 13}
                width="8"
                y={245 - ((j * 43) % 109) - j * 2}
                height={((j * 43) % 109) + j * 2}
                rx="4"
                fill="#ab9fff"
                opacity=".43"
              />
            ))}
            <path
              d="M40 180 Q80 85 110 130 T180 110 T245 101 T320 90 T375 78 T460 40"
              stroke="#dbd7ff"
              strokeWidth="4"
            />
            <text x="42" y="47" fill="#ddd">
              Prediction volume
            </text>
          </>
        ) : (
          <>
            <g stroke="#71efca">
              {Array.from({ length: 35 }, (_, j) => (
                <path
                  opacity=".35"
                  key={j}
                  d={"M0 " + j * 8 + " L500 " + (j * 9 - 10)}
                />
              ))}
              {[
                [110, 126, 99, 85],
                [350, 100, 79, 52],
              ].map(([x, y, w, h]) => (
                <g key={x} transform={"translate(" + x + "," + y + ")"}>
                  <path
                    d={
                      "M-" +
                      w +
                      " 0h" +
                      w * 2 +
                      "l-25 -36h-55l-20 -41h-25v41h-45z"
                    }
                    fill="#518679"
                  />
                  <rect
                    x={-w - 6}
                    y={-h}
                    width={w * 2 + 12}
                    height={h + 20}
                    stroke="#95ffdb"
                  />
                  <text x={-w} y={-h - 8} fill="#95ffdb">
                    object
                  </text>
                </g>
              ))}
              <path stroke="#baffec" strokeWidth="2" d="M20 195H480" />
              <text x="22" y="260" fill="#baffec">
                VISION / 03
              </text>
            </g>
          </>
        )}
      </svg>
    </div>
  );
}
function Work() {
  const [id, set] = useState(0),
    dialog = useRef<HTMLDialogElement>(null),
    p = projects[id];
  return (
    <section id="work" className="blockSection">
      <small>01 / Projects</small>
      <h2>
        Selected work<em>.</em>
      </h2>
      {projects.map((q, i) => (
        <article key={q.name} style={{ top: 85 + i * 14 }}>
          <div>
            <small>
              0{i + 1} — {q.category}
            </small>
            <h3>{q.name}</h3>
            <p>{q.summary}</p>
            <button
              className="pill outline"
              onClick={() => {
                set(i);
                dialog.current?.showModal();
              }}
            >
              View case study <ArrowUpRight size={17} />
            </button>
          </div>
          <Art index={i} />
        </article>
      ))}
      <div className="archive">
        <small>More on GitHub</small>
        {[
          ["Mini CRM", "Future_Task_2"],
          ["LC Fitness", "FUTURE_FS_03"],
          ["Portfolio V1", "MOHIT-s-PORTFOLIO"],
        ].map(([name, path]) => (
          <a key={name} href={github + "/" + path}>
            {name} <ArrowUpRight size={16} />
          </a>
        ))}
      </div>
      <dialog data-lenis-prevent ref={dialog} aria-labelledby="detail">
        <button
          className="close"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <small>{p.category}</small>
        <h3 id="detail">{p.name}</h3>
        <strong>Challenge</strong>
        <p>{p.problem}</p>
        <strong>How it works</strong>
        <p>{p.solution}</p>
        <p className="mono">{p.stack.join(" / ")}</p>
        <div className="actions">
          <a className="pill primary" href={github + "/" + p.repo}>
            Source code <ArrowUpRight size={16} />
          </a>
          {p.demo && (
            <a className="pill outline" href={p.demo}>
              Live demo ↗
            </a>
          )}
        </div>
      </dialog>
    </section>
  );
}
function About() {
  const [selected, set] = useState(0);
  return (
    <section id="about" className="blockSection">
      <small>02 / About me</small>
      <h2>
        Behind the work<em>.</em>
      </h2>
      <div className="aboutGrid">
        <div>
          <p>
            I’m Mohit, a computer engineering student in Pune. I like building
            interfaces that make complex tools easier to use, from training a
            model to spotting objects in a live video.
          </p>
          <a
            className="pill outline"
            href={resume}
            target="_blank"
            rel="noreferrer"
          >
            View résumé <ArrowUpRight size={16} />
          </a>
        </div>
        <div>
          {history.map(([name, date, title, body], i) => (
            <div className="row" key={name}>
              <button
                onClick={() => set(selected === i ? -1 : i)}
                aria-expanded={selected === i}
              >
                {name}
                {selected === i ? <Minus /> : <Plus />}
              </button>
              <AnimatePresence>
                {selected === i && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    transition={{ duration: reduced ? 0 : 0.28 }}
                  >
                    <small>{date}</small>
                    <strong>{title}</strong>
                    <p>{body}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function Contact() {
  const [copied, set] = useState(false);
  return (
    <section className="blockSection" id="contact">
      <small>04 / Contact</small>
      <h2>
        Let’s talk<em>.</em>
      </h2>
      <p>Open to internships, hackathons and collaborations.</p>
      <div className="email">
        <a href={"mailto:" + email}>
          {email} <ArrowUpRight />
        </a>
        <button
          aria-label="Copy email"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(email);
              set(true);
              setTimeout(() => set(false), 2000);
            } catch {
              window.prompt("Copy my email", email);
            }
          }}
        >
          {copied ? <Check /> : <Copy />}
        </button>
      </div>
      <div className="actions">
        <a href={github}>GitHub ↗</a>
        <a href={linkedin}>LinkedIn ↗</a>
        <a href={resume} download>
          Résumé ↓
        </a>
      </div>
      <footer className="micro">
        © {new Date().getFullYear()} Mohit Khairanar{" "}
        <a href="#home">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </section>
  );
}
function App() {
  const [ready, set] = useState(false),
    [loadLab, enable] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          enable(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px" },
    );
    io.observe(document.querySelector("#playground")!);
    const timer = setTimeout(() => set(true), 1800);
    document.fonts.ready.then(() => set(true));
    if (reduced) return () => io.disconnect();
    const appear = new IntersectionObserver((entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          gsap.fromTo(
            e.target,
            { y: 34, opacity: 0.25, letterSpacing: ".012em" },
            { y: 0, opacity: 1, letterSpacing: "-.026em", duration: 0.7 },
          );
          appear.unobserve(e.target);
        }
    });
    document.querySelectorAll("h2").forEach((el) => appear.observe(el));
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      smoothWheel: true,
    });
    const cursor = document.querySelector(".cursor")!;
    const follow = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        scale: (e.target as Element).closest("a,button") ? 2 : 1,
        opacity: 1,
        duration: 0.18,
        overwrite: true,
      });
    };
    addEventListener("pointermove", follow);
    document.querySelectorAll<HTMLElement>(".pill").forEach((el) => {
      el.onpointermove = (e) => {
        if (e.pointerType === "mouse") {
          const b = el.getBoundingClientRect();
          gsap.to(el, {
            x: (e.clientX - b.left - b.width / 2) * 0.1,
            y: (e.clientY - b.top - b.height / 2) * 0.2,
            duration: 0.25,
          });
        }
      };
      el.onpointerleave = () => gsap.to(el, { x: 0, y: 0 });
    });
    return () => {
      clearTimeout(timer);
      io.disconnect();
      lenis.destroy();
      appear.disconnect();
      removeEventListener("pointermove", follow);
    };
  }, []);
  return (
    <>
      <div className={"loader " + (ready ? "done" : "")}>
        <img src="./mk.svg" alt="" />
      </div>
      <Header />
      <main>
        <Hero />
        <Work />
        <About />
        <section id="playground" className="blockSection">
          <small>03 / Interactive</small>
          <h2>
            Playground<em>.</em>
          </h2>
          {loadLab && (
            <Suspense fallback={<p>Loading playground…</p>}>
              <Lab />
            </Suspense>
          )}
        </section>
        <Contact />
      </main>
      <div className="cursor" />
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
