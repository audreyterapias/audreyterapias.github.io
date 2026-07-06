"use client";

import { schedulingUrl } from "@/lib/site";
import { useInView } from "@/hooks/useInView";

const steps = [
  {
    number: "01",
    title: "Avaliação individual",
    text: "Uma conversa para entender sua história, suas queixas e seus objetivos. Cada corpo conta uma história diferente.",
  },
  {
    number: "02",
    title: "Sessão personalizada",
    text: "Com manobras suaves e específicas, trabalhamos a liberação das tensões respeitando o seu tempo e os seus limites.",
  },
  {
    number: "03",
    title: "Mais leveza no dia a dia",
    text: "Sessão após sessão, o corpo volta a funcionar de forma mais leve, equilibrada e livre de compressões.",
  },
];

/** "Atendimento" — how a treatment journey unfolds, plus a CTA. */
const AtendimentoSection = () => {
  const { ref, inView } = useInView();

  return (
    <section id="atendimento" className="py-24 bg-off-white">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 ${
          inView ? "animate-in" : "opacity-0"
        }`}
      >
        <div className="text-center mb-16">
          <p className="font-destaques text-xs uppercase tracking-[0.3em] text-verde-principal mb-4">
            Como funciona
          </p>
          <h2 className="font-titulos text-4xl sm:text-5xl text-verde-escuro font-semibold">
            Um cuidado feito para você
          </h2>
          <p className="font-corpo text-marrom max-w-2xl mx-auto mt-5">
            Cada atendimento é individualizado, respeitando as necessidades de
            cada paciente.
          </p>
          <div className="w-20 h-[3px] bg-verde-claro mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {steps.map((step) => (
            <div key={step.number} className="relative text-center px-4">
              <span className="font-titulos text-6xl text-verde-suave/70 block mb-3">
                {step.number}
              </span>
              <h3 className="font-titulos text-2xl text-verde-escuro mb-3">
                {step.title}
              </h3>
              <p className="font-corpo text-marrom text-sm leading-relaxed">
                {step.text}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href={schedulingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-destaques bg-verde-principal hover:bg-verde-escuro text-white px-9 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-lg"
          >
            Quero agendar minha sessão
          </a>
        </div>
      </div>
    </section>
  );
};

export default AtendimentoSection;
