export const WHATSAPP_NUMBER = "5588988853140";
export const INSTAGRAM_USER = "luizdev2";
export const EMAIL = "luizxdeveloper@gmail.com";

// TODO: confirmar o horário de atendimento e o tempo de resposta reais.
export const HORARIO_ATENDIMENTO = "Segunda a sábado, 8h às 18h";
export const TEMPO_RESPOSTA = "Respondo em até 24 horas";

export function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
