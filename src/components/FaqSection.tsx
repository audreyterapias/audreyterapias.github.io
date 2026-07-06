"use client";

import { useState } from "react";

import { IconChevronDown } from "@tabler/icons-react";

import { useInView } from "@/hooks/useInView";

const faqs = [
  {
    q: "O que é a Descompressão Tecidual Global?",
    a: "É uma técnica terapêutica que libera tensões profundas do corpo por meio de manobras suaves e específicas, promovendo mais mobilidade, equilíbrio e bem-estar físico e emocional.",
  },
  {
    q: "Preciso estar com dor para fazer o tratamento?",
    a: "Não. Além de aliviar dores e tensões, a técnica também é indicada para quem busca relaxamento profundo, mais mobilidade e um cuidado preventivo com o corpo.",
  },
  {
    q: "Como é a primeira sessão?",
    a: "Começamos com uma avaliação individual para entender sua história, suas queixas e seus objetivos. A partir daí, o atendimento é totalmente personalizado para as suas necessidades.",
  },
  {
    q: "Quantas sessões são necessárias?",
    a: "Depende de cada pessoa e de cada objetivo. Como o atendimento é individualizado, isso é conversado ao longo do acompanhamento, respeitando o seu tempo e a resposta do seu corpo.",
  },
  {
    q: "Como faço para agendar?",
    a: "É só entrar em contato pelo Instagram para combinarmos o melhor horário. Será um prazer cuidar de você.",
  },
];

/** "FAQ" — expandable answers to common questions. */
const FaqSection = () => {
  const { ref, inView } = useInView();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 bg-bege">
      <div
        ref={ref}
        className={`max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 ${
          inView ? "animate-in" : "opacity-0"
        }`}
      >
        <div className="text-center mb-14">
          <p className="font-destaques text-xs uppercase tracking-[0.3em] text-verde-principal mb-4">
            Ainda com dúvidas?
          </p>
          <h2 className="font-titulos text-4xl sm:text-5xl text-verde-escuro font-semibold">
            Perguntas frequentes
          </h2>
          <div className="w-20 h-[3px] bg-verde-claro mx-auto mt-6" />
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className="bg-off-white rounded-2xl border border-bege-escuro/60 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 text-left px-6 py-5"
                  aria-expanded={isOpen}
                >
                  <span className="font-titulos text-lg text-verde-escuro">
                    {faq.q}
                  </span>
                  <IconChevronDown
                    size={22}
                    className={`flex-shrink-0 text-verde-principal transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="font-corpo text-marrom leading-relaxed px-6 pb-6">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
