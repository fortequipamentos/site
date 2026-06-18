import { MapPin, Zap, ShieldCheck, Wallet, Clock, Headphones } from "lucide-react";
import { site } from "@/lib/site";

const ITEMS = [
  {
    icon: MapPin,
    title: "Aqui é Campo Mourão",
    text: "Empresa local que conhece a região. Atendimento de gente da terra, não de call center nacional.",
  },
  {
    icon: Zap,
    title: "Orçamento na hora",
    text: "Pediu pelo WhatsApp, respondemos rápido. Sem formulários longos nem espera.",
  },
  {
    icon: ShieldCheck,
    title: "Equipamentos revisados",
    text: "Máquinas em dia e prontas para o uso, com segurança para a sua obra.",
  },
  {
    icon: Wallet,
    title: "Preço justo",
    text: "Diárias, semanas e meses com os melhores valores da região.",
  },
  {
    icon: Clock,
    title: "Flexibilidade de prazo",
    text: "Alugue pelo tempo que precisar, do bate-volta à obra inteira.",
  },
  {
    icon: Headphones,
    title: "Atendimento de verdade",
    text: "Você fala com quem entende de equipamento e ajuda a escolher o certo.",
  },
];

export function Differentials() {
  return (
    <section id="diferenciais" className="scroll-mt-20 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <span className="text-sm font-bold uppercase tracking-wider text-fort-yellow-dark">
            Por que a Fort
          </span>
          <h2 className="mt-2 text-2xl font-bold text-fort-blue sm:text-3xl">
            A locadora de equipamentos de {site.city}
          </h2>
          <p className="mt-2 text-slate-600">
            Atendimento de quem é da região e equipamentos revisados, com preço
            que cabe na obra.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-fort-blue/10 p-6 transition hover:border-fort-yellow hover:shadow-lg hover:shadow-fort-blue/5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-fort-yellow/15 text-fort-blue">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-fort-blue">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
