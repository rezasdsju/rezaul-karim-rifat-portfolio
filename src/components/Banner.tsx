import { useEffect, useRef, useState } from "react";
import {
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaCode,
  FaDatabase,
  FaDownload,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaLocationDot,
  FaServer,
  FaTerminal,
} from "react-icons/fa6";
import photo from "../assets/me-0-480.webp";

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const ROLES = [
  "Full-Stack Developer",
  "Frontend Engineer",
  "Backend Developer",
  "Problem Solver",
];

const STATS = [
  { value: "3", label: "Products shipped" },
  { value: "9", label: "Core technologies" },
  { value: "2026", label: "BSc graduating" },
];

const TECHNOLOGIES = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express",
  "Django",
  "MongoDB",
  "PostgreSQL",
  "Tailwind CSS",
  "JWT Auth",
];

const CAPABILITIES = [
  {
    number: "01",
    title: "Frontend Engineering",
    stack: "React · Next.js · TypeScript",
    icon: FaCode,
  },
  {
    number: "02",
    title: "Backend Engineering",
    stack: "Node.js · Express · Django",
    icon: FaServer,
  },
  {
    number: "03",
    title: "Database & Systems",
    stack: "MongoDB · PostgreSQL",
    icon: FaDatabase,
  },
];

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/rezasdsju", icon: FaGithub },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/rezaul-karim-rifat-developer",
    icon: FaLinkedin,
  },
  { label: "Email", href: "mailto:rezasdsju@gmail.com", icon: FaEnvelope },
];

/* ------------------------------------------------------------------ */
/*  SCOPED CSS                                                         */
/* ------------------------------------------------------------------ */

const css = `
/* ============ THEME TOKENS (light / dark / pure-black) ============ */
.hero-root {
  --h-bg: 249 250 251;
  --h-ink: 9 14 30;
  --h-soft: 71 85 105;
  --h-faint: 148 163 184;
  --h-line: 15 23 42;
  --h-line-a: 0.09;
  --h-card: 255 255 255;
  --h-card-a: 0.72;
  --h-shadow: 2 6 23;
  --h-shadow-a: 0.14;
  --mx: 50%;
  --my: 50%;
  color-scheme: light;
}
.dark .hero-root {
  --h-bg: 4 6 16;
  --h-ink: 248 250 252;
  --h-soft: 148 163 184;
  --h-faint: 88 104 128;
  --h-line: 255 255 255;
  --h-line-a: 0.09;
  --h-card: 255 255 255;
  --h-card-a: 0.042;
  --h-shadow: 0 0 0;
  --h-shadow-a: 0.55;
  color-scheme: dark;
}
/* pure-black / AMOLED mode: add class="black" on <html> */
html.black .hero-root,
html[data-theme="black"] .hero-root {
  --h-bg: 0 0 0;
  --h-card-a: 0.035;
}

/* ============ SEMANTIC HELPERS ============ */
.hero-bg      { background-color: rgb(var(--h-bg)); }
.hero-ink     { color: rgb(var(--h-ink)); }
.hero-soft    { color: rgb(var(--h-soft)); }
.hero-faint   { color: rgb(var(--h-faint)); }
.hero-hairline{ border-color: rgb(var(--h-line) / var(--h-line-a)); }

.hero-surface {
  background-color: rgb(var(--h-card) / var(--h-card-a));
  border: 1px solid rgb(var(--h-line) / var(--h-line-a));
  backdrop-filter: blur(20px) saturate(150%);
  -webkit-backdrop-filter: blur(20px) saturate(150%);
  box-shadow: 0 24px 60px -28px rgb(var(--h-shadow) / var(--h-shadow-a));
}

/* ============ KEYFRAMES ============ */
@keyframes hx-rise {
  from { opacity: 0; transform: translateY(26px); filter: blur(7px); }
  to   { opacity: 1; transform: translateY(0);    filter: blur(0); }
}
@keyframes hx-reveal {
  from { opacity: 0; transform: translateY(14px) scale(.96); filter: blur(6px); }
  to   { opacity: 1; transform: translateY(0) scale(1);      filter: blur(0); }
}
@keyframes hx-float {
  0%, 100% { transform: translateY(0) rotate(-1.5deg); }
  50%      { transform: translateY(-16px) rotate(1.5deg); }
}
@keyframes hx-float-b {
  0%, 100% { transform: translateY(0) rotate(1.5deg); }
  50%      { transform: translateY(14px) rotate(-1.5deg); }
}
@keyframes hx-spin {
  to { transform: rotate(360deg); }
}
@keyframes hx-pulse {
  0%, 100% { opacity: .3; transform: scale(.9); }
  50%      { opacity: .9; transform: scale(1.12); }
}
@keyframes hx-shine {
  to { background-position: 220% center; }
}
@keyframes hx-grid {
  to { background-position: 56px 56px; }
}
@keyframes hx-drift {
  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
  33%      { transform: translate3d(5%, -7%, 0) scale(1.1); }
  66%      { transform: translate3d(-5%, 6%, 0) scale(.92); }
}
@keyframes hx-marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
@keyframes hx-caret {
  50% { opacity: 0; }
}
@keyframes hx-scan {
  0%   { transform: translateY(-120%); }
  100% { transform: translateY(420%); }
}

/* ============ UTILITIES ============ */
.hero-rise   { animation: hx-rise .8s cubic-bezier(.22,.9,.24,1) both; }
.hero-reveal { animation: hx-reveal .5s cubic-bezier(.22,.9,.24,1) both; }
.hero-float  { animation: hx-float 6.5s ease-in-out infinite; }
.hero-float-b{ animation: hx-float-b 7.5s ease-in-out infinite; }
.hero-pulse  { animation: hx-pulse 4s ease-in-out infinite; }
.hero-shine  { background-size: 220% auto; animation: hx-shine 7s linear infinite; }

.hero-orbit        { animation: hx-spin 26s linear infinite; }
.hero-orbit-rev    { animation: hx-spin 34s linear infinite reverse; }

.hero-marquee { animation: hx-marquee 34s linear infinite; }
.hero-marquee-wrap:hover .hero-marquee { animation-play-state: paused; }

.hero-caret { animation: hx-caret 1.05s steps(1) infinite; }

/* ============ BACKGROUND ============ */
.hero-grid {
  background-image:
    linear-gradient(to right, rgb(var(--h-line) / 0.055) 1px, transparent 1px),
    linear-gradient(to bottom, rgb(var(--h-line) / 0.055) 1px, transparent 1px);
  background-size: 56px 56px;
  animation: hx-grid 26s linear infinite;
  mask-image: radial-gradient(ellipse 85% 65% at 50% 35%, #000 15%, transparent 78%);
  -webkit-mask-image: radial-gradient(ellipse 85% 65% at 50% 35%, #000 15%, transparent 78%);
}

.hero-blob {
  position: absolute;
  border-radius: 9999px;
  filter: blur(95px);
  will-change: transform;
  animation: hx-drift 24s ease-in-out infinite;
}

.hero-spotlight {
  background: radial-gradient(
    620px circle at var(--mx) var(--my),
    rgb(34 211 238 / 0.10),
    transparent 68%
  );
}

/* ============ BUTTON ============ */
.hero-btn {
  position: relative;
  overflow: hidden;
  isolation: isolate;
}
.hero-btn::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(110deg, transparent 28%, rgb(255 255 255 / 0.35) 50%, transparent 72%);
  transform: translateX(-130%);
  transition: transform .7s cubic-bezier(.22,.9,.24,1);
}
.hero-btn:hover::before { transform: translateX(130%); }

/* ============ 3D SCENE ============ */
.hero-scene { perspective: 1200px; }
.hero-tilt {
  transform-style: preserve-3d;
  transition: transform .2s ease-out;
  will-change: transform;
}
.hero-depth-sm { transform: translateZ(38px); }
.hero-depth-md { transform: translateZ(66px); }
.hero-depth-lg { transform: translateZ(96px); }

.hero-social { transition: transform .25s ease, color .25s ease, border-color .25s ease, background-color .25s ease; }
.hero-social:hover { transform: translateY(-6px) scale(1.06); }

/* ============ MISC ============ */
.hero-scan {
  position: absolute;
  inset-inline: 0;
  height: 28%;
  background: linear-gradient(to bottom, transparent, rgb(34 211 238 / 0.055), transparent);
  animation: hx-scan 7s linear infinite;
  pointer-events: none;
}

/* ============ REDUCED MOTION ============ */
@media (prefers-reduced-motion: reduce) {
  .hero-rise, .hero-reveal, .hero-float, .hero-float-b, .hero-pulse,
  .hero-shine, .hero-orbit, .hero-orbit-rev, .hero-marquee,
  .hero-caret, .hero-blob, .hero-scan {
    animation: none !important;
  }
  .hero-grid { animation: none !important; }
  .hero-tilt { transition: none !important; }
  .hero-btn::before { transition: none !important; }
}
`;

/* ------------------------------------------------------------------ */
/*  COMPONENT                                                          */
/* ------------------------------------------------------------------ */

export default function Banner() {
  const sectionRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const [role, setRole] = useState(0);

  /* rotating role */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const id = window.setInterval(
      () => setRole((c) => (c + 1) % ROLES.length),
      2800
    );
    return () => window.clearInterval(id);
  }, []);

  /* mouse-follow spotlight (direct DOM writes → no re-render) */
  const handleSectionMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = sectionRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  /* 3D tilt on the profile scene */
  const handleTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = sceneRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 13).toFixed(2)}deg)`;
  };

  const resetTilt = () => {
    if (sceneRef.current) {
      sceneRef.current.style.transform = "rotateX(0deg) rotateY(0deg)";
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleSectionMove}
      aria-labelledby="hero-heading"
      className="hero-root hero-bg hero-ink relative isolate min-h-screen overflow-hidden"
    >
      <style>{css}</style>

      {/* ================= BACKGROUND ================= */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="hero-grid absolute inset-0" />

        <div
          className="hero-blob left-[-18%] top-[-10%] h-[520px] w-[520px] bg-indigo-500/25 dark:bg-indigo-600/25"
          style={{ animationDelay: "-4s" }}
        />
        <div
          className="hero-blob right-[-16%] top-[8%] h-[640px] w-[640px] bg-cyan-400/20 dark:bg-cyan-500/20"
          style={{ animationDelay: "-11s" }}
        />
        <div
          className="hero-blob bottom-[-28%] left-[32%] h-[560px] w-[560px] bg-fuchsia-400/20 dark:bg-fuchsia-600/20"
          style={{ animationDelay: "-17s" }}
        />

        <div className="hero-spotlight absolute inset-0" />

        {/* top hairline */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />
        {/* bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/10 to-transparent dark:from-black/50" />
      </div>

      {/* ================= CONTENT ================= */}
      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-5 pb-14 pt-28 sm:px-6 lg:px-8 lg:pt-32">

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">

          {/* ---------------- LEFT ---------------- */}
          <div className="min-w-0 lg:col-span-7">

            {/* status pill + location */}
            <div className="hero-rise flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="hero-surface inline-flex items-center gap-2.5 rounded-full px-3.5 py-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-600 sm:text-[11px] dark:text-emerald-300">
                  Open to software engineering roles
                </span>
              </span>

              <span className="hero-faint inline-flex items-center gap-1.5 text-[11px] font-medium sm:text-xs">
                <FaLocationDot className="text-cyan-500 dark:text-cyan-400" />
                Dhaka, Bangladesh
              </span>
            </div>

            {/* eyebrow */}
            <p
              className="hero-rise hero-faint mt-8 text-[11px] font-semibold uppercase tracking-[0.35em]"
              style={{ animationDelay: ".08s" }}
            >
              Hello — I&apos;m
            </p>

            {/* NAME */}
            <h1
              id="hero-heading"
              className="mt-3 text-[clamp(3.2rem,9.5vw,7.5rem)] font-black leading-[0.84] tracking-[-0.06em]"
            >
              <span
                className="hero-rise hero-shine block bg-gradient-to-r from-cyan-600 via-blue-600 to-fuchsia-600 bg-clip-text text-transparent dark:from-cyan-300 dark:via-blue-400 dark:to-fuchsia-400"
                style={{ animationDelay: ".14s" }}
              >
                REZAUL
              </span>
              <span
                className="hero-rise block"
                style={{ animationDelay: ".22s" }}
              >
                KARIM<span className="text-cyan-500 dark:text-cyan-400">.</span>
              </span>
            </h1>

            {/* rotating role */}
            <div
              className="hero-rise mt-7 flex items-center gap-3"
              style={{ animationDelay: ".28s" }}
            >
              <span className="h-px w-10 bg-gradient-to-r from-cyan-500 to-transparent dark:from-cyan-400" />
              <p className="text-lg font-semibold sm:text-2xl">
                <span className="text-cyan-600 dark:text-cyan-300">
                  <span key={role} className="hero-reveal inline-block">
                    {ROLES[role]}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="hero-caret ml-1 inline-block h-[1.05em] w-[3px] translate-y-[0.15em] rounded-full bg-cyan-500 dark:bg-cyan-300"
                />
              </p>
            </div>

            {/* description */}
            <p
              className="hero-rise hero-soft mt-5 max-w-xl text-[15px] leading-7 sm:text-base sm:leading-8"
              style={{ animationDelay: ".32s" }}
            >
              I design and ship{" "}
              <span className="hero-ink font-semibold">complete web products</span>{" "}
              — from pixel-tight React &amp; Next.js interfaces to hardened REST
              APIs, authentication and databases. Currently studying{" "}
              <span className="hero-ink font-semibold">
                Statistics &amp; Data Science
              </span>{" "}
              at Jahangirnagar University, and obsessed with systems that are
              fast, secure and genuinely useful.
            </p>

            {/* stats */}
            <div
              className="hero-rise mt-8 grid max-w-lg grid-cols-3 gap-2.5 sm:gap-3"
              style={{ animationDelay: ".38s" }}
            >
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="hero-surface rounded-2xl px-3 py-3 sm:px-4 sm:py-3.5"
                >
                  <p className="hero-ink text-xl font-black leading-none sm:text-2xl">
                    {s.value}
                  </p>
                  <p className="hero-faint mt-1.5 text-[9px] font-semibold uppercase tracking-[0.1em] sm:text-[10px]">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div
              className="hero-rise mt-9 flex flex-wrap items-center gap-3"
              style={{ animationDelay: ".44s" }}
            >
              <a
                href="#projects"
                className="hero-btn group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-4 text-[13px] font-bold uppercase tracking-wide text-slate-950 shadow-[0_12px_44px_rgba(34,211,238,.28)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_60px_rgba(34,211,238,.45)]"
              >
                Explore my work
                <FaArrowRight className="transition-transform group-hover:translate-x-1.5" />
              </a>

              <a
                href="/resume.pdf"
                download
                className="hero-surface group inline-flex items-center gap-3 rounded-xl px-6 py-4 text-[13px] font-bold uppercase tracking-wide transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50"
              >
                Download CV
                <FaDownload className="text-cyan-500 transition-transform group-hover:translate-y-1 dark:text-cyan-300" />
              </a>
            </div>

            {/* socials */}
            <div
              className="hero-rise mt-9 flex items-center gap-3"
              style={{ animationDelay: ".5s" }}
            >
              <span className="hero-faint mr-1 text-[10px] font-bold tracking-[0.25em]">
                CONNECT
              </span>
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="hero-social hero-surface grid h-11 w-11 place-items-center rounded-xl text-lg text-slate-500 hover:text-cyan-500 dark:text-slate-400 dark:hover:text-cyan-300"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* ---------------- RIGHT ---------------- */}
          <div className="relative lg:col-span-5">

            {/* 3D scene */}
            <div className="hero-scene relative mx-auto aspect-square w-full max-w-[430px]">
              <div
                ref={sceneRef}
                onMouseMove={handleTilt}
                onMouseLeave={resetTilt}
                className="hero-tilt absolute inset-0"
              >
                {/* orbit rings */}
                <div className="hero-orbit absolute inset-[4%] rounded-full border border-dashed border-cyan-500/25 dark:border-cyan-400/20">
                  <span className="absolute left-[16%] top-[9%] h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_22px_#22d3ee]" />
                  <span className="absolute bottom-[11%] right-[7%] h-2 w-2 rounded-full bg-fuchsia-400 shadow-[0_0_22px_#e879f9]" />
                </div>
                <div className="hero-orbit-rev absolute inset-[15%] rounded-full border border-blue-500/20 dark:border-blue-400/15">
                  <span className="absolute right-[6%] top-[24%] h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_22px_#60a5fa]" />
                </div>

                {/* profile card */}
                <div className="hero-float absolute left-1/2 top-1/2 z-10 w-[70%] -translate-x-1/2 -translate-y-1/2">
                  <div className="hero-surface relative overflow-hidden rounded-[28px] p-4 sm:p-5">

                    {/* card chrome */}
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-red-400/90" />
                        <span className="h-2 w-2 rounded-full bg-amber-400/90" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400/90" />
                      </div>
                      <span className="hero-faint text-[9px] font-bold tracking-[0.2em]">
                        DEVELOPER PROFILE
                      </span>
                    </div>

                    {/* avatar */}
                    <div className="relative mx-auto mb-4 w-fit">
                      <div className="hero-pulse absolute -inset-3 rounded-full bg-gradient-to-r from-cyan-400/40 to-fuchsia-500/40 blur-xl" />
                      <div className="relative rounded-full bg-gradient-to-br from-cyan-300 via-blue-500 to-fuchsia-500 p-[3px]">
                        <img
                          src={photo}
                          alt="Rezaul Karim Rifat"
                          loading="eager"
                          className="h-24 w-24 rounded-full border-4 border-[#0b1020] object-cover object-top sm:h-32 sm:w-32"
                        />
                      </div>
                      <span className="absolute bottom-1 right-1 h-5 w-5 rounded-full border-[3px] border-[#0b1020] bg-emerald-400" />
                    </div>

                    <div className="text-center">
                      <h2 className="text-base font-extrabold tracking-tight sm:text-lg">
                        Rezaul Karim Rifat
                      </h2>
                      <p className="hero-soft mt-1 text-[11px]">
                        Full-Stack Web Developer
                      </p>
                    </div>

                    {/* capabilities */}
                    <div className="mt-5 space-y-2">
                      {CAPABILITIES.map(({ number, title, icon: Icon }) => (
                        <div
                          key={number}
                          className="hero-hairline flex items-center gap-3 rounded-xl border bg-white/40 p-2.5 transition hover:border-cyan-400/40 dark:bg-white/[0.03]"
                        >
                          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-cyan-400/12 text-[13px] text-cyan-600 dark:text-cyan-300">
                            <Icon />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="hero-ink truncate text-[11px] font-bold">
                              {title}
                            </p>
                            <p className="hero-faint mt-0.5 truncate text-[9px]">
                              {number} / ENGINEERING
                            </p>
                          </div>
                          <FaArrowUpRightFromSquare className="hero-faint text-[10px]" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* floating badges */}
                <div className="hero-float-b hero-depth-md absolute left-[-2%] top-[16%] z-20 rounded-2xl border border-cyan-400/25 bg-white/90 px-3.5 py-2.5 shadow-xl backdrop-blur-xl dark:bg-[#0d1826]/90">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-black leading-none text-cyan-500 dark:text-cyan-300">
                      TS
                    </span>
                    <div>
                      <p className="text-[10px] font-bold leading-tight">TypeScript</p>
                      <p className="hero-faint text-[8px] leading-tight">Type safe</p>
                    </div>
                  </div>
                </div>

                <div className="hero-float hero-depth-md absolute right-[-3%] top-[22%] z-20 rounded-2xl border border-fuchsia-400/25 bg-white/90 px-3.5 py-2.5 shadow-xl backdrop-blur-xl dark:bg-[#150f24]/90">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-black leading-none text-fuchsia-500 dark:text-fuchsia-300">
                      ⚛
                    </span>
                    <div>
                      <p className="text-[10px] font-bold leading-tight">React</p>
                      <p className="hero-faint text-[8px] leading-tight">UI Engineering</p>
                    </div>
                  </div>
                </div>

                <div className="hero-float-b hero-depth-sm absolute bottom-[13%] left-[-3%] z-20 rounded-2xl border border-blue-400/25 bg-white/90 px-3.5 py-2.5 shadow-xl backdrop-blur-xl dark:bg-[#0e1729]/90">
                  <div className="flex items-center gap-2">
                    <FaServer className="text-base text-blue-500 dark:text-blue-300" />
                    <div>
                      <p className="text-[10px] font-bold leading-tight">Node.js</p>
                      <p className="hero-faint text-[8px] leading-tight">Backend APIs</p>
                    </div>
                  </div>
                </div>

                <div className="hero-float hero-depth-sm absolute bottom-[10%] right-[-2%] z-20 rounded-2xl border border-emerald-400/25 bg-white/90 px-3.5 py-2.5 shadow-xl backdrop-blur-xl dark:bg-[#0d1c19]/90">
                  <div className="flex items-center gap-2">
                    <FaDatabase className="text-base text-emerald-500 dark:text-emerald-300" />
                    <div>
                      <p className="text-[10px] font-bold leading-tight">Databases</p>
                      <p className="hero-faint text-[8px] leading-tight">Mongo · SQL</p>
                    </div>
                  </div>
                </div>

                {/* particles */}
                <div className="hero-pulse absolute left-[46%] top-[3%] h-2.5 w-2.5 rounded-full bg-cyan-400 blur-[1px]" />
                <div className="hero-pulse absolute bottom-[3%] left-[42%] h-2 w-2 rounded-full bg-fuchsia-400 blur-[1px]" />
              </div>
            </div>

            {/* ---- terminal card (different visual style) ---- */}
            <div
              className="hero-rise hero-surface relative mt-5 overflow-hidden rounded-2xl"
              style={{ animationDelay: ".55s" }}
            >
              <div className="hero-scan" />

              <div className="hero-hairline flex items-center gap-2 border-b px-4 py-2.5">
                <FaTerminal className="hero-faint text-[11px]" />
                <span className="hero-faint font-mono text-[10px]">
                  rezaul@dev ~ %
                </span>
              </div>

              <div className="space-y-1 px-4 py-3.5 font-mono text-[10.5px] leading-relaxed sm:text-[11px]">
                <p className="hero-soft">
                  <span className="text-cyan-500 dark:text-cyan-400">$</span> whoami
                </p>
                <p className="hero-ink font-semibold">
                  rezaul karim · full-stack developer
                </p>

                <p className="hero-soft pt-1.5">
                  <span className="text-cyan-500 dark:text-cyan-400">$</span> ls ./shipped
                </p>
                <p className="text-emerald-600 dark:text-emerald-400">
                  equiprent&nbsp;&nbsp;helphive&nbsp;&nbsp;flatbill
                </p>

                <p className="hero-soft pt-1.5">
                  <span className="text-cyan-500 dark:text-cyan-400">$</span> cat stack.txt
                </p>
                <p className="hero-faint">
                  next.js · react · typescript · node · express
                </p>
                <p className="hero-faint">django · mongodb · postgresql</p>
              </div>
            </div>
          </div>
        </div>

        {/* ================= TECH MARQUEE ================= */}
        <div
          className="hero-rise hero-hairline hero-marquee-wrap relative mt-16 border-y py-4 sm:mt-20"
          style={{ animationDelay: ".6s" }}
        >
          <div
            className="flex overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
              WebkitMaskImage:
                "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
            }}
          >
            <div className="hero-marquee flex w-max items-center">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  aria-hidden={copy === 1}
                  className="flex shrink-0 items-center"
                >
                  {TECHNOLOGIES.map((t) => (
                    <span
                      key={`${copy}-${t}`}
                      className="hero-faint flex shrink-0 items-center gap-6 px-6 text-xs font-bold uppercase tracking-[0.18em] sm:text-sm"
                    >
                      {t}
                      <span className="h-1 w-1 rounded-full bg-cyan-400/70" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ================= BOTTOM STATEMENT ================= */}
        <div className="mt-12 flex flex-col gap-7 sm:mt-14 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="hero-faint text-[10px] font-bold tracking-[0.25em]">
              THE WAY I THINK
            </p>
            <p className="hero-ink mt-2 max-w-md text-base font-semibold leading-relaxed sm:text-lg">
              Think deeply. Build thoughtfully. Ship relentlessly.
              <span className="hero-soft font-normal"> Solve real problems.</span>
            </p>
          </div>

          <a
            href="#projects"
            className="group flex w-fit items-center gap-3 text-[11px] font-bold uppercase tracking-[0.15em] text-cyan-600 transition hover:text-cyan-500 dark:text-cyan-300 dark:hover:text-white"
          >
            Discover what I&apos;ve built
            <span className="grid h-9 w-9 place-items-center rounded-full border border-cyan-500/40 transition duration-300 group-hover:translate-x-1.5 group-hover:border-cyan-400 group-hover:bg-cyan-400 group-hover:text-slate-950">
              <FaArrowRight className="text-xs" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
