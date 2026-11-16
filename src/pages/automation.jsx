import { CalendarCheck, MessageCircleQuestion, ReceiptText, MessageCircle } from "lucide-react";
import { whatsappLink } from "../data/contact.js";

const uses = [
  {
    icon: CalendarCheck,
    title: "Agendamento",
    text: "O cliente escolhe o serviço e o horário na própria conversa, sem esperar você responder.",
  },
  {
    icon: MessageCircleQuestion,
    title: "Perguntas frequentes",
    text: "Endereço, horários, serviços e formas de pagamento respondidos na hora, a qualquer momento.",
  },
  {
    icon: ReceiptText,
    title: "Orçamento automático",
    text: "O robô coleta as informações e monta o orçamento seguindo as regras do seu negócio.",
  },
];

const skills = [
  "Fluxos de conversa",
  "Regras de negócio",
  "Consumo de APIs REST",
  "Registro de acordos",
  "Validação de dados",
];

export default function Automation() {
  return (
    <section
      id="automation"
      aria-labelledby="automation-title"
      className="relative bg-black px-6 py-24 text-white sm:px-10 lg:px-20"
    >
      <div className="mx-auto max-w-5xl">
        <p data-reveal className="mb-4 text-xs uppercase tracking-[0.2em] text-white/40">
          Serviço extra
        </p>

        <h2
          data-reveal
          style={{ "--reveal-delay": "100ms" }}
          id="automation-title"
          className="max-w-3xl text-4xl font-light leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]"
        >
          Atendimento automatizado
          <span className="block text-white/60">no WhatsApp.</span>
        </h2>

        <p data-reveal style={{ "--reveal-delay": "200ms" }} className="mt-5 max-w-2xl text-sm leading-relaxed text-white/50">
          Além do site, posso colocar um agente virtual para atender seus
          clientes no WhatsApp enquanto você cuida do negócio. Tenho experiência
          profissional criando esse tipo de atendimento, do desenho da conversa
          à integração com outros sistemas.
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-3" aria-label="Usos do atendimento automatizado">
          {uses.map(({ icon: Icon, title, text }, index) => (
            <li
              key={title}
              data-reveal="scale"
              style={{ "--reveal-delay": `${index * 100}ms` }}
              className="rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <Icon size={22} className="text-[#8be9fd]" aria-hidden="true" />
              <h3 className="mt-4 text-base font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/55">{text}</p>
            </li>
          ))}
        </ul>

        <ul data-reveal className="mt-8 flex flex-wrap gap-2" aria-label="O que eu faço nesse tipo de projeto">
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60"
            >
              {skill}
            </li>
          ))}
        </ul>

        <a
          data-reveal
          href={whatsappLink("Quero saber mais sobre atendimento automatizado")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-white/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
        >
          Quero saber mais
          <MessageCircle size={16} aria-hidden="true" />
          <span className="sr-only">(abre o WhatsApp em nova aba)</span>
        </a>
      </div>
    </section>
  );
}
