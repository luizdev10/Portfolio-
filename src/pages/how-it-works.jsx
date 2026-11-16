const steps = [
  {
    title: "Conversa e briefing",
    text: "Você me conta sobre o negócio, o público e o que o site precisa fazer.",
  },
  {
    title: "Demonstração do site",
    text: "Mostro como o site vai ficar antes de qualquer publicação, para você aprovar ou pedir mudanças.",
  },
  {
    title: "Ajustes e publicação",
    text: "Faço os ajustes combinados e coloco o site no ar com o seu domínio.",
  },
  {
    title: "Suporte e manutenção",
    text: "Depois de publicado, continuo por perto para corrigir, atualizar e tirar dúvidas.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="relative bg-black px-6 py-24 text-white sm:px-10 lg:px-20"
    >
      <div className="mx-auto max-w-5xl">
        <p data-reveal className="mb-4 text-xs uppercase tracking-[0.2em] text-white/40">
          Processo
        </p>

        <h2
          data-reveal
          style={{ "--reveal-delay": "100ms" }}
          id="how-title"
          className="text-4xl font-light leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]"
        >
          Como
          <span className="block text-white/60">funciona.</span>
        </h2>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.title}
              data-reveal="scale"
              style={{ "--reveal-delay": `${index * 100}ms` }}
              className="rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <span className="font-mono text-xs text-[#bd93f9]" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-base font-semibold">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/55">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
