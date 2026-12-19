import { useEffect, useState } from "react";
import { Download, Mail, Menu, X } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { profile, sections } from "./data";
export function Logo() {
  return (
    <a href="#home" aria-label="SZ home">
      <img width="45" height="30" src="/sz.svg" alt="SZ" />
    </a>
  );
}
export function Resume({ compact = false }) {
  return (
    <a
      className={"btn " + (compact ? "compact" : "")}
      href="/resume.pdf"
      download="Syed-Muneerul-Zakireen.pdf"
    >
      <Download size={17} />
      {compact ? "Resume" : "Download Resume"}
    </a>
  );
}
export function Social() {
  return (
    <div className="social">
      <a aria-label="GitHub" href={profile.github}>
        <FaGithub />
      </a>
      <a aria-label="LinkedIn" href={profile.linkedin}>
        <FaLinkedinIn />
      </a>
      <a aria-label="Email" href={"mailto:" + profile.email}>
        <Mail size={20} />
      </a>
    </div>
  );
}
export function Tags({ items }: { items: string }) {
  return (
    <div className="tags">
      {items.split("|").map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}
export function Nav() {
  const [open, toggle] = useState(false),
    [active, set] = useState("Home");
  useEffect(() => {
    function scroll() {
      set(
        sections
          .filter(
            (s) =>
              document.getElementById(s.toLowerCase())!.getBoundingClientRect()
                .top <
              innerHeight * 0.38,
          )
          .pop() || "Home",
      );
    }
    scroll();
    window.addEventListener("scroll", scroll);
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          toggle(false);
          document.getElementById("menu")?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) toggle(false);
      }}
    >
      <Logo />
      <nav id="links" className={open ? "open" : ""}>
        {sections.map((s) => (
          <a
            href={"#" + s.toLowerCase()}
            key={s}
            aria-current={s === active ? "location" : undefined}
          >
            {s}
          </a>
        ))}
      </nav>
      <Resume compact />
      <button
        id="menu"
        aria-controls="links"
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => {
          toggle(!open);
          if (!open)
            requestAnimationFrame(() =>
              document.querySelector<HTMLAnchorElement>("#links a")?.focus(),
            );
        }}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
