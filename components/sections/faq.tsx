import { Plus } from "lucide-react";
import { faq } from "@/lib/faq";

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4">
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-fort-yellow-dark">
            Dúvidas frequentes
          </span>
          <h2 className="mt-2 text-2xl font-bold text-fort-blue sm:text-3xl">
            Tudo o que você precisa saber
          </h2>
        </div>

        <div className="mt-8 divide-y divide-fort-blue/10 overflow-hidden rounded-2xl border border-fort-blue/10">
          {faq.map((item) => (
            <details key={item.q} className="group bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-fort-blue transition hover:bg-fort-blue/[0.02]">
                {item.q}
                <Plus className="h-5 w-5 shrink-0 text-fort-yellow-dark transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <div className="px-5 pb-5 pt-0 text-slate-600">
                <p className="whitespace-pre-line leading-relaxed">{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
