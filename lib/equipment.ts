export type Equipment = {
  id: string;
  name: string;
  description: string;
  image: string;
  keywords: string[];
};

/**
 * Catálogo de equipamentos da Fort Locadora.
 * `keywords` melhora a busca (ex.: "concreto" casa Betoneira + Vibrador de concreto).
 * Descrições são iniciais e podem ser ajustadas pelo cliente.
 */
export const equipment: Equipment[] = [
  {
    id: "betoneiras",
    name: "Betoneiras",
    description:
      "Betoneiras de 120L a 400L para misturar concreto e argamassa com agilidade e uniformidade.",
    image: "/equipamentos/betoneiras.webp",
    keywords: ["betoneira", "concreto", "argamassa", "massa", "cimento", "mistura"],
  },
  {
    id: "andaimes",
    name: "Andaimes",
    description:
      "Andaimes tubulares e fachadeiros para trabalho em altura com total segurança.",
    image: "/equipamentos/andaimes.webp",
    keywords: ["andaime", "altura", "fachada", "tubular", "escada", "estrutura"],
  },
  {
    id: "compactadores",
    name: "Compactadores (Sapo)",
    description:
      "Compactadores tipo sapo para compactação de solo em valas, bases e fundações.",
    image: "/equipamentos/compactadores.webp",
    keywords: ["compactador", "sapo", "solo", "compactação", "terra", "base", "vala"],
  },
  {
    id: "placa-vibratoria",
    name: "Placa Vibratória",
    description:
      "Placas vibratórias para compactação de solo, paver e asfalto em grandes áreas.",
    image: "/equipamentos/placa-vibratoria.webp",
    keywords: ["placa", "vibratória", "compactação", "paver", "piso", "asfalto", "solo"],
  },
  {
    id: "marteletes-grandes",
    name: "Marteletes de Alto Impacto",
    description:
      "Marteletes rompedores de alto impacto para demolição de concreto, pisos e paredes.",
    image: "/equipamentos/marteletes-grandes.webp",
    keywords: [
      "martelete",
      "rompedor",
      "demolição",
      "quebrar",
      "concreto",
      "impacto",
      "demolidor",
    ],
  },
  {
    id: "marteletes-pequenos",
    name: "Marteletes Pequenos",
    description:
      "Marteletes perfuradores leves para furos, fixações e pequenas demolições.",
    image: "/equipamentos/marteletes-pequenos.webp",
    keywords: ["martelete", "perfurar", "furo", "parede", "broca", "fixação", "pequeno"],
  },
  {
    id: "vibrador-concreto",
    name: "Vibrador de Concreto",
    description:
      "Vibradores de imersão para adensar o concreto e eliminar bolhas em lajes e estruturas.",
    image: "/equipamentos/vibrador-concreto.webp",
    keywords: ["vibrador", "concreto", "imersão", "adensar", "laje", "mangote"],
  },
  {
    id: "geradores",
    name: "Geradores de Energia",
    description:
      "Geradores a gasolina e diesel para obras, eventos e situações de emergência.",
    image: "/equipamentos/geradores.webp",
    keywords: ["gerador", "energia", "luz", "eletricidade", "evento", "emergência"],
  },
  {
    id: "abrigos",
    name: "Abrigos",
    description:
      "Abrigos e estruturas de proteção para organizar e proteger o seu canteiro de obras.",
    image: "/equipamentos/abrigos.webp",
    keywords: ["abrigo", "cobertura", "proteção", "estrutura", "canteiro"],
  },
];

export function filterEquipment(query: string): Equipment[] {
  const q = query.trim().toLowerCase();
  if (!q) return equipment;
  return equipment.filter((e) => {
    const haystack = [e.name, e.description, ...e.keywords].join(" ").toLowerCase();
    return q.split(/\s+/).every((term) => haystack.includes(term));
  });
}
