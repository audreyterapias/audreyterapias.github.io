"use client";

import { IconCheck } from "@tabler/icons-react";

import { useInView } from "@/hooks/useInView";

const helps = [
  "Aliviar dores musculares e articulares",
  "Reduzir tensões e rigidez",
  "Melhorar a circulação",
  "Favorecer a postura e os movimentos",
  "Promover relaxamento profundo",
];

/** "A Técnica" — explains what Descompressão Tecidual Global is. */
const TecnicaSection = () => {
  const { ref, inView } = useInView();

  return (
    <section
      id="tecnica"
      className="py-24 bg-gradient-to-br from-verde-escuro via-verde-principal to-verde-escuro text-white"
    >
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 ${
          inView ? "animate-in" : "opacity-0"
        }`}
      >
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="font-destaques text-xs uppercase tracking-[0.3em] text-verde-suave mb-4">
              Entenda a técnica
            </p>
            <h2 className="font-titulos text-4xl sm:text-5xl font-semibold mb-6 leading-tight">
              O que é Descompressão
              <span className="block text-verde-suave">Tecidual Global?</span>
            </h2>
            <p className="font-corpo text-white/90 leading-relaxed mb-5">
              É uma técnica terapêutica que busca liberar tensões profundas do
              corpo, promovendo mais mobilidade, equilíbrio e bem-estar.
            </p>
            <p className="font-corpo text-white/90 leading-relaxed mb-5">
              Nosso corpo acumula &ldquo;compressões&rdquo; ao longo do tempo
              devido ao estresse, à má postura, à sobrecarga física, a traumas e
              emoções. A técnica atua restaurando a harmonia dos tecidos e
              ajudando o corpo a funcionar de forma mais leve e equilibrada.
            </p>
            <p className="font-titulos italic text-2xl text-verde-suave">
              Mais leveza para o corpo. Mais equilíbrio para a vida.
            </p>
          </div>

          {/* Checklist card */}
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 sm:p-10 border border-white/20">
            <h3 className="font-titulos text-2xl mb-6">
              Com manobras suaves e específicas, o tratamento ajuda a:
            </h3>
            <ul className="space-y-4">
              {helps.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex-shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-full bg-verde-suave text-verde-escuro">
                    <IconCheck size={16} stroke={3} />
                  </span>
                  <span className="font-corpo text-white/95">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TecnicaSection;
