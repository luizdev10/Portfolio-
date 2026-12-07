const steps = [
  {
    title: "Conversa e briefing",
    color: "#a99cf0",
    text: "Você me conta sobre o negócio, o público e o que o site precisa fazer.",
  },
  {
    title: "Demonstração do site",
    color: "#d4ac62",
    text: "Mostro como o site vai ficar antes de qualquer publicação, para você aprovar ou pedir mudanças.",
  },
  {
    title: "Ajustes e publicação",
    color: "#a6d16a",
    text: "Faço os ajustes combinados e coloco o site no ar com o seu domínio.",
  },
  {
    title: "Suporte e manutenção",
    color: "#5fd8ff",
    text: "Depois de publicado, continuo por perto para corrigir, atualizar e tirar dúvidas.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="relative px-6 py-24 text-[#edeae3] sm:px-10 lg:px-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          data-reveal
          id="how-title"
          className="max-w-2xl text-4xl font-bold leading-none tracking-[-0.03em] sm:text-6xl"
        >
          Da conversa ao site no ar.
        </h2>
        <p
          data-reveal
          style={{ "--reveal-delay": "100ms" }}
          className="mt-4 max-w-md text-sm leading-relaxed text-[#edeae3]/60 sm:text-base"
        >
          Como funciona, em quatro paradas.
        </p>

        <div className="relative mt-16">
          {/* Trajetória: vertical no celular, horizontal no desktop */}
          <span data-reveal="draw" aria-hidden="true" className="trajectory" />

          <ol className="relative grid gap-12 lg:grid-cols-4 lg:gap-8">
            {steps.map((step, index) => (
              <li
                key={step.title}
                data-reveal
                style={{ "--reveal-delay": `${index * 150}ms` }}
                className="grid grid-cols-[3rem_1fr] gap-x-5 lg:block"
              >
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold text-[#05060a]"
                  style={{
                    background: `radial-gradient(circle at 32% 30%, #fff, ${step.color} 40%, ${step.color} 70%)`,
                    boxShadow: `0 0 28px ${step.color}66`,
                  }}
                >
                  {index + 1}
                </span>

                <div>
                  <h3 className="font-display text-2xl font-bold tracking-[-0.02em] lg:mt-6">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#edeae3]/65 sm:text-base">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
