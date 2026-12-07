import { ArrowUpRight, MessageCircle, Search, Smartphone } from "lucide-react";
import Planet from "../components/ui/planet.jsx";

// O que o cliente ganha. "angle" é a posição na órbita, em graus.
const benefits = [
    { name: "Pronto para o Google", icon: Search, color: "#5fd8ff", angle: 90 },
    { name: "Bom no celular", icon: Smartphone, color: "#d4ac62", angle: 210 },
    { name: "Chama no WhatsApp", icon: MessageCircle, color: "#a6d16a", angle: 330 },
];
const RADIUS = 36;

function orbitStyle(angle) {
    const rad = (angle * Math.PI) / 180;

    return {
        left: `${(50 + RADIUS * Math.cos(rad)).toFixed(2)}%`,
        top: `${(50 - RADIUS * Math.sin(rad)).toFixed(2)}%`,
    };
}

export default function About() {
    return (
        <section
            id="about"
            aria-labelledby="about-title"
            className="relative isolate flex min-h-screen items-center overflow-hidden px-6 py-24 text-[#edeae3] sm:px-10 lg:px-20"
        >
            <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">
                <div>
                    <h2
                        data-reveal
                        id="about-title"
                        className="text-4xl font-bold leading-none tracking-[-0.03em] sm:text-6xl"
                    >
                        Seu negócio visto e <span className="text-[#b9a6f5]">encontrado.</span>
                    </h2>

                    <div
                        data-reveal
                        style={{ "--reveal-delay": "100ms" }}
                        className="mt-7 max-w-lg space-y-4 text-base leading-relaxed text-[#edeae3]/65 sm:text-lg"
                    >
                        <p>
                            Sou o Luiz Henrique. Faço sites rápidos e
                            fáceis de usar no celular, pensados para o seu negócio aparecer
                            no Google e receber pedidos de orçamento pelo WhatsApp.
                        </p>

                        <p>
                            Nos projetos você vê exemplos para estúdio de tatuagem, advocacia,
                            pet shop, academia e clínica de estética. E fala direto comigo, do começo à publicação.
                        </p>
                    </div>

                    <a
                        data-reveal
                        style={{ "--reveal-delay": "200ms" }}
                        href="#projects"
                        className="mt-9 inline-flex items-center gap-2 rounded-full border border-[#edeae3]/20 px-6 py-3.5 text-sm font-medium text-[#edeae3]/80 transition-colors hover:border-[#edeae3]/45 hover:text-white"
                    >
                        Veja os projetos
                        <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                </div>

                <div data-reveal="scale" className="relative mx-auto aspect-square w-full max-w-lg">
                    <div className="absolute inset-[14%] rounded-full border border-[#edeae3]/12" aria-hidden="true" />

                    <Planet colors={["#b9a6f5"]} className="absolute inset-[36%]" />

                    <ul className="orbit absolute inset-0" aria-label="O que o seu site tem">
                        {benefits.map(({ name, icon: Icon, color, angle }) => (
                            <li
                                key={name}
                                className="absolute -translate-x-1/2 -translate-y-1/2"
                                style={orbitStyle(angle)}
                            >
                                <div className="orbit-item flex flex-col items-center gap-2">
                                    <span
                                        className="flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-[#0d0f17]"
                                        style={{ color }}
                                    >
                                        <Icon size={26} aria-hidden="true" />
                                    </span>
                                    <span className="whitespace-nowrap text-sm text-[#edeae3]/80">{name}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
