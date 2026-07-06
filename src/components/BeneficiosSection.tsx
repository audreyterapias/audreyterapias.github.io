"use client";

import {
  IconMoodHeart,
  IconStretching,
  IconSun,
  IconYoga,
} from "@tabler/icons-react";

import { useInView } from "@/hooks/useInView";

const benefits = [
  {
    icon: IconStretching,
    title: "Alívio de dores e tensões",
    text: "Liberação das tensões profundas que geram dor e desconforto no dia a dia.",
  },
  {
    icon: IconYoga,
    title: "Mais mobilidade e flexibilidade",
    text: "O corpo recupera amplitude de movimento e ganha liberdade para se mover.",
  },
  {
    icon: IconMoodHeart,
    title: "Relaxamento profundo",
    text: "Uma pausa restauradora que acalma o corpo e a mente durante a sessão.",
  },
  {
    icon: IconSun,
    title: "Equilíbrio do corpo e da mente",
    text: "Harmonia entre o físico e o emocional para viver com mais leveza.",
  },
];

/** "Benefícios" — the four core outcomes from Audrey's artwork. */
const BeneficiosSection = () => {
  const { ref, inView } = useInView();

  return (
    <section id="beneficios" className="py-24 bg-bege">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 ${
          inView ? "animate-in" : "opacity-0"
        }`}
      >
        <div className="text-center mb-16">
          <p className="font-destaques text-xs uppercase tracking-[0.3em] text-verde-principal mb-4">
            O que você sente
          </p>
          <h2 className="font-titulos text-4xl sm:text-5xl text-verde-escuro font-semibold">
            Benefícios do tratamento
          </h2>
          <div className="w-20 h-[3px] bg-verde-claro mx-auto mt-6" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="group bg-off-white rounded-2xl p-8 text-center border border-bege-escuro/60 hover:border-verde-claro hover:shadow-lg transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-verde-principal text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                <Icon size={30} />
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

export default BeneficiosSection;
