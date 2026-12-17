import { useEffect, useRef } from "react";
import type { PointerEvent } from "react";
import { SiExpress, SiMongodb, SiNodedotjs, SiPostgresql } from "react-icons/si";
import {
  FaArrowRight,
  FaCircleCheck,
  FaCode,
  FaDownload,
  FaGithub,
  FaGraduationCap,
  FaLinkedin,
  FaLocationDot,
} from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import BannerImage from "../assets/me-0.jpg";
import BannerImageLarge from "../assets/me-0-800.webp";
import BannerImageSmall from "../assets/me-0-480.webp";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/rezasdsju", icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rezaul-karim-rifat-833154370/", icon: FaLinkedin },
  { label: "Email", href: "mailto:rezaul2002104@gmail.com", icon: MdEmail },
];

// z = depth in px. Bigger z moves more when the scene tilts.
const chips = [
  { name: "React", pos: "-left-3 top-10 sm:-left-10", z: 90, delay: "0s" },
  { name: "TypeScript", pos: "-right-2 top-24 sm:-right-12", z: 60, delay: "-1.5s" },
  { name: "Next.js", pos: "-left-2 top-1/2 sm:-left-14", z: 120, delay: "-3s" },
  { name: "Django", pos: "-right-2 bottom-32 sm:-right-10", z: 100, delay: "-4.5s" },
  { name: "REST APIs", pos: "-bottom-4 left-10", z: 70, delay: "-2s" },
  { name: "Tailwind CSS", pos: "-top-4 right-8", z: 40, delay: "-5s" },
];

const quickFacts = [
  { icon: FaLocationDot, label: "Based in", value: "Dhaka, Bangladesh" },
  { icon: FaGraduationCap, label: "Education", value: "Jahangirnagar University" },
  { icon: FaCode, label: "Focus", value: "Full-stack web apps" },
  { icon: FaCircleCheck, label: "Availability", value: "Open to opportunities" },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950";

// pos = where the floating 3D icon sits in the banner
const backend = [
  { name: "Node.js", icon: SiNodedotjs, color: "text-green-600", pos: "left-2 top-3 lg:left-[4%]", delay: "0s" },
  { name: "Express", icon: SiExpress, color: "text-slate-800 dark:text-white", pos: "right-2 top-3 lg:right-[5%]", delay: "-2s" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "text-sky-700 dark:text-sky-400", pos: "left-[49%] top-16 hidden lg:flex", delay: "-4s" },
  { name: "MongoDB", icon: SiMongodb, color: "text-emerald-600", pos: "left-[47%] bottom-44 hidden lg:flex", delay: "-6s" },
];

const motionCss = `
@media (prefers-reduced-motion:no-preference){
 .bk-spin{animation:bk-spin 8s ease-in-out infinite}
 .bk-node{animation:bk-glow 4s ease-in-out infinite}
 .bk-dot{animation:bk-run 4s linear infinite}
}
@keyframes bk-spin{0%,100%{transform:perspective(500px) rotateY(-35deg) translateY(0)}50%{transform:perspective(500px) rotateY(35deg) translateY(-14px)}}
@keyframes bk-glow{0%,30%,100%{transform:scale(1);box-shadow:0 0 0 rgba(37,99,235,0)}12%{transform:scale(1.18) translateY(-4px);box-shadow:0 0 24px rgba(37,99,235,.55)}}
@keyframes bk-run{from{left:0}to{left:100%}}
`;

// Rotating 3D dot sphere drawn on a 2D canvas (no three.js needed)
type Pointer = { x: number; y: number };

function DotSphere({ pointer }: { pointer: { current: Pointer } }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const COUNT = 420;
    const dots = Array.from({ length: COUNT }, (_, i) => {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const a = i * Math.PI * (3 - Math.sqrt(5));
      return [Math.cos(a) * r, y, Math.sin(a) * r];
    });
    let size = 0;
    let frame = 0;
    let angle = 0;
    let visible = true;

    const draw = () => {
      ctx.clearRect(0, 0, size, size);
      ctx.fillStyle = getComputedStyle(canvas).color;
      const ry = angle + pointer.current.x * 0.8;
      const rx = 0.3 + pointer.current.y * 0.6;
      for (const [x, y, z] of dots) {
        const x1 = x * Math.cos(ry) - z * Math.sin(ry);
        const z1 = x * Math.sin(ry) + z * Math.cos(ry);
        const y1 = y * Math.cos(rx) - z1 * Math.sin(rx);
        const z2 = y * Math.sin(rx) + z1 * Math.cos(rx);
        const scale = 2.6 / (2.6 - z2);
        ctx.globalAlpha = 0.15 + (z2 + 1) * 0.35;
        ctx.beginPath();
        ctx.arc(size / 2 + x1 * scale * size * 0.3, size / 2 + y1 * scale * size * 0.3, 1.4 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      angle += 0.0025;
      if (visible) draw();
      frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const viewObserver = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    viewObserver.observe(canvas);
    if (!still) loop();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      viewObserver.disconnect();
    };
  }, [pointer]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2 text-blue-600 dark:text-sky-400"
    />
  );
}

export default function Banner() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const pointer = useRef<Pointer>({ x: 0, y: 0 });

  const handleMove = (event: PointerEvent<HTMLElement>) => {
    const scene = sceneRef.current;
    if (!scene || event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    pointer.current = { x, y };
    const style = scene.style;
    style.transform = `rotateY(${x * 22}deg) rotateX(${-y * 16}deg)`;
    style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };

  const handleLeave = () => {
    pointer.current = { x: 0, y: 0 };
    if (sceneRef.current) sceneRef.current.style.transform = "rotateY(0deg) rotateX(0deg)";
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative isolate overflow-hidden bg-white dark:bg-slate-950"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-fade absolute inset-0 opacity-70" />
        <div className="absolute -right-24 -top-32 h-[30rem] w-[30rem] rounded-full bg-blue-300/40 blur-3xl dark:bg-blue-500/15" />
        <div className="absolute -left-40 top-44 h-80 w-80 rounded-full bg-sky-100 blur-3xl dark:bg-sky-500/10" />
      </div>

      <style>{motionCss}</style>
      {backend.map(({ name, icon: Icon, color, pos, delay }) => (
        <div key={name} aria-hidden="true" className={`bk-spin pointer-events-none absolute flex rounded-2xl border border-slate-200 bg-white/90 p-2.5 text-2xl shadow-xl lg:p-4 lg:text-3xl dark:border-white/10 dark:bg-slate-900/90 ${pos}`} style={{ animationDelay: delay }}>
          <Icon className={color} />
        </div>
      ))}

      <div className="mx-auto grid max-w-6xl items-center gap-20 px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:pt-24">
        <div className="animate-rise relative z-10">
          <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 text-xs font-semibold text-blue-700 backdrop-blur dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
            Available for full-stack &amp; frontend roles
          </p>

          <h1 id="hero-heading" className="mt-6 text-5xl font-extrabold leading-none tracking-tight text-slate-900 sm:text-6xl xl:text-7xl dark:text-white">
            Rezaul Karim
            <span className="text-gradient block pb-2">Rifat</span>
          </h1>

          <p className="mt-4 max-w-xl text-xl font-semibold text-slate-800 sm:text-2xl dark:text-slate-100">
            Full-stack developer building complete web products.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            I turn ideas into responsive web applications with React, TypeScript,
            Next.js, Node.js, Express, and Django, with PostgreSQL or MongoDB behind them.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className={`group inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-[0_6px_0_#1e3a8a] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_0_#1e3a8a] active:translate-y-1 active:shadow-[0_2px_0_#1e3a8a] ${focusRing}`}>
              See featured work
              <FaArrowRight aria-hidden="true" className="text-xs transition-transform group-hover:translate-x-1" />
            </a>
            <a href="/resume.pdf" download className={`inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-700 backdrop-blur transition hover:border-blue-400 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 ${focusRing}`}>
              Download CV
              <FaDownload aria-hidden="true" className="text-xs" />
            </a>
          </div>

          {/* request flow: each node lights up in turn */}
          <div className="relative mt-10 max-w-md">
            <div aria-hidden="true" className="absolute left-6 right-6 top-6 h-0.5 bg-blue-200 dark:bg-blue-400/30">
              <span className="bk-dot absolute -top-[5px] h-3 w-3 -translate-x-1/2 rounded-full bg-blue-600 shadow-[0_0_14px_4px_rgba(37,99,235,0.6)]" />
            </div>
            <ul aria-label="Backend stack" className="relative flex justify-between">
              {backend.map(({ name, icon: Icon, color }, i) => (
                <li key={name} className="flex flex-col items-center gap-2">
                  <span className="bk-node flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-2xl dark:border-white/10 dark:bg-slate-900" style={{ animationDelay: `${i}s` }}>
                    <Icon aria-hidden="true" className={color} />
                  </span>
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{name}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex items-center gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={label}
                className={`flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:-translate-y-1 hover:rotate-6 hover:border-blue-300 hover:text-blue-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 ${focusRing}`}
              >
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* 3D stage */}
        <div className="animate-rise relative mx-auto w-full max-w-[18rem] [perspective:1100px] sm:max-w-[22rem]">
          <DotSphere pointer={pointer} />

          <div ref={sceneRef} className="relative transition-transform duration-300 ease-out [transform-style:preserve-3d]">
            <div aria-hidden="true" className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-blue-600 to-sky-400 opacity-30 [transform:translateZ(-60px)_rotate(6deg)]" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/70 shadow-2xl shadow-blue-900/25 dark:border-white/10">
              <img
                src={BannerImage}
                srcSet={`${BannerImageSmall} 480w, ${BannerImageLarge} 800w`}
                sizes="(min-width: 640px) 352px, 288px"
                alt="Rezaul Karim Rifat"
                width={800}
                height={1067}
                fetchPriority="high"
                decoding="async"
                className="aspect-[3/4] w-full object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_var(--gx,50%)_var(--gy,0%),rgba(255,255,255,0.28),transparent_55%)]" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent p-5 pt-16">
                <p className="text-sm font-semibold text-white">
                  Building full-stack projects and looking for my next team.
                </p>
              </div>
            </div>

            <ul aria-label="Core stack" className="[transform-style:preserve-3d]">
              {chips.map(({ name, pos, z, delay }) => (
                <li key={name} className={`absolute ${pos}`} style={{ transform: `translateZ(${z}px)` }}>
                  <span
                    className="animate-float block whitespace-nowrap rounded-xl border border-white/60 bg-white/90 px-3 py-2 text-xs font-bold text-slate-800 shadow-xl backdrop-blur dark:border-white/10 dark:bg-slate-900/90 dark:text-slate-100"
                    style={{ animationDelay: delay }}
                  >
                    {name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <dl className="border-y border-slate-200 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-white/[0.03]">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {quickFacts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="group flex items-center gap-3 rounded-2xl p-3 transition duration-300 hover:bg-white hover:shadow-xl motion-safe:hover:[transform:perspective(600px)_rotateX(8deg)_translateY(-4px)] dark:hover:bg-white/5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white dark:bg-blue-400/10 dark:text-blue-300">
                <Icon aria-hidden="true" />
              </span>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">{label}</dt>
                <dd className="text-sm font-semibold text-slate-900 dark:text-white">{value}</dd>
              </div>
            </div>
          ))}
        </div>
      </dl>
    </section>
  );
}
