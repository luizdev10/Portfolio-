import { X } from "lucide-react";
import { EMAIL } from "../../data/contact.js";

// Modelo simples de política de privacidade. Revise se o site passar a usar
// analytics, pixel, cookies ou a guardar dados em algum servidor.
const topics = [
  {
    title: "Quais dados são pedidos",
    text: "O formulário pede seu nome, o tipo de projeto e uma mensagem. Se você falar comigo por WhatsApp, Instagram ou e-mail, também recebo o seu contato.",
  },
  {
    title: "Para que são usados",
    text: "Apenas para responder você, preparar o orçamento e fazer o seu site.",
  },
  {
    title: "Onde ficam",
    text: "Este site não guarda o que você digita. Ao enviar, o WhatsApp abre com a mensagem pronta e ela só chega a mim se você confirmar o envio. A conversa fica no WhatsApp enquanto for necessária para o atendimento.",
  },
  {
    title: "Serviços de terceiros",
    text: "O site não usa cookies de rastreamento nem ferramentas de anúncio. As fontes são carregadas do Google Fonts, e o Google e o provedor de hospedagem podem registrar dados técnicos de acesso, como o endereço IP. Não vendo seus dados.",
  },
];

const DIALOG_ID = "privacidade";

export function PrivacyButton({ children, className = "" }) {
  return (
    <button
      type="button"
      onClick={() => document.getElementById(DIALOG_ID).showModal()}
      className={`cursor-pointer underline underline-offset-4 hover:text-white ${className}`}
    >
      {children}
    </button>
  );
}

export function PrivacyDialog() {
  return (
    <dialog
      id={DIALOG_ID}
      aria-labelledby="privacidade-title"
      className="m-auto max-h-[85svh] w-[min(36rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain rounded-3xl border border-white/12 bg-[#0d0f17] p-6 text-[#edeae3] backdrop:bg-black/75 sm:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 id="privacidade-title" className="text-2xl font-bold tracking-[-0.02em]">
          Política de privacidade
        </h2>
        <form method="dialog">
          <button
            type="submit"
            aria-label="Fechar"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 hover:border-white/40"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </form>
      </div>

      {topics.map(({ title, text }) => (
        <section key={title} className="mt-6">
          <h3 className="text-base font-semibold">{title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#edeae3]/70">{text}</p>
        </section>
      ))}

      <section className="mt-6">
        <h3 className="text-base font-semibold">Seus direitos</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#edeae3]/70">
          Pela LGPD, você pode pedir para ver, corrigir ou apagar seus dados. É só
          escrever para <span className="break-all text-[#edeae3]">{EMAIL}</span>.
        </p>
      </section>
    </dialog>
  );
}
