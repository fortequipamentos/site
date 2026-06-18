import { MapPin } from "lucide-react";
import { site } from "@/lib/site";
import { generalWhatsappLink } from "@/lib/whatsapp";

export function CoverageArea() {
  return (
    <section id="cobertura" className="scroll-mt-20 bg-fort-blue/[0.03] py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-2">
        <div>
          <span className="text-sm font-bold uppercase tracking-wider text-fort-yellow-dark">
            Onde atendemos
          </span>
          <h2 className="mt-2 text-2xl font-bold text-fort-blue sm:text-3xl">
            {site.city} e toda a região
          </h2>
          <p className="mt-3 text-slate-600">
            Levamos equipamentos para a sua obra em {site.city} e nas cidades
            vizinhas. Não encontrou a sua cidade na lista? Fala com a gente. É bem
            provável que a gente atenda você também.
          </p>
          <a
            href={generalWhatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-fort-yellow px-5 py-3 font-semibold text-fort-blue transition hover:brightness-95"
          >
            Consultar a minha cidade
          </a>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-2">
          {site.cities.map((city) => (
            <li
              key={city}
              className="flex items-center gap-2 rounded-xl border border-fort-blue/10 bg-white px-4 py-3 text-sm font-medium text-fort-blue"
            >
              <MapPin className="h-4 w-4 shrink-0 text-fort-yellow-dark" />
              {city}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
