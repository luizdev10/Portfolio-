import { OrbitalHeroSection } from "../components/ui/orbital-hero-section.jsx";
import { ArrowUpRight, ExternalLink, Code } from "lucide-react";
import useNarrow from "../hooks/useNarrow.js";

// TODO: preencher "github" com a URL do repositório de cada projeto para exibir o botão "Ver código".
// TODO: trocar as imagens em /public/projetos/*.webp (1280x720) por capturas reais dos sites.
const projects = [
  {
    id: "proj-tatuador",
    image: "studio-tattoo",
    imageAlt: "Prévia do site Studio Tattoo, com galeria de trabalhos e agendamento de estúdio de tatuagem",
    kind: "Demonstração",
    title: "Studio Tattoo",
    description:
      "Mostra o portfólio dos tatuadores e facilita o pedido de orçamento. Tem galeria de trabalhos, perfil dos artistas e agendamento.",
    tags: ["HTML", "CSS", "JavaScript", "React", "Vite", "Tailwind"],
    link: "https://luizdev10.github.io/tattooProject/",
    github: "",
    accent: "#a78bfa",
  },
  {
    id: "proj-advocacia",
    image: "advocacia",
    imageAlt: "Prévia do site de advocacia, com apresentação do escritório e áreas de atuação",
    kind: "Demonstração",
    title: "Advocacia",
    description:
      "Passa credibilidade para quem procura um advogado. Apresenta o escritório, as áreas de atuação e um caminho direto para o contato.",
    tags: ["HTML", "CSS", "JavaScript", "React", "Vite", "Tailwind"],
    link: "https://luizdev10.github.io/PROJETO-ADVOCACIA/",
    github: "",
    accent: "#fa844dff",
  },
  {
    id: "proj-petshop",
    image: "petshop",
    imageAlt: "Prévia da landing page de pet shop, com serviços e botão de WhatsApp",
    kind: "Template",
    title: "Pet shop",
    description:
      "Landing page que apresenta os serviços do pet shop e leva o tutor direto ao WhatsApp para marcar o atendimento.",
    tags: ["HTML", "CSS", "JavaScript", "Vite", "Tailwind", "React",],
    link: "https://luizdev10.github.io/petshop-site/",
    github: "",
    accent: "#a2fb3cff",
  },
  {
    id: "proj-Academia",
    image: "academia",
    imageAlt: "Prévia da landing page de academia, com modalidades e botão de WhatsApp",
    kind: "Template",
    title: "Academia",
    description:
      "Landing page que apresenta as modalidades e os serviços da academia e leva o interessado direto ao WhatsApp para pedir informações.",
    tags: ["HTML", "CSS", "JavaScript", "Vite", "Tailwind", "React",],
    link: "https://luizdev10.github.io/tamplateAcademia/",
    github: "",
    accent: "#fb923c",
  },
  {
    id: "proj-portfolio",
    image: "portfolio",
    imageAlt: "Prévia deste portfólio, com fundo espacial e lista de projetos",
    title: "Este Portfólio",
    description:
      "Portfólio pessoal construído com React e Tailwind CSS v4, com foco em acessibilidade e na experiência de quem visita.",
    tags: ["React", "Tailwind", "Vite"],
    accent: "#5fd8ff",
    github: "",
  },
];

export default function Projects() {
  const narrow = useNarrow();

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative min-h-screen bg-black"
    >
      <div className="absolute inset-0">
        <OrbitalHeroSection
          focus={narrow ? [0.5, 0.78] : [0.72, 0.44]}
          scrim={narrow ? "top" : "left"}
          scrimStrength={narrow ? 0.96 : 0.93}
          viewRadius={narrow ? 2.2 : 3.2}
          lead={narrow ? 0.04 : 0.1}
          glow={narrow ? 0.55 : 1}
        />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col justify-center px-6 py-24 sm:px-10 lg:px-20">
        <div className="max-w-2xl">
          <p data-reveal className="mb-4 text-xs uppercase tracking-[0.2em] text-white/40">
            Projetos
          </p>

          <h2
            data-reveal
            style={{ "--reveal-delay": "100ms" }}
            id="projects-title"
            className="text-4xl font-light leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem]"
          >
            O que tenho
            <span className="block text-white/60">construído.</span>
          </h2>

          <p data-reveal style={{ "--reveal-delay": "200ms" }} className="mt-5 max-w-md text-sm leading-relaxed text-white/50">
            Alguns sites desenvolvidos do zero, cada um com desafios e
            aprendizados próprios.
          </p>

          <ul className="mt-10 flex flex-col gap-4" aria-label="Lista de projetos">
            {projects.map((proj, index) => (
              <li
                key={proj.id}
                id={proj.id}
                data-reveal="left"
                style={{ "--reveal-delay": `${index * 120}ms` }}
                className="group rounded-2xl border border-white/10 bg-white/5 p-5 sm:backdrop-blur-sm transition-all duration-300 hover:border-white/20"
              >
                <img
                  src={`${import.meta.env.BASE_URL}projetos/${proj.image}.webp`}
                  alt={proj.imageAlt}
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="mb-4 aspect-video w-full rounded-xl border border-white/10 object-cover"
                />

                <div className="flex items-center gap-2">
                  <h3 className="truncate text-base font-semibold text-white">
                    {proj.title}
                  </h3>
                  {proj.kind && (
                    <span className="shrink-0 rounded-full border border-white/15 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white/55">
                      {proj.kind}
                    </span>
                  )}
                </div>

                <p className="mt-1.5 text-sm leading-relaxed text-white/55">
                  {proj.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                      style={{
                        background: proj.accent + "28",
                        color: proj.accent,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {(proj.link || proj.github) && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {proj.link && (
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ver site ${proj.title} (abre em nova aba)`}
                        className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition-colors hover:bg-white/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                      >
                        Ver site
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    )}
                    {proj.github && (
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ver código de ${proj.title} (abre em nova aba)`}
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white/70 transition-colors hover:border-white/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                      >
                        Ver código
                        <Code size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>

          <a
            data-reveal
            href="#contact"
            className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm text-white/70 transition-all hover:border-white/40 hover:text-white"
          >
            Entre em contato
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}