import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "../../data/contact.js";

const MESSAGE = "Olá, vi seu portfólio e quero um site para meu negócio";

export default function WhatsAppFloat() {
  const [hidden, setHidden] = useState(false);

  // Esconde o botão enquanto o formulário de contato está visível.
  useEffect(() => {
    const form = document.getElementById("contact-form");
    if (!form || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => setHidden(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={whatsappLink(MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp (abre em nova aba)"
      tabIndex={hidden ? -1 : undefined}
      aria-hidden={hidden || undefined}
      className={`fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-[calc(1rem+env(safe-area-inset-right))] z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#25d366] text-black shadow-lg shadow-black/40 transition-all duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))] sm:right-[calc(2rem+env(safe-area-inset-right))] sm:h-14 sm:w-14 ${
        hidden ? "pointer-events-none translate-y-3 opacity-0" : "opacity-100"
      }`}
    >
      <MessageCircle size={24} aria-hidden="true" />
    </a>
  );
}
