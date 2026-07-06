"use client";

import { IconHeartHandshake, IconLeaf, IconUserHeart } from "@tabler/icons-react";

import { useInView } from "@/hooks/useInView";
import { site } from "@/lib/site";

const values = [
  {
    icon: IconUserHeart,
    title: "Atendimento humanizado",
    text: "Escuta atenta e cuidado individualizado, respeitando o tempo e os limites de cada pessoa.",
  },
  {
    icon: IconLeaf,
    title: "Olhar integrativo",
    text: "O corpo tratado como um todo — físico e emocional caminhando juntos rumo ao equilíbrio.",
  },
  {
    icon: IconHeartHandshake,
    title: "Compromisso com você",
    text: "Profissionalismo e respeito como base de cada sessão, do primeiro contato ao resultado.",
  },
];

/** "Sobre" — introduces Audrey and her approach to therapy. */
const SobreSection = () => {
  const { ref, inView } = useInView();

  return (
    <section id="sobre" className="py-24 bg-off-white">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 ${
          inView ? "animate-in" : "opacity-0"
        }`}
      >
        <div className="text-center mb-16">
          <p className="font-destaques text-xs uppercase tracking-[0.3em] text-verde-principal mb-4">
            Quem cuida de você
          </p>
          <h2 className="font-titulos text-4xl sm:text-5xl text-verde-escuro font-semibold">
            {site.name}
          </h2>
          <div className="w-20 h-[3px] bg-verde-claro mx-auto mt-6" />
        </div>

        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="font-corpo text-lg text-marrom leading-relaxed mb-5">
            {site.role} dedicada à{" "}
            <span className="text-verde-principal font-semibold">
              Fisioterapia Integrativa
            </span>{" "}
            e à técnica de Descompressão Tecidual Global, Audrey acredita que
            cuidar do corpo é honrar a vida.
          </p>
          <p className="font-corpo text-lg text-marrom leading-relaxed">
            Com manobras suaves e específicas, seu trabalho busca liberar as
            tensões que acumulamos ao longo do tempo e devolver ao corpo mais
            leveza, mobilidade e equilíbrio — sempre com um atendimento próximo
            e personalizado.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {values.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="bg-bege rounded-2xl p-8 text-center border border-bege-escuro/60 hover:shadow-md transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-verde-suave/40 text-verde-principal mb-5">
                <Icon size={28} />
              </div>
              <h3 className="font-titulos text-xl text-verde-escuro mb-3">
                {title}
              </h3>
              <p className="font-corpo text-marrom text-sm leading-relaxed">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SobreSection;
