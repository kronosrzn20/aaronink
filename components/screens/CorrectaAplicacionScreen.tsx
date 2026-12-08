'use client';

import React from 'react';
import { useCart } from '@/lib/cart-context';

interface Step {
  number: number;
  title: string;
  description: string;
  image: string;
  imagePosition: 'left' | 'right';
  bgColor: 'white' | 'gray';
  buttonText: string;
  buttonStyle: 'primary' | 'outline';
}

const steps: Step[] = [
  {
    number: 1,
    title: 'PASO 1',
    description: 'Limpia bien la zona donde te pondrás el tatuaje, debemos asegurarnos que no haya vellosidad ni piel muerta, ya que esto podría perjudicar la absorción de la piel.',
    image: '/assets/aplicacion/1.jpeg',
    imagePosition: 'right',
    bgColor: 'white',
    buttonText: 'Descubre la tuya',
    buttonStyle: 'primary'
  },
  {
    number: 2,
    title: 'PASO 2',
    description: 'Si tu piel es muy seca, recomendamos aplicar crema hidratante 1 hora antes de ponerte el tatuaje. Esto ayudará a que la tinta se absorba mejor.',
    image: '/assets/aplicacion/2.jpeg',
    imagePosition: 'left',
    bgColor: 'gray',
    buttonText: 'Descubre la tuya',
    buttonStyle: 'outline'
  },
  {
    number: 3,
    title: 'PASO 3',
    description: 'Quitamos el envoltorio y luego la segunda lámina que cubre la tinta. Debemos tener cuidado de no mojar ni ensuciar la hoja en este paso.',
    image: '/assets/aplicacion/3.jpeg',
    imagePosition: 'right',
    bgColor: 'white',
    buttonText: 'Descubre la tuya',
    buttonStyle: 'primary'
  },
  {
    number: 4,
    title: 'PASO 4',
    description: 'Coloca el tatuaje con el lado adhesivo pegado a la piel (con el lado de AaronInk hacia arriba). Encaja con cuidado el tatuaje en la zona elegida y encuadra si es necesario.',
    image: '/assets/aplicacion/4.jpeg',
    imagePosition: 'left',
    bgColor: 'gray',
    buttonText: 'Descubre la tuya',
    buttonStyle: 'outline'
  },
  {
    number: 5,
    title: 'PASO 5',
    description: 'Con una tela/papel húmedo o spray de agua humedecemos la zona del papel. Luego, aplica presión uniforme (sin mover) durante 50 segundos hasta que esté completamente pegado.\n\nNo es necesario poner mucha agua, ya que podría resbalarse el papel y perjudicar el acabado final.',
    image: '/assets/aplicacion/5.jpeg',
    imagePosition: 'right',
    bgColor: 'white',
    buttonText: 'Descubre la tuya',
    buttonStyle: 'primary'
  },
  {
    number: 6,
    title: 'PASO 6',
    description: 'Después levanta y comprueba que todo el diseño esté en la piel. Se verá transparente, no raspes ni mojes la zona.',
    image: '/assets/aplicacion/6.jpeg',
    imagePosition: 'left',
    bgColor: 'gray',
    buttonText: 'Descubre la tuya',
    buttonStyle: 'outline'
  },
  {
    number: 7,
    title: 'PASO 7',
    description: '¡Solo esperar! El tatuaje se verá transparente e irá tornándose oscuro en 3 días aproximadamente (dependiendo de cada piel).',
    image: '/assets/aplicacion/7.jpeg',
    imagePosition: 'right',
    bgColor: 'white',
    buttonText: 'Recomendaciones Generales',
    buttonStyle: 'primary'
  }
];

export default function CorrectaAplicacionScreen() {
  const { setActiveScreen } = useCart();

  return (
    <div className="flex flex-col w-full text-[#000000] min-h-screen">
      {/* Page Title */}
      <section className="w-full bg-[#F2F2F2] px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-7xl mx-auto text-center">
          {/* Breadcrumb */}
          <nav className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#666] font-medium mb-4">
            <button
              onClick={() => setActiveScreen('home')}
              className="hover:text-[#E63946] transition-colors cursor-pointer"
            >
              Inicio
            </button>
            <span className="text-[#999]">/</span>
            <span className="text-[#000] font-bold">Correcta Aplicación</span>
          </nav>
        </div>
      </section>

      {/* Intro Section */}
      <section className="w-full bg-[#F2F2F2] px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#000] mb-4">
            ¡Proceso de aplicación súper fácil!
          </h1>
          <p className="text-base text-[#666]">
            <strong>Sigue estos pasos para una correcta coloración de tu tatuaje temporal.</strong>
          </p>
        </div>
      </section>

      {/* Steps */}
      {steps.map((step, index) => (
        <section
          key={index}
          className={`w-full px-4 sm:px-6 lg:px-8 py-16 ${
            step.bgColor === 'gray' ? 'bg-[#F2F2F2]' : 'bg-white'
          }`}
        >
          <div className="max-w-7xl mx-auto">
            <div
              className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${
                step.imagePosition === 'left' ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Text Content */}
              <div
                className={`${
                  step.imagePosition === 'right' ? 'order-1' : 'order-1 md:order-2'
                }`}
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-[#000] mb-6">
                  {step.title}
                </h2>
                <p className="text-base text-[#666] leading-relaxed mb-8 whitespace-pre-line">
                  {step.description}
                </p>
                <button
                  onClick={() => {
                    if (step.number === 7) {
                      // Last step goes to home
                      setActiveScreen('home');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else {
                      setActiveScreen('home');
                      setTimeout(() => {
                        const el = document.getElementById('catalogos-grid');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    }
                  }}
                  className={`px-8 py-3 rounded text-sm font-semibold transition-colors ${
                    step.buttonStyle === 'primary'
                      ? 'bg-[#000] text-white hover:bg-[#333]'
                      : 'bg-transparent text-[#000] border-2 border-[#000] hover:bg-[#000] hover:text-white'
                  }`}
                >
                  {step.buttonText}
                </button>
              </div>

              {/* Image */}
              <div
                className={`${
                  step.imagePosition === 'right' ? 'order-2' : 'order-2 md:order-1'
                }`}
              >
                <div className="rounded overflow-hidden">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-auto object-cover"
                    onError={(e) => {
                      // Fallback if image doesn't exist
                      e.currentTarget.src = '/designs/placeholder.jpg';
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
