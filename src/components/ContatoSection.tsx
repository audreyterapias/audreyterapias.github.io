"use client";

import {
  IconBrandInstagram,
  IconBrandWhatsapp,
  IconMail,
  IconMapPin,
} from "@tabler/icons-react";

import { hasWhatsApp, schedulingUrl, site } from "@/lib/site";
import { useInView } from "@/hooks/useInView";

/**
 * "Contato" — funnels visitors to Audrey's channels. Instagram is the
 * primary channel today; WhatsApp / e-mail / address render automatically
 * once they are filled in `lib/site.ts`.
 */
const ContatoSection = () => {
  const { ref, inView } = useInView();

  const channels = [
    hasWhatsApp && {
      icon: IconBrandWhatsapp,
      label: "WhatsApp",
      value: site.whatsapp.number,
      href: schedulingUrl(),
    },
    site.email && {
      icon: IconMail,
      label: "E-mail",
      value: site.email,
      href: `mailto:${site.email}`,
    },
    site.address && {
      icon: IconMapPin,
      label: "Atendimento",
      value: site.address,
      href: undefined,
    },
  ].filter(Boolean) as {
    icon: typeof IconMail;
    label: string;
    value: string;
    href?: string;
  }[];

  return (
    <section
      id="contato"
      className="py-24 bg-gradient-to-br from-verde-escuro via-verde-principal to-verde-escuro text-white"
    >
      <div
        ref={ref}
        className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center ${
          inView ? "animate-in" : "opacity-0"
        }`}
      >
        <p className="font-destaques text-xs uppercase tracking-[0.3em] text-verde-suave mb-4">
          Vamos conversar
        </p>
        <h2 className="font-titulos text-4xl sm:text-5xl font-semibold mb-6 leading-tight">
          Cuidar do corpo é honrar a vida.
          <span className="block font-titulos italic text-verde-suave mt-2">
            Sinta a diferença.
          </span>
        </h2>
        <p className="font-corpo text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed">
          Entre em contato para tirar suas dúvidas e agendar a sua sessão de
          Descompressão Tecidual Global. Será um prazer cuidar de você.
        </p>

        {/* Primary CTA — Instagram */}
        <a
          href={site.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 font-destaques bg-white text-verde-escuro hover:bg-verde-suave px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-lg mb-4"
        >
          <IconBrandInstagram size={24} />
          Chamar no Instagram {site.instagram.handle}
        </a>

        {/* Additional channels — appear once configured in lib/site.ts */}
        {channels.length > 0 && (
          <div className="mt-10 grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {channels.map(({ icon: Icon, label, value, href }) => {
              const inner = (
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 h-full flex flex-col items-center gap-2">
                  <Icon size={26} className="text-verde-suave" />
                  <span className="font-destaques text-xs uppercase tracking-wider text-verde-suave">
                    {label}
                  </span>
                  <span className="font-corpo text-white/95 text-sm break-words">
                    {value}
                  </span>
                </div>
              );
              return href ? (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:scale-105 transition-transform"
                >
                  {inner}
                </a>
              ) : (
                <div key={label}>{inner}</div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default ContatoSection;
