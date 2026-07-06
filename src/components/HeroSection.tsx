"use client";

import { IconArrowDown, IconBrandInstagram } from "@tabler/icons-react";

import { asset, schedulingUrl, site } from "@/lib/site";

/**
 * Full-height hero. Warm beige-to-sage gradient with the leaf motif,
 * the specialty name in serif display type and the main scheduling CTA.
 */
const HeroSection = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-bege via-off-white to-verde-suave/40"
    >
      {/* Decorative soft blobs */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-verde-suave/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-verde-claro/20 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center pt-28 pb-16">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <p className="font-destaques text-xs sm:text-sm uppercase tracking-[0.3em] text-verde-principal mb-5">
            {site.brand}
          </p>
          <h1 className="font-titulos text-verde-escuro font-semibold leading-[1.05] mb-6">
            <span className="block text-3xl sm:text-4xl text-marrom/80 font-normal tracking-wide">
              Descompressão
            </span>
            <span className="block text-6xl sm:text-7xl lg:text-8xl tracking-tight">
              Tecidual Global
            </span>
          </h1>
          <p className="font-titulos italic text-xl sm:text-2xl text-verde-principal mb-6">
            {site.slogan}
          </p>
          <p className="font-corpo text-base sm:text-lg text-marrom max-w-xl mx-auto lg:mx-0 mb-9 leading-relaxed">
            Uma técnica terapêutica que libera tensões profundas, melhora a
            mobilidade e promove bem-estar físico e emocional. Cada atendimento
            é individualizado, respeitando as necessidades de cada pessoa.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
            <a
              href={schedulingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto font-destaques bg-verde-principal hover:bg-verde-escuro text-white px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-lg text-center"
            >
              Agende sua consulta
            </a>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto font-destaques border-2 border-verde-principal text-verde-principal hover:bg-verde-principal hover:text-white px-8 py-4 rounded-full transition-all duration-300 flex items-center justify-center gap-2"
            >
              <IconBrandInstagram size={20} />
              {site.instagram.handle}
            </a>
          </div>
        </div>

        {/* Portrait */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2.5rem] bg-verde-claro/25 rotate-3"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/images/audrey-descompressao.jpg")}
              alt="Audrey Machado — Descompressão Tecidual Global"
              className="relative rounded-[2.5rem] shadow-2xl w-[300px] sm:w-[380px] lg:w-[440px] object-cover"
            />
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#sobre"
        aria-label="Rolar para saber mais"
        className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center text-verde-principal/70 hover:text-verde-principal transition-colors"
      >
        <IconArrowDown size={22} className="animate-bounce" />
      </a>
    </section>
  );
};

export default HeroSection;
