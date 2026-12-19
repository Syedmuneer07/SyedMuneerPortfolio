import { createRoot } from "react-dom/client";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useInView,
  animate,
  MotionConfig,
} from "motion/react";
import {
  ArrowUpRight,
  ArrowUp,
  ArrowDown,
  ChevronDown,
  Code2,
  Cloud,
  Server,
  Layers,
  Database,
  BrainCircuit,
  ShieldCheck,
  MapPin,
  GraduationCap,
  Terminal,
} from "lucide-react";
import {
  profile,
  sections,
  stats,
  jobs,
  education,
  courses,
  skills,
} from "./data";
import { Logo, Nav, Resume, Social, Tags } from "./ui";
import { Rain, Planet } from "./Effects";
import { Gallery } from "./Gallery";
const tools = () => import("./Tools");
const Playground = lazy(() => tools().then((t) => ({ default: t.Playground })));
const Contact = lazy(() => tools().then((t) => ({ default: t.Contact })));
import "lenis/dist/lenis.css";
import "./style.css";
function Counter({ data: [n, s, label] }: { data: string[] }) {
  const ref = useRef<HTMLSpanElement>(null),
    seen = useInView(ref, { once: true }),
    still = useReducedMotion();
  useEffect(() => {
    if (!seen || still) return;
    const control = animate(0, Number(n), {
      duration: 1,
      onUpdate(v) {
        if (ref.current)
          ref.current.textContent = v.toFixed(n.includes(".") ? 2 : 0);
      },
    });
    return () => control.stop();
  }, [seen, n, still]);
  return (
    <div>
      <strong>
        <span ref={ref}>{n}</span>
        {s}
      </strong>
      {label}
    </div>
  );
}
function Hero({ still }: { still: boolean }) {
  const [i, set] = useState(0);
  useEffect(() => {
    if (still) return;
    const t = setInterval(
      () => set((v) => (v + 1) % profile.roles.length),
      4400,
    );
    return () => clearInterval(t);
  }, [still]);
  return (
    <section id="home">
      <div className="hero">
        <motion.div
          className="copy"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <small className="hello">
            <b />
            HELLO_WORLD <em>//</em> DEVELOPER_PROFILE
          </small>
          <h1>
            Syed Muneerul
            <br />
            Zakireen<span>.</span>
          </h1>
          <div className="role">
            <Terminal />
            <motion.span
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {profile.roles[i]}
            </motion.span>
            <i />
          </div>
          <p className="tagline">
            Engineering ideas into secure, scalable digital experiences.
          </p>
          <p>{profile.intro}</p>
          <div className="actions">
            <a href="#projects" className="btn light">
              Explore My Work <ArrowUpRight size={18} />
            </a>
            <Resume />
          </div>
          <div className="connect">
            <Social />
            <span className="status">Available for work</span>
          </div>
        </motion.div>
        <Planet still={still} />
      </div>
      <div className="baseline">
        <a href="#about">
          <ArrowDown size={15} /> Scroll to explore
        </a>
        <span>
          <MapPin size={14} /> {profile.location}
        </span>
      </div>
    </section>
  );
}
function Title({ i, title }: { i: number; title: string }) {
  return (
    <motion.div
      initial={{ y: 12, opacity: 0.5 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
    >
      <small>
        0{i} / {sections[i]}
      </small>
      <h2>{title}</h2>
    </motion.div>
  );
}
const icons = [
  Code2,
  Layers,
  Server,
  Database,
  Cloud,
  ShieldCheck,
  BrainCircuit,
];
function App() {
  const still = !!useReducedMotion();
  useEffect(() => {
    if (still) return;
    let dispose: (() => void) | undefined,
      closed = false;
    import("lenis").then(({ default: Lenis }) => {
      if (closed) return;
      const lenis = new Lenis({
        autoRaf: true,
        anchors: true,
        lerp: 0.16,
        prevent: (node) => !!node.closest("[data-lenis-prevent]"),
      });
      dispose = () => lenis.destroy();
    });
    return () => {
      closed = true;
      dispose?.();
    };
  }, [still]);
  return (
    <MotionConfig reducedMotion="user">
      <Rain still={still} />
      <Nav />
      <main>
        <Hero still={still} />
        <div className="stats">
          {stats.map((d) => (
            <Counter key={d[2]} data={d} />
          ))}
        </div>
        <section id="about">
          <Title i={1} title="About me" />
          <div className="bento">
            <div className="card bio">
              <Logo />
              <h3>{profile.name}</h3>
              <p>
                {profile.roles[0]} · {profile.location}
              </p>
              <p>B.E. Computer Science · MVJ College of Engineering</p>
              <p>
                I like working on the parts of a product where the interface
                meets the backend. My interests include open source, technical
                writing and AI developer tools.
              </p>
              <span className="status">Open to work</span>
            </div>
            {[
              [
                "Engineering philosophy",
                "Start with the failure cases. What happens if a request is invalid, a session expires or a deployment fails?",
              ],
              [
                "Full stack development",
                "I build React and Angular interfaces around the way people actually use data, from shopping carts to shared dashboards.",
              ],
              [
                "Backend & APIs",
                "I design JSON contracts, validate inputs and tune PostgreSQL queries for busy pages.",
              ],
              [
                "Security & cloud",
                "I work with role checks, client-side encryption and automated deployments on AWS.",
              ],
              [
                "AI integration",
                "I’m exploring how language models can turn prompts into code that developers can inspect and edit.",
              ],
            ].map(([a, b], i) => {
              const Icon = [Code2, Layers, Server, ShieldCheck, BrainCircuit][
                i
              ];
              return (
                <div key={a} className="card">
                  <Icon />
                  <h3>{a}</h3>
                  <p>{b}</p>
                </div>
              );
            })}
          </div>
        </section>
        <section id="experience">
          <Title i={2} title="Professional experience" />
          <div className="timeline">
            {jobs.map((j, i) => (
              <details className="card" key={j.company} open={!i}>
                <summary>
                  <ChevronDown className="float-right" />
                  <small>
                    {j.date} · {j.place}
                  </small>
                  <h3>{j.role}</h3>
                  {j.company}
                </summary>
                <ul>
                  {j.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <Tags items={j.tech} />
              </details>
            ))}
          </div>
        </section>
        <section id="projects">
          <Title i={3} title="Featured projects" />
          <Gallery />
        </section>
        <section id="skills">
          <Title i={4} title="Technical skills" />
          <div className="bento skills">
            {Object.entries(skills).map(([a, b], i) => {
              const Icon = icons[i];
              return (
                <details open className="card" key={a}>
                  <summary>
                    <ChevronDown className="float-right" />
                    <Icon />
                    <h3>{a}</h3>
                  </summary>
                  <Tags items={b} />
                </details>
              );
            })}
          </div>
          <h2 className="mt-24">Under the Hood</h2>
          <Suspense fallback={<div className="min-h-96" />}>
            <Playground />
          </Suspense>
        </section>
        <section id="education">
          <Title i={5} title="Education & training" />
          <div className="duo">
            {education.map(([a, b, c]) => (
              <div className="card" key={a}>
                <GraduationCap />
                <h3>{a}</h3>
                <p>{b}</p>
                <small>{c}</small>
              </div>
            ))}
          </div>
          <h3 className="pt-8">Courses & certifications</h3>
          <p>Listed on my résumé. Completion and credentials are unverified.</p>
          <div className="bento">
            {courses.map((c) => (
              <div className="card" key={c}>
                {c}
              </div>
            ))}
          </div>
        </section>
        <Suspense fallback={<section id="contact" className="min-h-96" />}>
          <Contact />
        </Suspense>
      </main>
      <footer>
        <Logo />
        <div>
          © {new Date().getFullYear()} {profile.name}
          <p>Designed with purpose. Engineered with precision.</p>
        </div>
        <Social />
        <span>Built with React and Three.js</span>
        <a href="#home" aria-label="Back to top">
          <ArrowUp />
        </a>
      </footer>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
