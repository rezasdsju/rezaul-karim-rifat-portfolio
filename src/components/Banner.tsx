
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
} from "react-icons/fa6";
import photo from "../assets/me-0-480.webp";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/rezasdsju",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/rezaul-karim-rifat-developer",
    icon: FaLinkedin,
  },
  {
    label: "Email",
    href: "mailto:rezasdsju@gmail.com",
    icon: FaEnvelope,
  },
];

const technologies = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express",
  "Django",
  "MongoDB",
  "PostgreSQL",
  "Tailwind",
];

const capabilities = [
  {
    number: "01",
    title: "Frontend Engineering",
    subtitle: "Interfaces that feel as good as they work.",
    stack: "React · Next.js · TypeScript",
    icon: FaCode,
  },
  {
    number: "02",
    title: "Backend Engineering",
    subtitle: "Reliable APIs and secure application logic.",
    stack: "Node.js · Express · Django",
    icon: FaServer,
  },
  {
    number: "03",
    title: "Database & Systems",
    subtitle: "Structured data and end-to-end solutions.",
    stack: "MongoDB · PostgreSQL",
    icon: FaDatabase,
  },
];

const css = `
@keyframes hero-enter {
  from { opacity: 0; transform: translateY(35px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes hero-float {
  0%, 100% { transform: translateY(0) rotate(-2deg); }
  50% { transform: translateY(-15px) rotate(2deg); }
}
@keyframes hero-float-reverse {
  0%, 100% { transform: translateY(0) rotate(2deg); }
  50% { transform: translateY(13px) rotate(-2deg); }
}
@keyframes hero-orbit {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@keyframes hero-pulse {
  0%, 100% { opacity: .35; transform: scale(.92); }
  50% { opacity: .8; transform: scale(1.08); }
}
@keyframes hero-shine {
  to { background-position: 200% center; }
}
@keyframes hero-scroll {
  0% { transform: translateY(-100%); }
  100% { transform: translateY(250%); }
}
@keyframes hero-blink {
  50% { opacity: 0; }
}
@keyframes hero-grid {
  from { background-position: 0 0; }
  to { background-position: 48px 48px; }
}
@keyframes hero-reveal {
  from { opacity: 0; filter: blur(8px); transform: translateY(12px); }
  to { opacity: 1; filter: blur(0); transform: translateY(0); }
}
.hero-enter { animation: hero-enter .8s cubic-bezier(.2,.8,.2,1) both; }
.hero-delay-1 { animation-delay: .12s; }
.hero-delay-2 { animation-delay: .24s; }
.hero-delay-3 { animation-delay: .36s; }
.hero-delay-4 { animation-delay: .48s; }
.hero-float { animation: hero-float 6s ease-in-out infinite; }
.hero-float-reverse { animation: hero-float-reverse 7s ease-in-out infinite; }
.hero-shine {
  background-size: 200% auto;
  animation: hero-shine 5s linear infinite;
}
.hero-grid {
  background-image: linear-gradient(rgba(148,163,184,.055) 1px, transparent 1px),
    linear-gradient(90deg, rgba(148,163,184,.055) 1px, transparent 1px);
  background-size: 48px 48px;
  animation: hero-grid 20s linear infinite;
}
.hero-orbit { animation: hero-orbit 24s linear infinite; }
.hero-orbit-reverse { animation: hero-orbit 30s linear infinite reverse; }
.hero-scroll-line { animation: hero-scroll 1.8s ease-in-out infinite; }
.hero-reveal { animation: hero-reveal .45s ease both; }

.hero-scene {
  perspective: 1100px;
  transform-style: preserve-3d;
}
.hero-tilt {
  transform-style: preserve-3d;
  transition: transform .18s ease-out;
}
.hero-glass {
  background: linear-gradient(145deg, rgba(30,41,59,.78), rgba(15,23,42,.55));
  border: 1px solid rgba(148,163,184,.18);
  backdrop-filter: blur(18px);
  box-shadow: 0 30px 90px rgba(0,0,0,.35), inset 0 1px rgba(255,255,255,.07);
}
.hero-card-depth { transform: translateZ(55px); }
.hero-tag-depth { transform: translateZ(85px); }

.hero-button {
  position: relative;
  overflow: hidden;
  isolation: isolate;
}
.hero-button::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(110deg, transparent 25%, rgba(255,255,255,.22), transparent 75%);
  transform: translateX(-120%);
  transition: transform .65s ease;
}
.hero-button:hover::before { transform: translateX(120%); }

.hero-social { transition: all .25s ease; }
.hero-social:hover { transform: translateY(-5px); color: #67e8f9; border-color: rgba(103,232,249,.5); }

@media (prefers-reduced-motion: reduce) {
  .hero-enter, .hero-float, .hero-float-reverse, .hero-shine,
  .hero-grid, .hero-orbit, .hero-orbit-reverse, .hero-scroll-line,
  .hero-reveal {
    animation: none !important;
  }
  .hero-tilt { transition: none; }
  .hero-button::before { transition: none; }
}
`;

export default function Banner() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [role, setRole] = useState(0);

  const roles = [
    "Full-Stack Developer",
    "Frontend Engineer",
    "Backend Developer",
    "Problem Solver",
  ];

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) return;

    const interval = window.setInterval(() => {
      setRole((current) => (current + 1) % roles.length);
    }, 2800);

    return () => window.clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    const scene = sceneRef.current;
    if (!scene) return;

    const rect = scene.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    scene.style.transform = `
      rotateX(${(0.5 - y) * 9}deg)
      rotateY(${(x - 0.5) * 12}deg)
    `;
  };

  const resetMouse = () => {
    if (sceneRef.current) {
      sceneRef.current.style.transform = "rotateX(0deg) rotateY(0deg)";
    }
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate min-h-screen overflow-hidden bg-[#070914] text-white"
    >
      <style>{css}</style>

      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="hero-grid absolute inset-0 opacity-70" />

        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-indigo-600/15 blur-[130px]" />

        <div className="absolute -right-40 top-[15%] h-[600px] w-[600px] rounded-full bg-cyan-500/10 blur-[150px]" />

        <div className="absolute bottom-[-250px] left-[35%] h-[500px] w-[500px] rounded-full bg-fuchsia-600/10 blur-[150px]" />

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
      </div>

      {/* Main hero */}
      <div className="mx-auto flex min-h-screen max-w-[1440px] flex-col justify-center px-5 pb-12 pt-28 sm:px-8 lg:px-12 lg:pt-24">

        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_.92fr] lg:gap-4 xl:gap-12">

          {/* LEFT: Personal identity */}
          <div className="relative z-10 min-w-0">

            {/* Availability */}
            <div className="hero-enter hero-delay-1 mb-8 inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] py-2 pl-2.5 pr-4 backdrop-blur">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="text-xs font-semibold tracking-wide text-emerald-300 sm:text-sm">
                OPEN TO SOFTWARE ENGINEERING OPPORTUNITIES
              </span>
            </div>

            {/* Introduction */}
            <p className="hero-enter hero-delay-1 mb-3 text-sm font-semibold uppercase tracking-[.3em] text-slate-400">
              Hello, I'm Rezaul Karim
            </p>

            {/* Name */}
            <h1
              id="hero-heading"
              className="hero-enter hero-delay-2 text-[clamp(3.8rem,10vw,8.5rem)] font-black leading-[.88] tracking-[-.075em]"
            >
              <span className="block">I BUILD</span>

              <span className="hero-shine mt-2 block bg-gradient-to-r from-cyan-300 via-blue-400 to-fuchsia-400 bg-clip-text text-transparent">
                DIGITAL
              </span>

              <span className="block">THINGS<span className="text-cyan-300">.</span></span>
            </h1>

            {/* Animated role */}
            <div className="hero-enter hero-delay-3 mt-8 flex min-h-9 items-center gap-3">
              <span className="h-px w-8 bg-cyan-400" />

              <p className="text-base font-semibold text-cyan-300 sm:text-xl">
                <span key={role} className="hero-reveal inline-block">
                  {roles[role]}
                </span>
                <span
                  className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-cyan-300 align-middle"
                  aria-hidden="true"
                />
              </p>
            </div>

            {/* Description */}
            <p className="hero-enter hero-delay-3 mt-5 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              From pixel-perfect interfaces to secure backend systems —
              I build complete web applications that solve real problems.
              Turning ideas into functional, scalable digital products.
            </p>

            {/* Education / location */}
            <div className="hero-enter hero-delay-3 mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500 sm:text-sm">
              <span className="flex items-center gap-2">
                <FaLocationDot className="text-cyan-400" />
                Dhaka, Bangladesh
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:block" />
              <span>Statistics & Data Science</span>
              <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:block" />
              <span>Jahangirnagar University</span>
            </div>

            {/* Actions */}
            <div className="hero-enter hero-delay-4 mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="hero-button group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-4 text-sm font-bold text-slate-950 shadow-[0_10px_40px_rgba(34,211,238,.2)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_50px_rgba(34,211,238,.35)]"
              >
                EXPLORE MY WORK
                <FaArrowRight className="transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="/resume.pdf"
                download
                className="group inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-4 text-sm font-bold text-white backdrop-blur transition hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-cyan-300/10"
              >
                DOWNLOAD CV
                <FaDownload className="text-cyan-300 transition-transform group-hover:translate-y-1" />
              </a>
            </div>

            {/* Socials */}
            <div className="hero-enter hero-delay-4 mt-9 flex items-center gap-3">
              <span className="mr-2 text-[10px] font-bold tracking-[.25em] text-slate-600">
                CONNECT
              </span>

              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="hero-social grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.035] text-lg text-slate-400"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT: Interactive 3D developer scene */}
          <div className="relative mx-auto w-full max-w-[590px]">

            {/* Ambient glow */}
            <div className="absolute left-1/2 top-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[90px]" />

            {/* Orbital rings */}
            <div className="hero-scene relative mx-auto aspect-square w-full max-w-[550px]">
              <div
                ref={sceneRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={resetMouse}
                className="hero-tilt absolute inset-0"
              >

                {/* Orbit 1 */}
                <div className="hero-orbit absolute inset-[5%] rounded-full border border-dashed border-cyan-400/20">
                  <span className="absolute left-[17%] top-[10%] h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_20px_#67e8f9]" />
                  <span className="absolute bottom-[12%] right-[8%] h-2 w-2 rounded-full bg-fuchsia-400 shadow-[0_0_20px_#e879f9]" />
                </div>

                {/* Orbit 2 */}
                <div className="hero-orbit-reverse absolute inset-[16%] rounded-full border border-blue-400/15">
                  <span className="absolute right-[7%] top-[25%] h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_20px_#60a5fa]" />
                </div>

                {/* Main glass profile card */}
                <div className="hero-float absolute left-1/2 top-1/2 z-10 w-[68%] -translate-x-1/2 -translate-y-1/2">
                  <div className="hero-glass relative overflow-hidden rounded-[30px] p-4 sm:p-6">

                    {/* Card top */}
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-red-400" />
                        <span className="h-2 w-2 rounded-full bg-yellow-400" />
                        <span className="h-2 w-2 rounded-full bg-green-400" />
                      </div>
                      <span className="text-[9px] font-bold tracking-[.2em] text-slate-500">
                        DEVELOPER PROFILE
                      </span>
                    </div>

                    {/* Profile image */}
                    <div className="relative mx-auto mb-5 w-fit">
                      <div className="absolute -inset-3 animate-pulse rounded-full bg-gradient-to-r from-cyan-400/30 to-fuchsia-500/30 blur-xl" />
                      <div className="relative rounded-full bg-gradient-to-br from-cyan-300 via-blue-500 to-fuchsia-500 p-[3px]">
                        <img
                          src={photo}
                          alt="Rezaul Karim Rifat"
                          className="h-28 w-28 rounded-full border-4 border-[#111827] object-cover object-top sm:h-36 sm:w-36"
                        />
                      </div>
                      <span className="absolute bottom-1 right-1 h-5 w-5 rounded-full border-[3px] border-[#111827] bg-emerald-400" />
                    </div>

                    {/* Profile details */}
                    <div className="text-center">
                      <h2 className="text-lg font-extrabold tracking-tight sm:text-xl">
                        Rezaul Karim Rifat
                      </h2>
                      <p className="mt-1 text-xs text-slate-400">
                        Full-Stack Web Developer
                      </p>
                    </div>

                    {/* Capabilities */}
                    <div className="mt-6 space-y-2.5">
                      {capabilities.map(({ number, title, icon: Icon }) => (
                        <div
                          key={number}
                          className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.035] p-3 transition hover:border-cyan-400/30 hover:bg-cyan-400/[0.05]"
                        >
                          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-cyan-400/10 text-cyan-300">
                            <Icon />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-bold text-slate-200">
                              {title}
                            </p>
                            <p className="mt-1 text-[9px] text-slate-500">
                              {number} / ENGINEERING
                            </p>
                          </div>
                          <FaArrowUpRightFromSquare className="text-[10px] text-slate-600" />
                        </div>
                      ))}
                    </div>

                    {/* Bottom label */}
                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="text-[9px] font-bold tracking-[.18em] text-slate-500">
                        BUILT WITH PURPOSE
                      </span>
                      <span className="text-[10px] font-bold text-cyan-300">
                        RK<span className="text-white">.</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating technology badges */}
                <div className="hero-float-reverse hero-tag-depth absolute left-[-1%] top-[19%] z-20 rounded-2xl border border-cyan-300/20 bg-[#101b2c]/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:left-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-black text-cyan-300">TS</span>
                    <div>
                      <p className="text-xs font-bold">TypeScript</p>
                      <p className="text-[9px] text-slate-500">Type safe</p>
                    </div>
                  </div>
                </div>

                <div className="hero-float hero-tag-depth absolute right-[-2%] top-[25%] z-20 rounded-2xl border border-fuchsia-400/20 bg-[#1b1429]/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:right-[-1%]">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-black text-fuchsia-300">⚛</span>
                    <div>
                      <p className="text-xs font-bold">React</p>
                      <p className="text-[9px] text-slate-500">UI Engineering</p>
                    </div>
                  </div>
                </div>

                <div className="hero-float-reverse hero-tag-depth absolute bottom-[15%] left-[-1%] z-20 rounded-2xl border border-blue-400/20 bg-[#101a31]/90 px-4 py-3 shadow-xl backdrop-blur-xl">
                  <div className="flex items-center gap-2">
                    <FaServer className="text-xl text-blue-300" />
                    <div>
                      <p className="text-xs font-bold">Node.js</p>
                      <p className="text-[9px] text-slate-500">Backend APIs</p>
                    </div>
                  </div>
                </div>

                <div className="hero-float hero-tag-depth absolute bottom-[12%] right-[-1%] z-20 rounded-2xl border border-emerald-400/20 bg-[#10231f]/90 px-4 py-3 shadow-xl backdrop-blur-xl">
                  <div className="flex items-center gap-2">
                    <FaDatabase className="text-xl text-emerald-300" />
                    <div>
                      <p className="text-xs font-bold">Databases</p>
                      <p className="text-[9px] text-slate-500">MongoDB · SQL</p>
                    </div>
                  </div>
                </div>

                {/* Decorative center particles */}
                <div className="hero-pulse absolute left-[48%] top-[5%] h-3 w-3 rounded-full bg-cyan-300 blur-[1px]" />
                <div className="hero-pulse absolute bottom-[5%] left-[45%] h-2 w-2 rounded-full bg-fuchsia-400 blur-[1px]" />
              </div>
            </div>

            {/* Technology stack */}
            <div className="relative z-20 mx-auto -mt-1 max-w-[490px] rounded-2xl border border-white/10 bg-white/[0.035] p-4 backdrop-blur-xl sm:p-5">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-[10px] font-bold tracking-[.2em] text-slate-400">
                  MY TECHNOLOGY STACK
                </p>
                <span className="text-[10px] text-cyan-300">FULL-STACK</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.045] px-3 py-2 text-[10px] font-semibold text-slate-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom statement */}
        <div className="mt-16 border-t border-white/[0.08] pt-6 sm:mt-20">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10px] font-bold tracking-[.25em] text-slate-500">
                THE WAY I THINK
              </p>
              <p className="mt-2 text-sm font-medium text-slate-300 sm:text-base">
                Think deeply. Build thoughtfully. Solve real problems.
              </p>
            </div>

            <a
              href="#projects"
              className="group flex w-fit items-center gap-3 text-xs font-bold tracking-[.15em] text-cyan-300 transition hover:text-white"
            >
              DISCOVER WHAT I'VE BUILT
              <span className="grid h-9 w-9 place-items-center rounded-full border border-cyan-300/30 transition group-hover:translate-x-1 group-hover:bg-cyan-300 group-hover:text-slate-950">
                <FaArrowRight />
              </span>
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-12 flex items-center justify-center gap-3 text-[9px] font-bold tracking-[.3em] text-slate-600">
          <span>SCROLL TO EXPLORE</span>
          <span className="relative h-8 w-[1px] overflow-hidden bg-white/10">
            <span className="hero-scroll-line absolute left-0 top-0 h-3 w-full bg-cyan-300" />
          </span>
        </div>
      </div>
    </section>
  );
}
