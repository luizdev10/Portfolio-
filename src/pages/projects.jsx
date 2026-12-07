import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import Planet from "../components/ui/planet.jsx";
import { projects, projectImage } from "../data/projects.js";

// Mesma condição da variante "stage:" definida em index.css.
const STAGE_QUERY =
  "(min-width: 64rem) and (min-height: 38rem) and (prefers-reduced-motion: no-preference)";
const NAV_HEIGHT = 64;

const total = projects.length;
const colors = projects.map((project) => project.accent);
const pad = (n) => String(n).padStart(2, "0");

export default function Projects() {
  const [active, setActive] = useState(0);
  const trackRef = useRef(null);
  const stageRef = useRef(null);

  useEffect(() => {
    let frame = 0;

    function update() {
      frame = 0;
      const track = trackRef.current;
      const stage = stageRef.current;
      const distance = track.offsetHeight - stage.offsetHeight;
      if (distance <= 0) return;

      const progress = (NAV_HEIGHT - track.getBoundingClientRect().top) / distance;
      setActive(Math.min(total - 1, Math.max(0, Math.floor(progress * total))));
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  // Rola até o trecho do projeto escolhido (clique no índice ou foco pelo teclado).
  function goTo(index) {
    if (!window.matchMedia(STAGE_QUERY).matches) return;

    const track = trackRef.current;
    const distance = track.offsetHeight - stageRef.current.offsetHeight;
    const start = window.scrollY + track.getBoundingClientRect().top - NAV_HEIGHT;

    window.scrollTo({ top: start + ((index + 0.5) / total) * distance });
  }

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative text-[#edeae3]">
      <div ref={trackRef} style={{ "--n": total }} className="stage:h-[calc(var(--n)*85svh)]">
        <div ref={stageRef} className="stage:sticky stage:top-16 stage:h-[calc(100svh-4rem)] stage:overflow-hidden">
          <div className="relative mx-auto flex h-full max-w-7xl flex-col px-6 pt-24 sm:px-10 stage:justify-center stage:pt-0 lg:px-20">
            <Planet
              colors={colors}
              active={active}
              className="absolute bottom-[3%] right-[1%] hidden w-[clamp(11rem,20vw,19rem)] stage:block"
            />

            <header className="relative z-10">
              <h2
                data-reveal
                id="projects-title"
                className="text-4xl font-bold leading-none tracking-[-0.03em] sm:text-6xl stage:text-5xl"
              >
                Cada site, um planeta.
              </h2>
              <p
                data-reveal
                style={{ "--reveal-delay": "100ms" }}
                className="mt-4 max-w-md text-sm leading-relaxed text-[#edeae3]/60 sm:text-base stage:mt-3"
              >
                Sites desenvolvidos do zero, cada um com a cara do seu ramo.
              </p>
            </header>

            <ul aria-label="Lista de projetos" className="relative mt-12 grid gap-20 stage:mt-8 stage:gap-0">
              {projects.map((project, index) => (
                <li
                  key={project.id}
                  id={project.id}
                  onFocus={() => index !== active && goTo(index)}
                  className={`grid items-center gap-6 transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] stage:grid-cols-[2fr_3fr] stage:gap-12 stage:[grid-area:1/1] ${
                    index === active
                      ? "stage:z-10"
                      : "stage:pointer-events-none stage:translate-y-10 stage:opacity-0"
                  }`}
                >
                  <div className="order-2 min-w-0 stage:order-1">
                    <p className="flex items-center gap-3 text-sm text-[#edeae3]/55">
                      <span
                        aria-hidden="true"
                        className="h-3 w-3 rounded-full"
                        style={{ background: project.accent, boxShadow: `0 0 16px ${project.accent}` }}
                      />
                      {pad(index + 1)}/{pad(total)}
                      {project.kind && <span>· {project.kind}</span>}
                    </p>

                    <h3 className="font-display mt-4 text-4xl font-bold leading-none tracking-[-0.03em] sm:text-5xl">
                      {project.title}
                    </h3>

                    <p className="mt-4 max-w-md text-base leading-relaxed text-[#edeae3]/65">
                      {project.description}
                    </p>

                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ver site ${project.title} (abre em nova aba)`}
                        className="mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-[#05060a] transition-[filter] hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        style={{ background: project.accent }}
                      >
                        Ver site
                        <ExternalLink size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <img
                    src={projectImage(project)}
                    alt={project.imageAlt}
                    width={1280}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="order-1 aspect-video w-full rounded-2xl border border-white/15 object-cover shadow-2xl shadow-black/70 stage:order-2 stage:max-w-[calc((100svh-21rem)*16/9)] stage:justify-self-end"
                  />
                </li>
              ))}
            </ul>

            <div className="relative z-20 mt-6 hidden gap-2 stage:flex">
              {projects.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`Mostrar ${project.title}`}
                  aria-current={index === active ? "true" : undefined}
                  className="flex h-8 w-12 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  <span
                    className="h-1 w-full rounded-full transition-colors"
                    style={{ background: index === active ? project.accent : "rgba(237,234,227,0.18)" }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-16 sm:px-10 lg:px-20 stage:pt-4">
        <a
          data-reveal
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm text-white/75 transition-colors hover:border-white/45 hover:text-white"
        >
          Quero um site assim
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
