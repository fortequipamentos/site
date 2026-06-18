"use client";

import Image from "next/image";
import { Check, Plus, MessageCircle } from "lucide-react";
import { type Equipment } from "@/lib/equipment";
import { useSite } from "@/components/site-provider";
import { buildWhatsappLink, buildRequestMessage } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function EquipmentCard({
  item,
  priority = false,
}: {
  item: Equipment;
  priority?: boolean;
}) {
  const { isSelected, toggle } = useSite();
  const selected = isSelected(item.id);

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-fort-blue/10",
        selected ? "border-fort-yellow ring-2 ring-fort-yellow/50" : "border-fort-blue/10"
      )}
    >
      <div className="relative aspect-square overflow-hidden bg-fort-blue/5">
        <Image
          src={item.image}
          alt={`${item.name} para aluguel em Campo Mourão`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority={priority}
        />
        {selected && (
          <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-fort-yellow text-fort-blue shadow">
            <Check className="h-5 w-5" strokeWidth={3} />
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-fort-blue">{item.name}</h3>
        <p className="mt-1 flex-1 text-sm leading-relaxed text-slate-600">
          {item.description}
        </p>

        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggle(item.id)}
            aria-pressed={selected}
            className={cn(
              "flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition",
              selected
                ? "bg-fort-blue text-white hover:bg-fort-blue-dark"
                : "bg-fort-yellow text-fort-blue hover:brightness-95"
            )}
          >
            {selected ? (
              <>
                <Check className="h-4 w-4" /> Selecionado
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" /> Adicionar
              </>
            )}
          </button>
          <a
            href={buildWhatsappLink(buildRequestMessage([item.name]))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Solicitar ${item.name} no WhatsApp`}
            className="flex items-center justify-center rounded-xl border border-fort-blue/15 p-2.5 text-fort-blue transition hover:border-fort-blue hover:bg-fort-blue hover:text-white"
          >
            <MessageCircle className="h-5 w-5" />
          </a>
        </div>
      </div>
    </article>
  );
}
