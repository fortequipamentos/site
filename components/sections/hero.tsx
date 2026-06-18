"use client";

import { BlurFade } from "@/components/ui/blur-fade";
import { DotPattern } from "@/components/ui/dot-pattern";
import { EquipmentSearchInput } from "@/components/ui/equipment-search-input";
import { useSite } from "@/components/site-provider";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const SUGGESTIONS = ["Betoneira", "Andaime", "Compactador", "Gerador", "Martelete"];

export function Hero() {
  const { query, setQuery } = useSite();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-fort-yellow/10 via-white to-white pt-28 pb-12 sm:pt-32">
      <DotPattern className="[mask-image:radial-gradient(520px_circle_at_center,white,transparent)] opacity-60" />

      <div className="relative mx-auto max-w-4xl px-4 text-center">
        <BlurFade delay={0.1} inView>
          <span className="inline-flex items-center gap-2 rounded-full border border-fort-blue/10 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-fort-blue shadow-sm">
            <span className="h-2 w-2 rounded-full bg-fort-yellow" />
            {site.region}
          </span>
        </BlurFade>

        <BlurFade delay={0.2} inView>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-fort-blue sm:text-5xl md:text-6xl">
            O que você precisa{" "}
            <span className="relative whitespace-nowrap">
              <span className="relative z-10">alugar</span>
              <span className="absolute -bottom-1 left-0 z-0 h-3 w-full bg-fort-yellow/60" />
            </span>{" "}
            hoje?
          </h1>
        </BlurFade>

        <BlurFade delay={0.3} inView>
          <p className="mx-auto mt-5 max-w-2xl text-base text-slate-600 sm:text-lg">
            Aluguel de equipamentos para construção em {site.city} e região.
            Betoneiras, andaimes, compactadores, marteletes, geradores e mais.
            Você pede o orçamento na hora, direto pelo WhatsApp.
          </p>
        </BlurFade>

        <BlurFade delay={0.4} inView>
          <div className="mt-8">
            <EquipmentSearchInput value={query} onChange={setQuery} />
          </div>
        </BlurFade>

        <BlurFade delay={0.5} inView>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="text-sm text-slate-500">Mais buscados:</span>
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setQuery(s)}
                className={cn(
                  "rounded-full border px-3 py-1 text-sm transition",
                  query.toLowerCase() === s.toLowerCase()
                    ? "border-fort-blue bg-fort-blue text-white"
                    : "border-fort-blue/15 bg-white text-fort-blue hover:border-fort-yellow hover:bg-fort-yellow/10"
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
