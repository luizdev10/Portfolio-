import { Plus } from "lucide-react";

// TODO: completar com o prazo médio e quem paga o domínio.
const questions = [
  {
    question: "Quanto custa um site?",
    answer:
      "A partir de R$ 90 por mês. O valor final depende do que o seu site precisa ter: me chama no WhatsApp, conta sobre o negócio e eu passo o orçamento antes de começar.",
  },
  {
    question: "Quanto tempo demora para ficar pronto?",
    answer:
      "Depende do tamanho do site e de quando recebo os textos e as fotos. O prazo é combinado junto com o orçamento.",
  },
  {
    question: "Posso ver o site antes de ir ao ar?",
    answer:
      "Sim. Mostro como ele vai ficar antes de qualquer publicação, para você aprovar ou pedir mudanças.",
  },
  {
    question: "Preciso ter um domínio?",
    answer:
      "Não precisa chegar com um. Se você já tem, o site vai para ele; se não tem, a gente resolve isso na publicação.",
  },
  {
    question: "E depois de publicado?",
    answer: "Continuo por perto para corrigir, atualizar e tirar dúvidas.",
  },
];

export default function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative px-6 py-24 text-[#edeae3] sm:px-10 lg:px-20"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[2fr_3fr]">
        <h2
          data-reveal
          id="faq-title"
          className="text-4xl font-bold leading-none tracking-[-0.03em] sm:text-6xl"
        >
          Perguntas frequentes.
        </h2>

        <div data-reveal style={{ "--reveal-delay": "100ms" }} className="border-t border-white/12">
          {questions.map(({ question, answer }) => (
            <details key={question} className="group border-b border-white/12">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5fd8ff] [&::-webkit-details-marker]:hidden">
                {question}
                <Plus
                  size={20}
                  aria-hidden="true"
                  className="shrink-0 text-[#5fd8ff] transition-transform duration-200 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-xl pb-6 text-base leading-relaxed text-[#edeae3]/65">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
