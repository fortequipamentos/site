import { site } from "./site";

/** Monta o link wa.me com uma mensagem pré-preenchida. */
export function buildWhatsappLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Mensagem para uma solicitação com um ou mais equipamentos. */
export function buildRequestMessage(items: string[]): string {
  if (items.length === 0) {
    return `Olá! Gostaria de um orçamento para aluguel de equipamentos. Pode me ajudar?`;
  }
  if (items.length === 1) {
    return `Olá! Gostaria de um orçamento para alugar: ${items[0]}. Pode me ajudar?`;
  }
  const list = items.map((i) => `• ${i}`).join("\n");
  return `Olá! Gostaria de um orçamento para alugar os seguintes equipamentos:\n${list}\n\nPode me ajudar?`;
}

/** Link direto de contato genérico. */
export function generalWhatsappLink(): string {
  return buildWhatsappLink(buildRequestMessage([]));
}
