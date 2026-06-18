"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { SearchX, MessageCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { EquipmentCard } from "@/components/sections/equipment-card";
import { useSite } from "@/components/site-provider";
import { generalWhatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function Catalog() {
  const { results, query } = useSite();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const updateArrows = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 8);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateArrows();
    const el = scrollerRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => {
      el.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [updateArrows, results.length]);

  const scrollByCards = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <section id="equipamentos" className="scroll-mt-20 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold text-fort-blue sm:text-3xl">
              {query ? "Resultados da busca" : "Nossos equipamentos"}
            </h2>
            <p className="mt-1 text-slate-600">
              Selecione os equipamentos e solicite seu orçamento pelo WhatsApp.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-500">
              {results.length}{" "}
              {results.length === 1 ? "equipamento" : "equipamentos"}
            </span>
            {/* setas (escondidas no mobile, onde o swipe já resolve) */}
            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                onClick={() => scrollByCards(-1)}
                disabled={!canLeft}
                aria-label="Ver equipamentos anteriores"
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full border transition",
                  canLeft
                    ? "border-fort-blue/15 text-fort-blue hover:border-fort-blue hover:bg-fort-blue hover:text-white"
                    : "cursor-not-allowed border-slate-200 text-slate-300"
                )}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCards(1)}
                disabled={!canRight}
                aria-label="Ver mais equipamentos"
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full border transition",
                  canRight
                    ? "border-fort-blue/15 text-fort-blue hover:border-fort-blue hover:bg-fort-blue hover:text-white"
                    : "cursor-not-allowed border-slate-200 text-slate-300"
                )}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {results.length > 0 ? (
          <div className="relative">
            <div
              ref={scrollerRef}
              className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-pl-4 pb-2"
            >
              {results.map((item, i) => (
                <div
                  key={item.id}
                  className="w-[260px] shrink-0 snap-start sm:w-[280px]"
                >
                  <EquipmentCard item={item} priority={i < 4} />
                </div>
              ))}
            </div>
            {/* dica de arraste no mobile */}
            <p className="mt-3 text-center text-xs text-slate-400 sm:hidden">
              Arraste para o lado para ver mais →
            </p>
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
