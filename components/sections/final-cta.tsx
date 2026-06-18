import { MessageCircle, Phone } from "lucide-react";
import { DotPattern } from "@/components/ui/dot-pattern";
import { site } from "@/lib/site";
import { generalWhatsappLink } from "@/lib/whatsapp";

export function FinalCta() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="relative overflow-hidden rounded-3xl bg-fort-blue px-6 py-12 text-center sm:px-12 sm:py-16">
          <DotPattern className="fill-white/10 [mask-image:radial-gradient(420px_circle_at_center,white,transparent)]" />
          <div className="relative">
            <h2 className="text-2xl font-extrabold text-white sm:text-4xl">
              Pronto para começar sua obra?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-white/80">
              Peça seu orçamento agora pelo WhatsApp. Atendimento rápido em{" "}
              {site.city} e região.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={generalWhatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-7 py-3.5 font-bold text-white transition hover:brightness-95 sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                Solicitar orçamento
              </a>
              <a
                href={`tel:+${site.whatsappNumber}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-fort-yellow px-7 py-3.5 font-bold text-fort-blue transition hover:brightness-95 sm:w-auto"
              >
                <Phone className="h-5 w-5" />
                {site.whatsappDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
