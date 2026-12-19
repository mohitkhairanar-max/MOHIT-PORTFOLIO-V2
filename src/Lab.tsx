import { useState, useRef, useEffect } from "react";
import { groups, projects, email } from "./data";
import { Pause, Play, Terminal } from "lucide-react";
const commands: Record<string, string> = {
  help: "Try whoami, skills, projects, contact or clear.",
  whoami: "Mohit Khairanar · Computer Engineering · Pune, India",
  skills: groups.map((g) => g.join(" · ")).join("\n"),
  projects: projects.map((p) => p.name + " — " + p.summary).join("\n"),
  contact: email,
};
function Console() {
  const [lines, write] = useState([commands.help]),
    out = useRef<HTMLDivElement>(null);
  useEffect(() => {
    out.current!.scrollTop = out.current!.scrollHeight;
  }, [lines]);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const input = e.currentTarget.elements.namedItem(
          "command",
        ) as HTMLInputElement;
        const command = input.value.toLowerCase().trim();
        input.value = "";
        if (command)
          write(
            command === "clear"
              ? []
              : [
                  ...lines.slice(-20),
                  "$ " + command,
                  Object.hasOwn(commands, command)
                    ? commands[command]
                    : "Unknown command. Type help.",
                ],
          );
      }}
    >
      <strong>
        <Terminal size={18} /> Developer terminal
      </strong>
      <div data-lenis-prevent ref={out} role="log">
        {lines.map((l, i) => (
          <p key={i}>{l}</p>
        ))}
      </div>
      <label>
        ❯{" "}
        <input
          name="command"
          maxLength={90}
          placeholder="Type help and press Enter"
          aria-label="Terminal command"
          autoComplete="off"
        />
      </label>
    </form>
  );
}
export default function Lab() {
  const [mode, set] = useState(0),
    [paused, pause] = useState(
      matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current!,
      ctx = el.getContext("2d")!;
    let frame = 0,
      rotation = 0,
      dx = 0,
      dy = 0,
      visible = false;
    const particles = Array.from({ length: 1300 }, (_, i) => {
      const y = i / 650 - 1;
      const r = Math.sqrt(1 - y * y);
      return [Math.sin(i * 2.4) * r, y, Math.cos(i * 2.4) * r];
    });
    function draw() {
      const { clientWidth: w, clientHeight: h } = el;
      if (el.width !== w * 2 || el.height !== h * 2) {
        el.width = w * 2;
        el.height = h * 2;
        ctx.scale(2, 2);
      }
      ctx.clearRect(0, 0, w, h);
      const radius = Math.min(w * 0.34, h * 0.36);
      if (!paused) rotation += 0.004;
      function project([x, y, z]: number[]) {
        const a = rotation + dx * 1.6,
          c = Math.cos(a),
          s = Math.sin(a),
          b = dy;
        const depth = z * c + x * s;
        return [
          w / 2 + radius * (x * c - z * s),
          h / 2 + radius * (y * Math.cos(b) - depth * Math.sin(b)),
          depth * Math.cos(b) + y * Math.sin(b),
        ];
      }
      for (const v of particles) {
        const [x, y, z] = project(v);
        const dist = Math.hypot(w * (0.5 + dx) - x, h * (0.5 + dy) - y);
        const shift =
          mode === 3
            ? Math.sin(rotation * 10 + dist * 0.08) *
              Math.max(0, 1 - dist / 180) *
              43
            : 0;
        ctx.fillStyle = "rgba(255,45,87," + (0.52 + z * 0.4) + ")";
        ctx.beginPath();
        ctx.arc(x + shift, y - shift, 1 + z * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }
      if (mode < 3)
        groups[mode].slice(1).forEach((t, i) => {
          const a = i * 2.4,
            y = 0.85 - i * 0.28,
            r = Math.sqrt(1 - y * y);
          const [x, v, z] = project([r * Math.sin(a), y, r * Math.cos(a)]);
          ctx.fillStyle = z < -0.5 ? "#c0aeb4" : "white";
          ctx.font = "bold 15px Space Grotesk Variable";
          ctx.textAlign = "center";
          ctx.fillText(t, x, v);
        });
      if (visible && !paused) frame = requestAnimationFrame(draw);
    }
    const obs = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) draw();
    });
    obs.observe(el);
    el.onpointermove = (e) => {
      dx = e.offsetX / el.clientWidth - 0.5;
      dy = e.offsetY / el.clientHeight - 0.5;
      if (paused) draw();
    };
    const resize = () => {
      if (paused) draw();
    };
    window.addEventListener("resize", resize);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [mode, paused]);
  return (
    <div className="lab">
      <div>
        <strong>
          {mode === 3 ? "Particle field" : "3D skills universe"}
          <button
            aria-label={paused ? "Play" : "Pause"}
            onClick={() => pause(!paused)}
          >
            {paused ? <Play size={17} /> : <Pause size={17} />}
          </button>
        </strong>
        <canvas
          aria-label={
            mode === 3 ? "Interactive particles" : groups[mode].join(", ")
          }
          ref={canvas}
        />
        <div className="tabs">
          {[...groups.map((g) => g[0]), "Particles"].map((t, i) => (
            <button key={t} aria-pressed={mode === i} onClick={() => set(i)}>
              {t}
            </button>
          ))}
        </div>
      </div>
      <Console />
    </div>
  );
}
