"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, ShoppingCart } from "lucide-react";
import { useSite } from "@/components/site-provider";
import { buildWhatsappLink, buildRequestMessage } from "@/lib/whatsapp";

export function RequestCart() {
  const { selectedItems, remove, clear } = useSite();
  const count = selectedItems.length;
  const link = buildWhatsappLink(
    buildRequestMessage(selectedItems.map((e) => e.name))
  );

  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed inset-x-0 bottom-0 z-50 px-3 pb-3 sm:px-4 sm:pb-4"
        >
          <div className="mx-auto max-w-3xl rounded-2xl border border-fort-blue/10 bg-white/95 p-3 shadow-2xl shadow-fort-blue/20 backdrop-blur sm:p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-fort-blue text-white">
                  <ShoppingCart className="h-5 w-5" />
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-fort-yellow text-xs font-bold text-fort-blue">
                    {count}
                  </span>
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-fort-blue">
                    {count} {count === 1 ? "equipamento" : "equipamentos"} selecionado
                    {count === 1 ? "" : "s"}
                  </p>
                  <p className="truncate text-xs text-slate-500">
                    {selectedItems.map((e) => e.name).join(", ")}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={clear}
                  className="hidden rounded-lg px-3 py-2 text-sm font-medium text-slate-500 transition hover:bg-slate-100 hover:text-fort-blue sm:block"
                >
                  Limpar
                </button>
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white transition hover:brightness-95 sm:px-5"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span className="hidden sm:inline">Solicitar no WhatsApp</span>
                  <span className="sm:hidden">Solicitar</span>
                </a>
              </div>
            </div>

            {/* chips removíveis */}
            <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-100 pt-3">
              {selectedItems.map((e) => (
                <span
                  key={e.id}
                  className="inline-flex items-center gap-1.5 rounded-full bg-fort-blue/5 py-1 pl-3 pr-1.5 text-xs font-medium text-fort-blue"
                >
                  {e.name}
                  <button
                    type="button"
                    onClick={() => remove(e.id)}
                    aria-label={`Remover ${e.name}`}
                    className="flex h-4 w-4 items-center justify-center rounded-full bg-fort-blue/10 transition hover:bg-fort-blue hover:text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
