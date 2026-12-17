
import { useEffect, useRef, useState, type MouseEvent } from "react";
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
  FaGraduationCap,
  FaCreditCard,
  FaShieldHalved,
  FaFigma,
  FaReact,
} from "react-icons/fa6";
import photo from "../assets/me-0-480.webp";

const socialLinks = [
  { name: "GitHub", href: "https://github.com/rezasdsju", icon: FaGithub },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/rezasdsju",
    icon: FaLinkedin,
  },
  { name: "Email", href: "mailto:rezasdsju@gmail.com", icon: FaEnvelope },
];

const techStack = [
  "React", "Next.js", "TypeScript", "JavaScript",
  "Node.js", "Express.js", "Django", "MongoDB",
  "PostgreSQL", "Tailwind CSS", "Git", "REST API",
];

const projects = [
  {
    name: "EquipRent",
    type: "EQUIPMENT RENTAL PLATFORM",
    description: "Booking · Stripe Payments · Role-based Dashboards",
    status: "COMPLETED",
    color: "cyan",
    icon: FaCreditCard,
    href: "https://equiprent-client-rk.vercel.app/",
  },
  {
    name: "HelpHive",
    type: "COMMUNITY VOLUNTEERING PLATFORM",
    description: "Events · JWT Security · Ownership Validation",
    status: "COMPLETED",
    color: "violet",
    icon: FaShieldHalved,
    href: "https://helphive-community-indol.vercel.app/",
  },
  {
    name: "FlatBill",
    type: "BUILDING MANAGEMENT PLATFORM",
    description: "Service Charges · Payments · Tenant Management",
    status: "IN PROGRESS",
    color: "emerald",
    icon: FaDatabase,
    href: "https://flatbill-bd.vercel.app/",
  },
];

const styles = `
@keyframes b-enter {
  from { opacity:0; transform:translateY(24px); }
  to { opacity:1; transform:translateY(0); }
}
@keyframes b-float {
  0%,100% { transform:translate3d(0,0,0) rotate(-2deg); }
  50% { transform:translate3d(0,-13px,0) rotate(2deg); }
}
@keyframes b-float2 {
  0%,100% { transform:translate3d(0,0,0) rotate(2deg); }
  50% { transform:translate3d(0,12px,0) rotate(-2deg); }
}
@keyframes b-orbit {
  from { transform:rotate(0deg); }
  to { transform:rotate(360deg); }
}
@keyframes b-reverse {
  from { transform:rotate(360deg); }
  to { transform:rotate(0deg); }
}
@keyframes b-shine {
  to { background-position:200% center; }
}
@keyframes b-marquee {
  to { transform:translateX(-50%); }
}
@keyframes b-pulse {
  0%,100% { opacity:.4; box-shadow:0 0 0 0 rgba(52,211,153,.3); }
  50% { opacity:1; box-shadow:0 0 0 7px rgba(52,211,153,0); }
}
@keyframes b-blink {
  50% { opacity:0; }
}
@keyframes b-progress {
  from { width:0; }
  to { width:100%; }
}
@keyframes b-scan {
  from { transform:translateY(-100%); }
  to { transform:translateY(400%); }
}
@keyframes b-grid {
  to { background-position:60px 60px; }
}
@keyframes b-glow {
  0%,100% { opacity:.3; transform:scale(.9); }
  50% { opacity:.8; transform:scale(1.12); }
}
@keyframes b-text {
  from { opacity:0; filter:blur(8px); transform:translateY(10px); }
  to { opacity:1; filter:blur(0); transform:translateY(0); }
}

.b-enter { animation:b-enter .7s cubic-bezier(.2,.8,.2,1) both; }
.b-d1 { animation-delay:.1s; }
.b-d2 { animation-delay:.2s; }
.b-d3 { animation-delay:.3s; }
.b-d4 { animation-delay:.4s; }
.b-float { animation:b-float 6s ease-in-out infinite; }
.b-float2 { animation:b-float2 7s ease-in-out infinite; }
.b-orbit { animation:b-orbit 25s linear infinite; }
.b-reverse { animation:b-reverse 32s linear infinite; }
.b-marquee { animation:b-marquee 32s linear infinite; }
.b-shine {
  background-size:200% auto;
  animation:b-shine 5s linear infinite;
}
.b-pulse { animation:b-pulse 2s ease-in-out infinite; }
.b-text { animation:b-text .45s ease both; }
.b-grid {
  background-image:linear-gradient(rgba(148,163,184,.06) 1px,transparent 1px),
  linear-gradient(90deg,rgba(148,163,184,.06) 1px,transparent 1px);
  background-size:60px 60px;
  animation:b-grid 25s linear infinite;
}
.b-glass {
  background:linear-gradient(145deg,rgba(30,41,59,.8),rgba(15,23,42,.64));
  border:1px solid rgba(148,163,184,.16);
  backdrop-filter:blur(20px);
  box-shadow:0 25px 70px rgba(0,0,0,.25),inset 0 1px rgba(255,255,255,.06);
}
.b-3d {
  transform-style:preserve-3d;
  transition:transform .18s ease-out;
}
.b-depth { transform:translateZ(35px); }
.b-tag { transform:translateZ(70px); }
.b-project { transition:all .3s ease; }
.b-project:hover {
  transform:translateY(-5px);
  border-color:rgba(103,232,249,.4);
  background:rgba(34,211,238,.07);
}
.b-link { transition:all .25s ease; }
.b-link:hover {
  transform:translateY(-4px);
  color:#67e8f9;
  border-color:rgba(103,232,249,.5);
}
.b-button { transition:all .25s ease; }
.b-button:hover { transform:translateY(-3px); }
.b-button:focus-visible,.b-project:focus-visible,.b-link:focus-visible {
  outline:2px solid #67e8f9;
  outline-offset:4px;
}
.b-scanline {
  animation:b-scan 4s linear infinite;
}
.b-marquee:hover { animation-play-state:paused; }

@media(max-width:640px) {
  .b-mobile-card { max-width:calc(100% - 10px); }
  .b-orbit { animation-duration:35s; }
}
@media(prefers-reduced-motion:reduce) {
  .b-enter,.b-float,.b-float2,.b-orbit,.b-reverse,
  .b-marquee,.b-shine,.b-pulse,.b-grid,.b-text,.b-scanline {
    animation:none !important;
  }
  .b-3d { transition:none; }
  .b-button,.b-project,.b-link { transition:none; }
}
`;

export default function Banner() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [role, setRole] = useState(0);
  const [projectIndex, setProjectIndex] = useState(0);

  const roles = [
    "Full-Stack Web Developer",
    "Frontend Developer",
    "Backend Developer",
    "Figma-to-Responsive UI Specialist",
  ];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setRole((v) => (v + 1) % roles.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setProjectIndex((v) => (v + 1) % projects.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, []);

  const moveScene = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const scene = sceneRef.current;
    if (!scene) return;

    const rect = scene.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    scene.style.transform =
      `rotateX(${-y * 10}deg) rotateY(${x * 12}deg)`;
  };

  const resetScene = () => {
    if (sceneRef.current) {
      sceneRef.current.style.transform = "rotateX(0deg) rotateY(0deg)";
    }
  };

  return (
    <section
      id="home"
      aria-labelledby="banner-heading"
      className="relative isolate overflow-hidden bg-[#070914] text-white"
    >
      <style>{styles}</style>

      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="b-grid absolute inset-0 opacity-70" />

        <div className="absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-indigo-600/20 blur-[140px]" />

        <div className="absolute -right-40 top-[15%] h-[550px] w-[550px] rounded-full bg-cyan-500/15 blur-[150px]" />

        <div className="absolute bottom-[-250px] left-[30%] h-[500px] w-[500px] rounded-full bg-fuchsia-600/10 blur-[150px]" />

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />
      </div>

      <div className="mx-auto max-w-[1500px] px-5 pb-12 pt-28 sm:px-8 lg:px-12 lg:pt-32">

        {/* TOP LABEL */}
        <div className="b-enter flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-sm font-black tracking-[.25em] text-cyan-300">
              RK<span className="text-white">.</span>
            </span>
            <span className="h-4 w-px bg-white/20" />
            <span className="text-[10px] font-semibold tracking-[.22em] text-slate-500">
              PERSONAL DEVELOPER PORTFOLIO
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[.06] px-4 py-2">
            <span className="b-pulse h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-[10px] font-bold tracking-wider text-emerald-300">
              OPEN TO OPPORTUNITIES
            </span>
          </div>
        </div>

        {/* HERO GRID */}
        <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-[1.04fr_.96fr] lg:gap-8">

          {/* LEFT CONTENT */}
          <div className="relative z-10 min-w-0">

            <div className="b-enter b-d1 flex items-center gap-3">
              <img
                src={photo}
                alt="Rezaul Karim Rifat"
                className="h-11 w-11 rounded-full border-2 border-cyan-400/50 object-cover object-top"
              />

              <div>
                <p className="text-sm font-bold text-white">
                  Rezaul Karim Rifat
                </p>
                <p className="text-[11px] text-slate-500">
                  Software Developer · Dhaka, Bangladesh
                </p>
              </div>
            </div>

            {/* MAIN HEADLINE */}
            <div className="b-enter b-d2 mt-9">
              <p className="mb-3 text-xs font-bold uppercase tracking-[.3em] text-cyan-300">
                I AM A
              </p>

              <h1
                id="banner-heading"
                className="text-[clamp(3rem,7.4vw,7rem)] font-black leading-[.95] tracking-[-.075em]"
              >
                FULL-STACK
                <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                  DEVELOPER<span className="text-cyan-300">.</span>
                </span>
              </h1>
            </div>

            {/* ANIMATED ROLE */}
            <div className="b-enter b-d3 mt-6 flex min-h-8 flex-wrap items-center gap-3">
              <span className="h-[2px] w-8 bg-cyan-400" />
              <p className="text-sm font-semibold text-cyan-300 sm:text-base">
                <span key={role} className="b-text inline-block">
                  {roles[role]}
                </span>
                <span className="ml-1 animate-pulse">_</span>
              </p>
            </div>

            {/* REAL DESCRIPTION */}
            <p className="b-enter b-d3 mt-5 max-w-xl text-sm leading-8 text-slate-400 sm:text-base lg:text-lg">
              I build complete web applications — from pixel-perfect,
              responsive interfaces to secure backend APIs and database
              integration. I enjoy turning complex requirements into
              functional, user-friendly products.
            </p>

            {/* SPECIAL VALUE PROPOSITION */}
            <div className="b-enter b-d4 mt-7 flex max-w-xl flex-wrap gap-2">
              <span className="rounded-lg border border-cyan-400/20 bg-cyan-400/[.07] px-3 py-2 text-[11px] font-semibold text-cyan-200">
                <FaFigma className="mr-2 inline" />
                Figma to Responsive UI
              </span>
              <span className="rounded-lg border border-violet-400/20 bg-violet-400/[.07] px-3 py-2 text-[11px] font-semibold text-violet-200">
                <FaCode className="mr-2 inline" />
                Full-Stack Development
              </span>
              <span className="rounded-lg border border-emerald-400/20 bg-emerald-400/[.07] px-3 py-2 text-[11px] font-semibold text-emerald-200">
                <FaDatabase className="mr-2 inline" />
                API & Database Integration
              </span>
            </div>

            {/* CTA */}
            <div className="b-enter b-d4 mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="b-button group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-4 text-xs font-black tracking-wide text-slate-950 shadow-[0_10px_40px_rgba(34,211,238,.2)]"
              >
                EXPLORE MY PROJECTS
                <FaArrowRight className="transition group-hover:translate-x-1" />
              </a>

              <a
                href="/resume.pdf"
                download
                className="b-button inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/[.04] px-6 py-4 text-xs font-bold tracking-wide text-white hover:border-cyan-300/50"
              >
                <FaDownload className="text-cyan-300" />
                DOWNLOAD RESUME
              </a>
            </div>

            {/* SOCIALS */}
            <div className="b-enter b-d4 mt-7 flex items-center gap-3">
              <span className="mr-1 text-[9px] font-bold tracking-[.2em] text-slate-600">
                FIND ME
              </span>

              {socialLinks.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="b-link grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[.04] text-base text-slate-400"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT: INTERACTIVE DEVELOPER SHOWCASE */}
          <div className="relative mx-auto w-full max-w-[620px]">

            <div className="absolute inset-[12%] rounded-full bg-cyan-400/10 blur-[100px]" />

            <div
              className="relative aspect-square w-full"
              onMouseMove={moveScene}
              onMouseLeave={resetScene}
            >
              <div
                ref={sceneRef}
                className="b-3d absolute inset-0"
              >

                {/* ORBITAL RINGS */}
                <div className="b-orbit absolute inset-[5%] rounded-full border border-dashed border-cyan-400/20">
                  <span className="absolute left-[17%] top-[12%] h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_20px_#67e8f9]" />
                  <span className="absolute bottom-[15%] right-[8%] h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_20px_#a78bfa]" />
                </div>

                <div className="b-reverse absolute inset-[14%] rounded-full border border-blue-400/15">
                  <span className="absolute right-[7%] top-[23%] h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_20px_#60a5fa]" />
                </div>

                {/* MAIN PROFILE CARD */}
                <div className="b-float absolute left-1/2 top-1/2 z-10 w-[69%] -translate-x-1/2 -translate-y-1/2">
                  <div className="b-glass b-depth rounded-[28px] p-4 sm:p-5">

                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <div className="flex gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-red-400" />
                        <span className="h-2 w-2 rounded-full bg-yellow-400" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      </div>
                      <span className="text-[8px] font-bold tracking-[.2em] text-slate-500">
                        DEVELOPER.ID
                      </span>
                    </div>

                    <div className="py-4 text-center">
                      <div className="relative mx-auto mb-3 w-fit">
                        <div className="absolute -inset-3 rounded-full bg-gradient-to-r from-cyan-400/40 to-violet-500/40 blur-xl" />
                        <img
                          src={photo}
                          alt="Rezaul Karim"
                          className="relative h-24 w-24 rounded-full border-[3px] border-cyan-300/70 object-cover object-top sm:h-32 sm:w-32"
                        />
                        <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-[3px] border-[#101827] bg-emerald-400" />
                      </div>

                      <h2 className="text-base font-extrabold sm:text-lg">
                        Rezaul Karim Rifat
                      </h2>
                      <p className="mt-1 text-[10px] text-cyan-300">
                        Full-Stack Web Developer
                      </p>
                    </div>

                    {/* CODE-STYLE MESSAGES */}
                    <div className="space-y-2 rounded-xl border border-white/[.07] bg-black/20 p-3 font-mono text-[9px] sm:text-[10px]">
                      <p className="text-slate-500">
                        <span className="text-violet-400">const</span> developer =
                        {" {"}
                      </p>
                      <p className="pl-3 text-slate-300">
                        name: <span className="text-emerald-300">"Rezaul Karim"</span>,
                      </p>
                      <p className="pl-3 text-slate-300">
                        focus: <span className="text-emerald-300">"Full-Stack"</span>,
                      </p>
                      <p className="pl-3 text-slate-300">
                        mindset: <span className="text-emerald-300">"Problem Solver"</span>,
                      </p>
                      <p className="pl-3 text-slate-300">
                        status: <span className="text-cyan-300">"Open to Work"</span>
                      </p>
                      <p className="text-slate-500">{"};"}</p>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-[8px] font-bold tracking-widest text-slate-500">
                        ENGINEERED TO BUILD
                      </span>
                      <span className="text-[10px] font-black text-cyan-300">
                        RK.
                      </span>
                    </div>
                  </div>
                </div>

                {/* FLOATING MESSAGE: FIGMA */}
                <div className="b-float2 b-tag absolute left-[-1%] top-[14%] z-20 rounded-2xl border border-fuchsia-400/25 bg-[#1b142b]/95 p-3 shadow-xl backdrop-blur-xl sm:left-0">
                  <div className="flex items-center gap-2">
                    <FaFigma className="text-xl text-fuchsia-300" />
                    <div>
                      <p className="text-[10px] font-bold">Figma → UI</p>
                      <p className="text-[8px] text-slate-400">
                        Design to Code
                      </p>
                    </div>
                  </div>
                </div>

                {/* FLOATING MESSAGE: REACT */}
                <div className="b-float b-tag absolute right-[-1%] top-[19%] z-20 rounded-2xl border border-cyan-400/25 bg-[#10202e]/95 p-3 shadow-xl backdrop-blur-xl">
                  <div className="flex items-center gap-2">
                    <FaReact className="text-xl text-cyan-300" />
                    <div>
                      <p className="text-[10px] font-bold">React / Next.js</p>
                      <p className="text-[8px] text-slate-400">
                        Frontend
                      </p>
                    </div>
                  </div>
                </div>

                {/* FLOATING MESSAGE: BACKEND */}
                <div className="b-float2 b-tag absolute bottom-[17%] left-[-2%] z-20 rounded-2xl border border-blue-400/25 bg-[#111c34]/95 p-3 shadow-xl backdrop-blur-xl">
                  <div className="flex items-center gap-2">
                    <FaServer className="text-xl text-blue-300" />
                    <div>
                      <p className="text-[10px] font-bold">Node.js / Django</p>
                      <p className="text-[8px] text-slate-400">
                        Backend APIs
                      </p>
                    </div>
                  </div>
                </div>

                {/* FLOATING MESSAGE: DATABASE */}
                <div className="b-float b-tag absolute bottom-[13%] right-[-1%] z-20 rounded-2xl border border-emerald-400/25 bg-[#10241f]/95 p-3 shadow-xl backdrop-blur-xl">
                  <div className="flex items-center gap-2">
                    <FaDatabase className="text-xl text-emerald-300" />
                    <div>
                      <p className="text-[10px] font-bold">MongoDB / SQL</p>
                      <p className="text-[8px] text-slate-400">
                        Data Layer
                      </p>
                    </div>
                  </div>
                </div>

                {/* ORBIT DECORATION */}
                <div className="b-glow absolute left-[47%] top-[5%] h-3 w-3 rounded-full bg-cyan-300 blur-[2px]" />
                <div className="b-glow absolute bottom-[5%] left-[47%] h-2 w-2 rounded-full bg-violet-400 blur-[2px]" />
              </div>
            </div>

            {/* FLOATING MINI MESSAGE */}
            <div className="b-float2 b-mobile-card relative z-20 mx-auto -mt-1 max-w-[430px] rounded-xl border border-white/10 bg-[#111827]/90 p-4 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-cyan-400/10 text-cyan-300">
                  <FaGraduationCap />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-slate-200">
                    BSc · Statistics & Data Science
                  </p>
                  <p className="mt-1 text-[9px] text-slate-500">
                    Jahangirnagar University · 2022–2026
                  </p>
                </div>
                <span className="ml-auto text-[9px] font-bold text-cyan-300">
                  JU
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* PROJECT SHOWCASE */}
        <div id="projects" className="mt-24 scroll-mt-20 border-t border-white/10 pt-10 lg:mt-28">

          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold tracking-[.25em] text-cyan-300">
                PROOF OF WORK
              </p>
              <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                Things I've actually built<span className="text-cyan-300">.</span>
              </h2>
              <p className="mt-2 text-xs text-slate-500">
                Real applications. Real features. Hands-on development.
              </p>
            </div>

            <span className="rounded-full border border-white/10 px-3 py-2 text-[9px] font-bold tracking-widest text-slate-400">
              02 COMPLETED · 01 IN PROGRESS
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {projects.map((project, i) => {
              const Icon = project.icon;
              const active = projectIndex === i;

              return (
                <a
                  key={project.name}
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`b-project group relative overflow-hidden rounded-2xl border bg-white/[.025] p-5 ${
                    active
                      ? "border-cyan-400/40"
                      : "border-white/[.08]"
                  }`}
                >
                  <div className="absolute right-[-25px] top-[-30px] h-28 w-28 rounded-full bg-cyan-400/[.06] blur-2xl transition group-hover:bg-cyan-400/20" />

                  <div className="relative flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-cyan-400/20 bg-cyan-400/[.08] text-lg text-cyan-300">
                      <Icon />
                    </span>
                    <span className={`rounded-full px-2.5 py-1 text-[8px] font-bold tracking-wider ${
                      project.status === "COMPLETED"
                        ? "bg-emerald-400/10 text-emerald-300"
                        : "bg-amber-400/10 text-amber-300"
                    }`}>
                      {project.status}
                    </span>
                  </div>

                  <div className="relative mt-6">
                    <p className="text-[9px] font-bold tracking-[.16em] text-slate-500">
                      {project.type}
                    </p>
                    <h3 className="mt-2 text-xl font-black">
                      {project.name}
                    </h3>
                    <p className="mt-2 min-h-10 text-xs leading-6 text-slate-400">
                      {project.description}
                    </p>
                  </div>

                  <div className="relative mt-5 flex items-center justify-between border-t border-white/[.08] pt-4">
                    <span className="text-[9px] font-bold tracking-wider text-cyan-300">
                      VIEW LIVE PROJECT
                    </span>
                    <FaArrowUpRightFromSquare className="text-xs text-slate-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-300" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* CAPABILITIES */}
        <div className="mt-20 grid gap-6 border-t border-white/10 pt-10 md:grid-cols-3">
          {[
            {
              title: "Pixel-perfect UI",
              description:
                "Translate design concepts and Figma layouts into responsive interfaces.",
              icon: FaFigma,
            },
            {
              title: "Complete Applications",
              description:
                "Connect frontend, backend, authentication, APIs and database systems.",
              icon: FaCode,
            },
            {
              title: "Problem Solving",
              description:
                "Debug, troubleshoot and take ownership of features from start to finish.",
              icon: FaDatabase,
            },
          ].map(({ title, description, icon: Icon }, i) => (
            <div key={title} className="flex gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-cyan-400/20 bg-cyan-400/[.07] text-cyan-300">
                <Icon />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">{title}</h3>
                <p className="mt-2 text-xs leading-6 text-slate-500">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* FINAL RECRUITER MESSAGE */}
        <div className="relative mt-20 overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-r from-cyan-500/[.09] via-blue-500/[.06] to-violet-500/[.09] p-6 sm:p-9">
          <div className="absolute right-[-50px] top-[-90px] h-64 w-64 rounded-full bg-cyan-400/10 blur-[90px]" />

          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[10px] font-bold tracking-[.25em] text-cyan-300">
                WHAT'S NEXT?
              </p>
              <h2 className="mt-3 max-w-2xl text-2xl font-black leading-tight sm:text-3xl">
                Looking for a developer who can own a feature from UI to API?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
                I'm actively looking for Junior Software Engineer and
                Full-Stack Developer opportunities where I can contribute,
                learn and build meaningful products.
              </p>
            </div>

            <a
              href="mailto:rezasdsju@gmail.com"
              className="b-button group flex shrink-0 items-center justify-center gap-3 rounded-xl bg-cyan-300 px-6 py-4 text-xs font-black text-slate-950"
            >
              LET'S CONNECT
              <FaArrowRight className="transition group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* TECHNOLOGY MARQUEE */}
        <div className="mt-16 overflow-hidden border-y border-white/[.08] py-5">
          <div className="b-marquee flex w-max items-center">
            {[...techStack, ...techStack].map((tech, i) => (
              <span
                key={`${tech}-${i}`}
                className="flex items-center gap-6 px-6 text-xs font-bold tracking-wider text-slate-500 sm:text-sm"
              >
                {tech}
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/60" />
              </span>
            ))}
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="text-[10px] text-slate-600">
            © {new Date().getFullYear()} Rezaul Karim Rifat. Built with purpose.
          </p>
          <p className="text-[10px] font-bold tracking-[.2em] text-slate-600">
            DESIGN · DEVELOP · DELIVER
          </p>
        </div>
      </div>
    </section>
  );
}
