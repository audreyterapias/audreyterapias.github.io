"use client";

import { IconQuote } from "@tabler/icons-react";

import { useInView } from "@/hooks/useInView";

/**
 * Testimonials.
 * TODO: replace with real patient testimonials once Audrey provides them.
 * These are neutral placeholders so the layout can be reviewed — they are
 * NOT real quotes and should not go live as-is.
 */
const testimonials = [
  {
    quote:
      "Saí da primeira sessão sentindo o corpo muito mais leve. As dores nas costas que me acompanhavam há meses aliviaram de verdade.",
    author: "Paciente",
    detail: "Descompressão Tecidual Global",
  },
  {
    quote:
      "O atendimento é acolhedor do início ao fim. Me senti ouvida e cuidada em cada detalhe.",
    author: "Paciente",
    detail: "Fisioterapia Integrativa",
  },
  {
    quote:
      "Recuperei mobilidade que eu achava que não teria mais. Hoje me movo com muito mais liberdade.",
    author: "Paciente",
    detail: "Descompressão Tecidual Global",
  },
];

/** "Depoimentos" — social proof from patients. */
const DepoimentosSection = () => {
  const { ref, inView } = useInView();

  return (
    <section className="py-24 bg-verde-suave/25">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 ${
          inView ? "animate-in" : "opacity-0"
        }`}
      >
        <div className="text-center mb-16">
          <p className="font-destaques text-xs uppercase tracking-[0.3em] text-verde-principal mb-4">
            Quem já cuidou do corpo aqui
          </p>
          <h2 className="font-titulos text-4xl sm:text-5xl text-verde-escuro font-semibold">
            Histórias de bem-estar
          </h2>
          <div className="w-20 h-[3px] bg-verde-claro mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className="bg-off-white rounded-2xl p-8 border border-bege-escuro/60 shadow-sm flex flex-col"
            >
              <IconQuote size={34} className="text-verde-claro mb-4" />
              <blockquote className="font-corpo text-marrom leading-relaxed italic flex-1">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 pt-4 border-t border-bege-escuro/60">
                <span className="font-titulos text-lg text-verde-escuro block">
                  {t.author}
                </span>
                <span className="font-destaques text-xs uppercase tracking-wider text-verde-principal">
                  {t.detail}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DepoimentosSection;
