import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { FaArrowRight, FaDownload, FaGithub, FaLinkedin } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import photo from "../assets/me-0-480.webp";

const links = [
  { label: "GitHub", href: "https://github.com/rezasdsju", icon: FaGithub },
  { label: "LinkedIn", href: "https://linkedin.com/in/rezaul-karim-rifat-developer", icon: FaLinkedin },
  { label: "Email", href: "mailto:rezasdsju@gmail.com", icon: MdEmail },
];

// bottom to top
const layers = [
  { name: "Database", tech: "MongoDB, PostgreSQL", color: "#ffb020" },
  { name: "API", tech: "Node.js, Express, Django REST", color: "#ff4d8d" },
  { name: "Interface", tech: "React, Next.js, TypeScript", color: "#2ee6d6" },
];

const css = `
.hb-stage{--s:min(62vw,330px);height:calc(var(--s)*1.45);perspective:1400px;touch-action:pan-y}
.hb-stack{width:var(--s);height:var(--s);transform-style:preserve-3d;transform:rotateX(var(--rx,58deg)) rotateZ(var(--rz,-42deg));transition:transform .25s ease-out}
.hb-plate{transition:transform .7s cubic-bezier(.2,.9,.2,1.2),opacity .4s,box-shadow .4s}
.hb-floor{background-image:linear-gradient(#7c6cff55 1px,transparent 1px),linear-gradient(90deg,#7c6cff55 1px,transparent 1px);background-size:48px 48px;transform:perspective(380px) rotateX(62deg);transform-origin:bottom;mask-image:linear-gradient(transparent,#000)}
.hb-letter{display:inline-block;transform-origin:bottom;animation:hb-flip .8s cubic-bezier(.2,.9,.2,1.3) both}
@keyframes hb-flip{from{opacity:0;transform:perspective(500px) rotateX(-95deg) translateY(30px)}}
@media (prefers-reduced-motion:no-preference){
 .hb-floor{animation:hb-run 2.4s linear infinite}
 .hb-ring{animation:hb-spin 5s linear infinite}
 .hb-packet{animation:hb-travel 3.2s ease-in-out infinite alternate}
}
@media (prefers-reduced-motion:reduce){.hb-letter{animation:none}.hb-plate,.hb-stack{transition:none}}
@keyframes hb-run{to{background-position:0 48px}}
@keyframes hb-spin{to{transform:rotate(360deg)}}
@keyframes hb-travel{from{transform:translateZ(calc(var(--s)*.62))}to{transform:translateZ(0)}}
`;

function Word({ text, start }: { text: string; start: number }) {
  return (
    <span aria-hidden="true" className="block whitespace-nowrap">
      {[...text].map((char, i) => (
        <span key={i} className="hb-letter" style={{ animationDelay: `${(start + i) * 45}ms` }}>
          {char === " " ? "\u00a0" : char}
        </span>
      ))}
    </span>
  );
}

export default function Banner() {
  const [active, setActive] = useState(2);
  const [picked, setPicked] = useState(false);
  const stack = useRef<HTMLDivElement>(null);

  // cycle through the layers until the visitor picks one
  useEffect(() => {
    if (picked || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 2) % 3), 2400);
    return () => window.clearInterval(id);
  }, [picked]);

  // mouse hover or finger drag rotates the stack
  const rotate = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    stack.current?.style.setProperty("--rz", `${-42 + x * 60}deg`);
    stack.current?.style.setProperty("--rx", `${58 - y * 18}deg`);
  };
  const reset = () => {
    stack.current?.style.removeProperty("--rz");
    stack.current?.style.removeProperty("--rx");
  };

  return (
    <section id="home" aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-[#0d0a2c] text-white">
      <style>{css}</style>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-32 -top-32 h-[32rem] w-[32rem] rounded-full bg-[#6b4bff]/40 blur-[110px]" />
        <div className="hb-floor absolute -inset-x-1/2 bottom-0 h-72" />
      </div>

      <div className="mx-auto grid min-h-[88svh] max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-2">
        <div className="min-w-0 text-center lg:text-left">
          <div className="mb-6 flex items-center justify-center gap-4 lg:justify-start">
            <span className="relative grid h-20 w-20 shrink-0 place-items-center">
              <span className="hb-ring absolute inset-0 rounded-full bg-[conic-gradient(#2ee6d6,#ff4d8d,#ffb020,#2ee6d6)]" />
              <img src={photo} alt="Rezaul Karim Rifat" className="relative h-[4.5rem] w-[4.5rem] rounded-full object-cover object-top" />
            </span>
            <p className="text-left text-sm text-indigo-200">
              Dhaka, Bangladesh
              <span className="block font-semibold text-[#2ee6d6]">Open to junior software engineer roles</span>
            </p>
          </div>

          <h1 id="hero-heading" aria-label="Rezaul Karim Rifat" className="text-[clamp(2.75rem,12vw,5.5rem)] font-black leading-[0.95] tracking-tighter lg:text-[clamp(3.5rem,6.5vw,5.5rem)]">
            <Word text="Rezaul Karim" start={0} />
            <span className="text-[#2ee6d6]"><Word text="Rifat" start={12} /></span>
          </h1>

          <p className="mx-auto mt-6 max-w-md text-lg text-indigo-100 lg:mx-0">
            I build full-stack web apps, from the screen you tap to the database behind it.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-[#0d0a2c] transition hover:-translate-y-1 hover:shadow-[0_10px_40px_#2ee6d6aa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2ee6d6]">
              See my projects <FaArrowRight aria-hidden="true" className="transition group-hover:translate-x-1" />
            </a>
            <a href="/resume.pdf" download className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 font-bold transition hover:-translate-y-1 hover:bg-white/10">
              Download CV <FaDownload aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 flex justify-center gap-3 lg:justify-start">
            {links.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} aria-label={label} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-lg transition hover:-translate-y-1 hover:bg-[#ff4d8d]">
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <div className="hb-stage grid place-items-center" onPointerMove={rotate} onPointerLeave={reset} onPointerUp={reset} onPointerCancel={reset} aria-hidden="true">
            <div ref={stack} className="hb-stack relative translate-y-[18%]">
              {layers.map(({ name, color }, i) => (
                <div
                  key={name}
                  className="hb-plate absolute inset-0 rounded-3xl border-2 p-4"
                  style={{
                    borderColor: color,
                    background: `linear-gradient(135deg, ${color}55, #1a154dcc)`,
                    boxShadow: active === i ? `0 0 60px ${color}` : "-12px 12px 30px #0008",
                    opacity: active === i ? 1 : 0.65,
                    transform: `translateZ(calc(var(--s) * ${i * 0.27 + (active === i ? 0.08 : 0)}))`,
                  } as CSSProperties}
                >
                  <div className="grid h-full grid-cols-3 grid-rows-3 gap-2">
                    <span className="col-span-3 rounded-lg bg-white/15" />
                    <span className="row-span-2 rounded-lg bg-white/10" />
                    <span className="col-span-2 grid place-items-center rounded-lg text-xl font-black" style={{ background: color, color: "#0d0a2c" }}>{name}</span>
                    <span className="col-span-2 rounded-lg bg-white/10" />
                  </div>
                </div>
              ))}
              <span className="hb-packet absolute -bottom-2 -left-2 h-5 w-5 rounded-full bg-white shadow-[0_0_30px_8px_#fff]" />
            </div>
          </div>

          <div className="relative mt-4 grid grid-cols-3 gap-2">
            {[2, 1, 0].map((i) => (
              <button key={i} type="button" aria-pressed={active === i} onClick={() => { setActive(i); setPicked(true); }} className="rounded-2xl border-t-4 bg-white/5 p-3 text-left backdrop-blur transition hover:bg-white/10 aria-pressed:-translate-y-1 aria-pressed:bg-white/15" style={{ borderColor: layers[i].color }}>
                <span className="block text-sm font-bold">{layers[i].name}</span>
                <span className="mt-1 block text-xs text-indigo-200">{layers[i].tech}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
