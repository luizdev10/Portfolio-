import { ArrowDown, ArrowUpRight } from "lucide-react";
import Planet from "../components/ui/planet.jsx";
import { projects, projectImage } from "../data/projects.js";

// Capturas em órbita: a última da lista fica na frente.
const satellites = [
  { id: "proj-tatuador", position: "left-0 top-[4%] w-[62%] -rotate-6" },
  { id: "proj-petshop", position: "bottom-[3%] right-0 w-[60%] rotate-[5deg]" },
  { id: "proj-advocacia", position: "left-[10%] top-[27%] w-[74%] -rotate-1", front: true },
];

export default function Home() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-28 text-[#edeae3] sm:px-10 lg:px-20"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
        <div className="min-w-0">
          <p data-reveal className="mb-6 text-sm text-[#edeae3]/60">
            Luiz Henrique · desenvolvedor web
          </p>

          <h1
            data-reveal
            style={{ "--reveal-delay": "100ms" }}
            className="text-[clamp(2.75rem,6.4vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.035em]"
          >
            Seu negócio no centro da
            <span className="block text-[#5fd8ff]">órbita.</span>
          </h1>

          <p
            data-reveal
            style={{ "--reveal-delay": "200ms" }}
            className="mt-7 max-w-lg text-base leading-relaxed text-[#edeae3]/65 sm:text-lg"
          >
            Crio sites rápidos que colocam o seu negócio no Google e levam
            clientes direto para o seu WhatsApp. Para barbearias, clínicas,
            escritórios, academias, pet shops e estúdios.
          </p>

          <div
            data-reveal
            style={{ "--reveal-delay": "300ms" }}
            className="mt-9 flex flex-col gap-3 min-[440px]:flex-row"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#edeae3] px-6 py-3.5 text-sm font-semibold text-[#05060a] transition-colors hover:bg-white"
            >
              Pedir um site
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#edeae3]/20 px-6 py-3.5 text-sm font-medium text-[#edeae3]/80 transition-colors hover:border-[#edeae3]/45 hover:text-white"
            >
              Ver projetos
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>

          <p
            data-reveal
            style={{ "--reveal-delay": "400ms" }}
            className="mt-8 text-sm text-[#edeae3]/45"
          >
            Atendimento direto comigo, do primeiro contato à publicação.
          </p>
        </div>

        <div
          data-reveal="scale"
          style={{ "--reveal-delay": "200ms" }}
          className="relative mx-auto aspect-[1/0.86] w-full max-w-2xl"
        >
          <Planet
            colors={["#5fd8ff"]}
            className="absolute -top-[10%] right-[2%] w-[52%]"
          />

          {satellites.map(({ id, position, front }) => {
            const project = projects.find((item) => item.id === id);

            return (
              <a
                key={id}
                href="#projects"
                aria-label={`Ver projetos, como ${project.title}`}
                className={`absolute block overflow-hidden rounded-xl border border-white/15 bg-[#0d0f17] shadow-2xl shadow-black/70 transition-transform duration-300 hover:-translate-y-2 ${position}`}
              >
                <span className="flex gap-1.5 px-3 py-2" aria-hidden="true">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                </span>
                <img
                  src={projectImage(project)}
                  alt={project.imageAlt}
                  width={1280}
                  height={720}
                  decoding="async"
                  fetchPriority={front ? "high" : "auto"}
                  className="aspect-video w-full object-cover"
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
