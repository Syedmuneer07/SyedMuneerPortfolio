import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowUpRight,
  X,
  Monitor,
  Smartphone,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useRef, useState } from "react";
import { projects } from "./projects";
import { Tags } from "./ui";
export function Gallery() {
  const [index, set] = useState<number | null>(null),
    [mobile, change] = useState(false);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const p = projects[index ?? 0];
  function select(i: number) {
    change(false);
    set((i + projects.length) % projects.length);
  }
  return (
    <Dialog.Root
      open={index !== null}
      onOpenChange={(v) => {
        if (!v) set(null);
      }}
    >
      <div className="gallery">
        {projects.map((item, i) => (
          <article
            className="card project"
            key={item.title}
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect(),
                x = (e.clientX - r.x) / r.width,
                y = (e.clientY - r.y) / r.height;
              const s = e.currentTarget.style;
              s.setProperty("--x", x * 100 + "%");
              s.setProperty("--y", y * 100 + "%");
              s.setProperty("--tilt", (x - 0.5) * 4 + "deg");
            }}
          >
            <div className="screen">
              <img
                loading="lazy"
                src={"/" + i + "-0.webp"}
                alt={item.title + " public interface"}
              />
              <span>View project ↗</span>
            </div>
            <div className="inside">
              <small>
                {item.category} · {item.status}
              </small>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <Tags items={item.tech} />
              <div className="actions">
                <button
                  className="case"
                  onClick={(e) => {
                    trigger.current = e.currentTarget;
                    select(i);
                  }}
                >
                  View case study <ArrowUpRight size={16} />
                </button>
                <a href={item.url}>Live demo</a>
                {item.repo && <a href={item.repo}>GitHub</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay" />
        <Dialog.Content
          aria-describedby={undefined}
          className="modal"
          data-lenis-prevent
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            trigger.current?.focus();
          }}
        >
          <div className="bar">
            <button
              aria-label="Previous project"
              onClick={() => select(index! - 1)}
            >
              <ChevronLeft />
            </button>
            <small>
              {(index ?? 0) + 1} / {projects.length}
            </small>
            <button
              aria-label="Next project"
              onClick={() => select(index! + 1)}
            >
              <ChevronRight />
            </button>
            <Dialog.Close aria-label="Close" className="ml-auto">
              <X />
            </Dialog.Close>
          </div>
          <div key={index} className="inside study">
            <small>
              {p.category} · {p.status}
            </small>
            <Dialog.Title>{p.title}</Dialog.Title>
            <p>{p.summary}</p>
            <div className="actions">
              {[Monitor, Smartphone].map((Icon, i) => (
                <button
                  key={i}
                  aria-pressed={mobile === !!i}
                  onClick={() => change(!!i)}
                >
                  <Icon size={17} />
                  {i ? "Mobile" : "Desktop"}
                </button>
              ))}
            </div>
            <img
              className="preview"
              src={"/" + index + "-" + Number(mobile) + ".webp"}
              alt={p.title + (mobile ? " mobile" : " desktop") + " preview"}
            />
            <Tags items={p.tech} />
            <h3>Problem</h3>
            <p>{p.problem}</p>
            <h3>Solution</h3>
            <p>{p.solution}</p>
            <h3>System architecture</h3>
            {p.architecture.map((line) => (
              <div className="flow" key={line}>
                {line.split(" → ").map((a) => (
                  <span key={a}>{a}</span>
                ))}
              </div>
            ))}
            {p.security && (
              <>
                <h3>Security</h3>
                <p>{p.security}</p>
              </>
            )}
            <h3>Engineering challenge</h3>
            <p>{p.challenge}</p>
            <h3>Deployment</h3>
            <p>{p.hosting}</p>
            <div className="actions">
              <a className="btn light" href={p.url}>
                Live demo ↗
              </a>
              {p.repo && (
                <a className="btn" href={p.repo}>
                  GitHub ↗
                </a>
              )}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
