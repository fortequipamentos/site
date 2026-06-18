import Image from "next/image";
import { MapPin, Clock, MessageCircle, Mail } from "lucide-react";
import { site } from "@/lib/site";
import { generalWhatsappLink } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="bg-fort-blue-dark text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3">
        <div>
          <Image
            src="/logos/logo-branca.png"
            alt={site.name}
            width={170}
            height={48}
            className="h-10 w-auto"
          />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            {site.tagline}. Betoneiras, andaimes, compactadores, marteletes,
            geradores e muito mais.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-fort-yellow">
            Contato
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={generalWhatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition hover:text-white"
              >
                <MessageCircle className="h-4 w-4 text-fort-yellow" />
                {site.whatsappDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-fort-yellow" />
              {site.email}
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-fort-yellow" />
              {site.city}, {site.state} e região
            </li>
            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-fort-yellow" />
              {site.hours}
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-fort-yellow">
            Navegação
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href="#equipamentos" className="transition hover:text-white">
                Equipamentos
              </a>
            </li>
            <li>
              <a href="#como-funciona" className="transition hover:text-white">
                Como funciona
              </a>
            </li>
            <li>
              <a href="#diferenciais" className="transition hover:text-white">
                Diferenciais
              </a>
            </li>
            <li>
              <a href="#cobertura" className="transition hover:text-white">
                Área de cobertura
              </a>
            </li>
            <li>
              <a href="#faq" className="transition hover:text-white">
                Dúvidas frequentes
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
          </p>
          <p>Aluguel de equipamentos para construção em {site.city} e região.</p>
        </div>
      </div>
    </footer>
  );
}
