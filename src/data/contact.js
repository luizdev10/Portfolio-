export const WHATSAPP_NUMBER = "5588988853140";
export const INSTAGRAM_USER = "luizdev2";
export const EMAIL = "luizxdeveloper@gmail.com";

// TODO: confirmar o horário de atendimento e o tempo de resposta reais.
export const HORARIO_ATENDIMENTO = "[ex.: segunda a sexta, 9h às 18h]";
export const TEMPO_RESPOSTA = "[ex.: respondo em até 24 horas]";

export function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
