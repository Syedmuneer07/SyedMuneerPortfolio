import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Rotate3D } from "lucide-react";
const Earth = lazy(() => import("./Globe"));
class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export function Planet({ still }: { still: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const [active, set] = useState(false);
  const [supported] = useState(() => {
    const probe = document.createElement("canvas").getContext("webgl2");
    probe?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!probe;
  });
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => set(e.isIntersecting));
    obs.observe(host.current!);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      className="planet"
      ref={host}
      aria-label="Particle globe with Bengaluru highlighted"
    >
      <div className="orbit" />
      <div className="orbit second" />
      <div className="sphere">
        {supported && (
          <Boundary>
            <Suspense fallback={null}>
              <Earth still={still || !active} />
            </Suspense>
          </Boundary>
        )}
      </div>
      {supported && (
        <small>
          <Rotate3D size={15} /> Drag to rotate
        </small>
      )}
    </div>
  );
}
export function Rain({ still }: { still: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!,
      g = c.getContext("2d")!;
    let frame = 0,
      last = 0,
      cols: { x: number; y: number; v: number; strip: HTMLCanvasElement }[] =
        [];
    function resize() {
      c.width = innerWidth;
      c.height = innerHeight;
      cols = [];
      for (let x = 0; x < c.width; x += 21 + Math.random() * 12) {
        const strip = document.createElement("canvas");
        strip.width = 16;
        strip.height = c.height;
        const ctx = strip.getContext("2d")!;
        ctx.font = "12px monospace";
        for (let y = 10; y < c.height; y += 20) {
          ctx.fillStyle = "rgba(255,255,255," + Math.random() ** 2 * 0.24 + ")";
          ctx.fillText(Math.random() > 0.5 ? "1" : "0", 0, y);
        }
        cols.push({
          x,
          y: Math.random() * c.height,
          v: 5 + Math.random() * 19,
          strip,
        });
      }
      draw(0);
    }
    function draw(dt: number) {
      g.clearRect(0, 0, c.width, c.height);
      for (const col of cols) {
        col.y = (col.y + dt * col.v) % c.height;
        const y = Math.floor(col.y);
        g.drawImage(col.strip, col.x, y);
        g.drawImage(col.strip, col.x, y - c.height);
      }
    }
    function tick(t: number) {
      if (t - last > 50) {
        draw(Math.min(0.1, (t - last) / 1000));
        last = t;
      }
      frame = requestAnimationFrame(tick);
    }
    function run() {
      cancelAnimationFrame(frame);
      if (!still && !document.hidden) frame = requestAnimationFrame(tick);
    }
    resize();
    run();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", run);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", run);
    };
  }, [still]);
  return <canvas className="rain" aria-hidden ref={ref} />;
}
