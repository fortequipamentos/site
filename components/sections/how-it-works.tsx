import { Search, MessageCircle, Truck } from "lucide-react";

const STEPS = [
  {
    icon: Search,
    title: "1. Escolha o equipamento",
    text: "Busque ou navegue pelo catálogo e selecione tudo o que sua obra precisa.",
  },
  {
    icon: MessageCircle,
    title: "2. Solicite pelo WhatsApp",
    text: "Em um clique, sua lista vira uma mensagem pronta. Enviamos o orçamento na hora.",
  },
  {
    icon: Truck,
    title: "3. Retire ou receba",
    text: "Retire na loja ou receba no local da obra, em Campo Mourão e região.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="scroll-mt-20 bg-fort-blue py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Alugar com a Fort é rápido
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-fort-yellow/90">
            Sem burocracia. Em 3 passos o equipamento sai pra sua obra.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-7 text-center backdrop-blur-sm"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-fort-yellow text-fort-blue">
                <s.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
