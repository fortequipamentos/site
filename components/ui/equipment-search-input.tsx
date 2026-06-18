"use client";

import { Search, X } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { useAutoResizeTextarea } from "@/components/hooks/use-auto-resize-textarea";

interface EquipmentSearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

/**
 * Campo de busca de equipamentos — adaptado do hero "AIInputWithSearch".
 * Visual moderno (textarea auto-resize), sem upload/IA: serve para filtrar o catálogo.
 */
export function EquipmentSearchInput({
  value,
  onChange,
  placeholder = "O que você precisa alugar? Ex: betoneira, andaime, gerador...",
  className,
}: EquipmentSearchInputProps) {
  const { textareaRef, adjustHeight } = useAutoResizeTextarea({
    minHeight: 56,
    maxHeight: 120,
  });

  return (
    <div className={cn("w-full", className)}>
      <div className="relative mx-auto w-full max-w-2xl">
        <div className="relative flex items-center rounded-2xl border border-fort-blue/15 bg-white shadow-lg shadow-fort-blue/5 ring-1 ring-black/[0.02] transition focus-within:border-fort-yellow focus-within:ring-2 focus-within:ring-fort-yellow/40">
          <Search
            className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-fort-blue/50"
            aria-hidden
          />
          <Textarea
            value={value}
            placeholder={placeholder}
            aria-label="Buscar equipamentos para alugar"
            className="min-h-[56px] w-full resize-none rounded-2xl border-none bg-transparent py-4 pl-14 pr-12 text-base leading-snug text-fort-blue placeholder:text-fort-blue/40 focus-visible:ring-0"
            ref={textareaRef}
            rows={1}
            onChange={(e) => {
              onChange(e.target.value);
              adjustHeight();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) e.preventDefault();
            }}
          />
          {value && (
            <button
              type="button"
              onClick={() => {
                onChange("");
                adjustHeight(true);
              }}
              aria-label="Limpar busca"
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-fort-blue/40 transition hover:bg-fort-blue/5 hover:text-fort-blue"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
