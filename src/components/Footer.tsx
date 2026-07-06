import { IconBrandInstagram } from "@tabler/icons-react";

import { NAV_LINKS, site } from "@/lib/site";

/** Site footer — brand, quick links, Instagram and copyright. */
const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-verde-escuro text-white/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <p className="font-titulos text-2xl text-white font-semibold">
              {site.name}
            </p>
            <p className="font-destaques text-[0.65rem] uppercase tracking-[0.28em] text-verde-suave mb-4">
              {site.brand}
            </p>
            <p className="font-corpo text-sm leading-relaxed max-w-xs">
              Descompressão Tecidual Global — mais leveza para o corpo, mais
              equilíbrio para a vida.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-destaques text-xs uppercase tracking-[0.2em] text-verde-suave mb-4">
              Navegação
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-corpo text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-destaques text-xs uppercase tracking-[0.2em] text-verde-suave mb-4">
              Contato
            </h3>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-corpo text-sm hover:text-white transition-colors"
            >
              <IconBrandInstagram size={20} />
              {site.instagram.handle}
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 text-center">
          <p className="font-corpo text-xs text-white/60">
            © {year} {site.name} — {site.role}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
