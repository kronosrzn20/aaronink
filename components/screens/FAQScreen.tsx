'use client';

import React, { useState } from 'react';
import { useCart } from '@/lib/cart-context';

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: '¿Cómo funciona AaronInk?',
    answer: 'A diferencia de la mayoría de los tatuajes temporales, la tinta de AaronInk se absorbe unos milímetros debajo de la piel, lo cual permite que tenga esa textura hiper-realista. Nuestros tatuajes son indoloros y muy fáciles de aplicar.\n\nUna vez aplicados, la tinta reacciona con las proteínas y la queratina de la piel y se oscurece en 2-3 días.'
  },
  {
    question: '¿Nuestra tinta es segura?',
    answer: 'Sí, nuestra tinta es 100% orgánica, no tóxica y segura para la piel. Todos nuestros productos se prueban exhaustivamente para garantizar que cumplan con los requisitos reglamentarios de cosmética y sanidad, asimismo están clínicamente aprobados.\n\nSi te preocupan las alergias en la piel o experimentas molestias después de la aplicación, envíanos un WhatsApp.'
  },
  {
    question: '¿Qué color tomará mi tatuaje?',
    answer: 'En la primera aplicación se verá transparente el tatuaje, ¡pero no te preocupes! En 24 a 36 horas, tu tatuaje se oscurecerá hasta adquirir un tono similar al de uno real con un acabado y textura realista; ¡todo es parte de la magia de AaronInk!'
  },
  {
    question: '¿Los tatuajes de AaronInk son Henna?',
    answer: 'No, nuestra fórmula no contiene ningún derivado de la Henna.\n\nLos nuestros están hechos con una fórmula de tinta patentada que utiliza extracto de plantas amazónicas. Gracias a esta tinta nuestros tatuajes duran más, se ven reales y son resistentes al agua.'
  },
  {
    question: '¿Cuánto dura un tatuaje de AaronInk?',
    answer: 'Nuestros tatuajes pueden durar entre 12 a 14 días. Su duración depende en gran medida de dónde se aplique el tatuaje, sus actividades diarias y la hidratación de la piel. Nuestra tinta se desvanece gradualmente a medida que la piel se regenera naturalmente.'
  },
  {
    question: '¿Pueden hacer diseños personalizados?',
    answer: 'Próximamente. Avisaremos en nuestras redes sociales.'
  },
  {
    question: '¿Qué pasa si quiero quitarme el tatuaje antes del plazo?',
    answer: 'Puedes frotar suavemente la zona del tatuaje con un exfoliante o desmaquillador. Sé delicado con tu piel; es posible que necesites varios intentos para eliminar la tinta por completo.\n\nDe por sí recomendamos esperar 1 semana al menos para poder quitar todo el diseño si no puedes lastimar la piel en el intento de quitártelo.'
  },
  {
    question: '¿Los tatuajes tienen fecha de caducidad?',
    answer: 'Nuestra tinta tiene una vida útil de 9 meses y debe almacenarse en un lugar fresco y seco.'
  },
  {
    question: '¿Cómo puedo cuidar mi tatuaje?',
    answer: 'Una vez aplicado el tatuaje, recomendamos no tener contacto con el agua al menos 10 horas después. Esto con el fin de que la tinta absorba bien en la piel.\n\nPara mayor durabilidad, al bañarte, sudar o nadar, trata de no raspar la zona para que dure más tiempo, si bien el tatuaje es impermeable, recomendamos no frotar bruscamente cuando la zona está húmeda.'
  }
];

export default function FAQScreen() {
  const { setActiveScreen } = useCart();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="flex flex-col w-full text-[#000000] min-h-screen">
      {/* Page Title */}
      <section className="w-full bg-[#F2F2F2] px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-7xl mx-auto text-center">
          {/* Breadcrumb */}
          <nav className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#666] font-medium mb-4">
            <button
              onClick={() => setActiveScreen('home')}
              className="hover:text-[#5b4fb8] transition-colors cursor-pointer"
            >
              Inicio
            </button>
            <span className="text-[#999]">/</span>
            <span className="text-[#000] font-bold">Preguntas frecuentes</span>
          </nav>

          {/* Title */}
          <h1 className="font-display text-4xl sm:text-5xl font-normal text-[#000] tracking-tight">
            Preguntas frecuentes
          </h1>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="w-full bg-[#F2F2F2] px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            {/* Left: Image - Fixed width */}
            <div className="w-full lg:w-auto lg:shrink-0" style={{ maxWidth: '350px' }}>
              <div className="bg-[#f2f2f2] rounded overflow-hidden lg:sticky lg:top-32">
                <img
                  src="/assets/preguntas-frecuentes.webp"
                  alt="FAQ"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            {/* Right: FAQ List - Takes remaining space */}
            <div className="flex-1 w-full">
              <div className="space-y-0">
                {faqData.map((faq, index) => (
                  <div
                    key={index}
                    className="border-b border-[#DDD] last:border-b-0"
                  >
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full flex items-center justify-between py-5 px-0 text-left hover:text-[#000] transition-colors group"
                    >
                      <h3 className="text-base font-normal text-[#000] pr-4">
                        {faq.question}
                      </h3>
                      <span className="material-symbols-outlined text-[20px] text-[#999] shrink-0 transition-transform duration-200" style={{ transform: openIndex === index ? 'rotate(45deg)' : 'rotate(0deg)' }}>
                        add
                      </span>
                    </button>

                    {openIndex === index && (
                      <div className="pb-5 pr-12">
                        <div className="text-sm text-[#666] leading-relaxed whitespace-pre-line">
                          {faq.answer}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
