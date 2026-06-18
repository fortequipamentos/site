"use client";

import { SearchX, MessageCircle } from "lucide-react";
import { EquipmentCard } from "@/components/sections/equipment-card";
import { useSite } from "@/components/site-provider";
import { generalWhatsappLink } from "@/lib/whatsapp";

export function Catalog() {
  const { results, query } = useSite();

  return (
    <section id="equipamentos" className="scroll-mt-20 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold text-fort-blue sm:text-3xl">
              {query ? "Resultados da busca" : "Nossos equipamentos"}
            </h2>
            <p className="mt-1 text-slate-600">
              Selecione os equipamentos e solicite seu orçamento pelo WhatsApp.
            </p>
          </div>
          <span className="text-sm font-medium text-slate-500">
            {results.length}{" "}
            {results.length === 1 ? "equipamento" : "equipamentos"}
          </span>
        </div>

        {results.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {results.map((item, i) => (
              <EquipmentCard key={item.id} item={item} priority={i < 4} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-fort-blue/20 bg-fort-blue/[0.02] px-6 py-16 text-center">
            <SearchX className="h-10 w-10 text-fort-blue/40" />
            <h3 className="mt-4 text-lg font-semibold text-fort-blue">
              Não encontrou “{query}”?
            </h3>
            <p className="mt-1 max-w-md text-slate-600">
              Trabalhamos com diversos equipamentos. Fale com a gente no WhatsApp
              que verificamos a disponibilidade para você.
            </p>
            <a
              href={generalWhatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-fort-yellow px-5 py-3 font-semibold text-fort-blue transition hover:brightness-95"
            >
              <MessageCircle className="h-5 w-5" />
              Perguntar no WhatsApp
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
