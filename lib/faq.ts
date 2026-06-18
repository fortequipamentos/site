import { site } from "./site";

export const faq = [
  {
    q: "Como faço para alugar um equipamento na Fort?",
    a: `É simples: escolha os equipamentos aqui no site, clique em "Solicitar no WhatsApp" e nossa equipe envia o orçamento na hora. Você também pode falar direto pelo ${site.whatsappDisplay}.`,
  },
  {
    q: "A Fort entrega os equipamentos?",
    a: `Sim. Atendemos ${site.city} e região com opção de retirada na loja ou entrega no local da sua obra. Funcionamos de segunda a sexta, das 8h às 18h. Consulte as condições de entrega para a sua cidade pelo WhatsApp.`,
  },
  {
    q: "Quais equipamentos vocês têm para locação?",
    a: "Trabalhamos com betoneiras, andaimes, compactadores (sapo), placas vibratórias, marteletes de alto impacto e perfuradores, vibradores de concreto, geradores de energia e mais. Se não achar o que precisa, é só perguntar.",
  },
  {
    q: "Qual o período mínimo de locação?",
    a: "Trabalhamos com diárias, e também temos valores especiais para semanas e meses. Fale com a gente para montar o melhor pacote para o prazo da sua obra.",
  },
  {
    q: "Quais as formas de pagamento?",
    a: "Aceitamos Pix, cartão e dinheiro. As condições são confirmadas no momento do orçamento pelo WhatsApp.",
  },
  {
    q: "Quais cidades a Fort atende?",
    a: `Atuamos em ${site.city} e cidades da região, como ${site.cities
      .slice(1, 6)
      .join(", ")} e outras. Consulte a disponibilidade para a sua localidade.`,
  },
] as const;
