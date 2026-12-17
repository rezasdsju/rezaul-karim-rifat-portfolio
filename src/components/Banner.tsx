import { useEffect, useRef, useState } from "react";
import { FaArrowRight, FaDownload, FaGithub, FaLinkedin } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import photo from "../assets/me-0-480.webp";

const links = [
  { label: "GitHub", href: "https://github.com/rezasdsju", icon: FaGithub },
  { label: "LinkedIn", href: "https://linkedin.com/in/rezaul-karim-rifat-developer", icon: FaLinkedin },
  { label: "Email", href: "mailto:rezasdsju@gmail.com", icon: MdEmail },
];

const shapes = [
  { name: "Interface", glyph: "</>", tech: "React, Next.js, TypeScript, Tailwind CSS" },
  { name: "API", glyph: "{ }", tech: "Node.js, Express.js, Django REST Framework" },
  { name: "Database", glyph: "", tech: "MongoDB, PostgreSQL" },
];

const stack = ["React", "Next.js", "TypeScript", "Node.js", "Express.js", "Django", "MongoDB", "PostgreSQL", "Tailwind CSS"];

const css = `
.pb-marquee{animation:pb-slide 24s linear infinite}
.pb-shine{background-size:200% auto;animation:pb-shine 4s linear infinite}
@keyframes pb-slide{to{transform:translateX(-50%)}}
@keyframes pb-shine{to{background-position:200% center}}
@media (prefers-reduced-motion:reduce){.pb-marquee,.pb-shine{animation:none}}
`;

type Point = [number, number, number];

// Turns a glyph (or a database cylinder) into a cloud of 3D points
function cloud(glyph: string, count: number): Point[] {
  if (!glyph) {
    return Array.from({ length: count }, (_, i): Point => {
      const a = Math.random() * Math.PI * 2;
      const disk = i % 3;
      const rim = Math.random() < 0.8 ? 0.7 : Math.sqrt(Math.random()) * 0.7;
      const height = rim === 0.7 ? Math.random() * 0.36 : 0;
      return [Math.cos(a) * rim, -0.7 + disk * 0.52 + height, Math.sin(a) * rim];
    });
  }
  const size = 160;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  if (!g) return [];
  g.font = "900 78px system-ui, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(glyph, size / 2, size / 2);
  const data = g.getImageData(0, 0, size, size).data;
  const filled: number[] = [];
  for (let i = 3; i < data.length; i += 4) if (data[i] > 128) filled.push((i - 3) / 4);
  return Array.from({ length: count }, (): Point => {
    const p = filled[Math.floor(Math.random() * filled.length)];
    return [((p % size) / size) * 2.3 - 1.15, (Math.floor(p / size) / size) * 2.3 - 1.15, Math.random() * 0.4 - 0.2];
  });
}

function Particles({ shape }: { shape: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const target = useRef(shape);
  target.current = shape;

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = window.innerWidth < 640 ? 1100 : 2200;
    const clouds = shapes.map((s) => cloud(s.glyph, count));
    const dots = Array.from({ length: count }, (): Point => [Math.random() * 6 - 3, Math.random() * 6 - 3, Math.random() * 6 - 3]);
    const mouse = { x: -999, y: -999 };
    let w = 0, h = 0, frame = 0, visible = true;

    const draw = (time: number) => {
      frame = requestAnimationFrame(draw);
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      const style = getComputedStyle(canvas);
      const tilt = mouse.x < 0 ? 0 : mouse.x / w - 0.5;
      const angle = still ? 0 : Math.sin(time / 1800) * 0.55 + tilt * 0.8;
      const cos = Math.cos(angle), sin = Math.sin(angle);
      const unit = Math.min(w, h) * 0.34;
      const goal = clouds[target.current];
      dots.forEach((d, i) => {
        const ease = still ? 1 : 0.035 + (i % 9) * 0.006;
        for (let k = 0; k < 3; k++) d[k] += (goal[i][k] - d[k]) * ease;
        const x = d[0] * cos - d[2] * sin;
        const z = d[0] * sin + d[2] * cos;
        const scale = 3.5 / (3.5 - z);
        let px = w / 2 + x * unit * scale;
        let py = h / 2 + d[1] * unit * scale;
        const dx = px - mouse.x, dy = py - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 90 && dist > 0) {
          px += (dx / dist) * (90 - dist) * 0.6;
          py += (dy / dist) * (90 - dist) * 0.6;
        }
        ctx.fillStyle = i % 4 ? style.color : style.borderTopColor;
        ctx.globalAlpha = Math.max(0.2, Math.min(1, 0.65 + z * 0.4));
        ctx.fillRect(px, py, 2.2 * scale, 2.2 * scale);
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      mouse.x = e.clientX - box.left;
      mouse.y = e.clientY - box.top;
    };
    const leave = () => { mouse.x = mouse.y = -999; };

    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const view = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    view.observe(canvas);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointercancel", leave);
    resize();
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      view.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointercancel", leave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="h-full w-full touch-pan-y border-fuchsia-500 text-indigo-600 dark:border-fuchsia-400 dark:text-cyan-300" />;
}

export default function Banner() {
  const [shape, setShape] = useState(0);
  const [picked, setPicked] = useState(false);

  useEffect(() => {
    if (picked || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setShape((s) => (s + 1) % shapes.length), 4200);
    return () => window.clearInterval(id);
  }, [picked]);

  return (
    <section id="home" aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-[#f3f2ff] text-slate-950 dark:bg-[#05040f] dark:text-white">
      <style>{css}</style>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_75%_30%,rgba(139,92,246,0.3),transparent),radial-gradient(40%_50%_at_10%_90%,rgba(34,211,238,0.25),transparent)]" />

      <div className="mx-auto grid min-h-[90svh] max-w-7xl items-center px-5 py-8 lg:grid-cols-2 lg:gap-8">
        <div className="order-2 min-w-0 lg:order-1">
          <p className="inline-flex items-center gap-3 rounded-full border border-slate-900/10 bg-white/70 py-1.5 pl-1.5 pr-4 text-sm font-medium backdrop-blur dark:border-white/10 dark:bg-white/5">
            <img src={photo} alt="" className="h-10 w-10 rounded-full object-cover object-top" />
            Open to junior software engineer roles
          </p>

          <h1 id="hero-heading" className="mt-6 text-[clamp(3.25rem,15vw,8rem)] font-black uppercase leading-[0.86] tracking-tighter lg:text-[clamp(4rem,8vw,7.5rem)]">
            Rezaul
            <span className="block">Karim</span>
            <span className="pb-shine block bg-gradient-to-r from-indigo-600 via-fuchsia-500 to-indigo-600 bg-clip-text text-transparent dark:from-cyan-300 dark:via-fuchsia-400 dark:to-cyan-300">Rifat</span>
          </h1>

          <p className="mt-6 max-w-md text-lg text-slate-700 dark:text-slate-300">
            Full-stack developer in Dhaka. I build the interface, the API and the database behind it.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 font-bold text-white transition hover:scale-105 hover:shadow-[0_12px_40px_rgba(139,92,246,0.6)] dark:bg-white dark:text-slate-950">
              See my projects <FaArrowRight aria-hidden="true" className="transition group-hover:translate-x-1" />
            </a>
            <a href="/resume.pdf" download className="inline-flex items-center gap-2 rounded-full border-2 border-slate-950/15 px-5 py-3 font-bold transition hover:border-fuchsia-500 dark:border-white/20">
              Download CV <FaDownload aria-hidden="true" />
            </a>
            {links.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} aria-label={label} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="grid h-12 w-12 place-items-center rounded-full text-xl transition hover:-translate-y-1 hover:bg-fuchsia-500 hover:text-white">
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="order-1 min-w-0 lg:order-2">
          <div className="h-[42svh] min-h-[280px] lg:h-[68svh]">
            <Particles shape={shape} />
          </div>
          <div className="mx-auto mb-8 flex w-fit gap-1 rounded-full border border-slate-900/10 bg-white/70 p-1 backdrop-blur lg:mb-0 dark:border-white/10 dark:bg-white/5">
            {shapes.map(({ name }, i) => (
              <button key={name} type="button" aria-pressed={shape === i} onClick={() => { setShape(i); setPicked(true); }} className="rounded-full px-4 py-2 text-sm font-semibold transition aria-pressed:bg-indigo-600 aria-pressed:text-white dark:aria-pressed:bg-cyan-300 dark:aria-pressed:text-slate-950">
                {name}
              </button>
            ))}
          </div>
          <p className="mb-8 mt-3 min-h-10 text-center text-sm text-slate-600 lg:mb-0 dark:text-slate-400">{shapes[shape].tech}</p>
        </div>
      </div>

      <div aria-hidden="true" className="-mx-4 mb-8 -rotate-2 overflow-hidden bg-slate-950 py-4 text-white dark:bg-white dark:text-slate-950">
        <div className="pb-marquee flex w-max">
          {[...stack, ...stack].map((item, i) => (
            <span key={i} className="whitespace-nowrap px-6 text-2xl font-black uppercase">{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
