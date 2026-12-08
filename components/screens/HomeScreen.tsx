'use client';

import React, { useEffect, useState } from 'react';
import { useCart } from '@/lib/cart-context';
import { STUDIO_DATA } from '@/lib/catalog-data';
import { Category } from '@/types/database';

export default function HomeScreen() {
  const { setActiveScreen, setSelectedCatalogId } = useCart();
  const [catalogs, setCatalogs] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [comparisonPercent, setComparisonPercent] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    loadCatalogs();
  }, []);

  const loadCatalogs = async () => {
    try {
      const res = await fetch('/api/catalogs');
      const data = await res.json();
      setCatalogs(data);
    } catch (error) {
      console.error('Error loading catalogs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenCatalog = (catalogId: number) => {
    setSelectedCatalogId(catalogId.toString());
    setActiveScreen('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      label: "NATURAL",
      title: "Tinta de Origen Amazónico",
      image: "/assets/slider/slide-1.webp",
      cta: "Conoce más",
      ctaIcon: "eco",
      imagePosition: "object-top" // Niño completo desde arriba
    },
    {
      label: "ESTILO EN TU PIEL",
      title: "SIN COMPROMISO",
      image: "/assets/slider/slide-2.jpg",
      cta: "Descubre el tuyo",
      ctaIcon: "search",
      imagePosition: "object-center" // Centrado para ver el tatuaje del brazo
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Image comparison drag handlers
  const handleComparisonStart = (clientX: number, containerRect: DOMRect) => {
    setIsDragging(true);
    updateComparison(clientX, containerRect);
  };

  const handleComparisonMove = (clientX: number, containerRect: DOMRect) => {
    if (isDragging) {
      updateComparison(clientX, containerRect);
    }
  };

  const handleComparisonEnd = () => {
    setIsDragging(false);
  };

  const updateComparison = (clientX: number, containerRect: DOMRect) => {
    const x = clientX - containerRect.left;
    const percent = Math.max(0, Math.min(100, (x / containerRect.width) * 100));
    setComparisonPercent(percent);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    handleComparisonStart(e.clientX, rect);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging) {
      const rect = e.currentTarget.getBoundingClientRect();
      handleComparisonMove(e.clientX, rect);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    handleComparisonStart(e.touches[0].clientX, rect);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (isDragging) {
      const rect = e.currentTarget.getBoundingClientRect();
      handleComparisonMove(e.touches[0].clientX, rect);
    }
  };

  useEffect(() => {
    if (isDragging) {
      const handleMouseUpGlobal = () => handleComparisonEnd();
      window.addEventListener('mouseup', handleMouseUpGlobal);
      window.addEventListener('touchend', handleMouseUpGlobal);
      return () => {
        window.removeEventListener('mouseup', handleMouseUpGlobal);
        window.removeEventListener('touchend', handleMouseUpGlobal);
      };
    }
  }, [isDragging]);

  return (
    <div className="flex flex-col w-full text-[#F4F1EA]">
      {/* ==========================================
          HERO CAROUSEL SECTION - OVLEM STYLE
      =========================================== */}
      <section className="relative w-full overflow-hidden bg-[#050505] h-[500px] sm:h-[450px] lg:h-[480px] border-b border-[#E63946]/35">
        {/* Slides Container */}
        <div className="relative w-full h-full">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className={`w-full h-full object-cover ${slide.imagePosition || 'object-center'}`}
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Content */}
              <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center sm:items-start text-center sm:text-left">
                <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-widest text-white mb-2" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
                  {slide.label}
                </p>

                <h1 className="font-display text-5xl sm:text-4xl lg:text-5xl font-bold text-white leading-[0.95] mb-5 max-w-2xl" style={{ textShadow: '0 2px 12px rgba(0,0,0,0.6)' }}>
                  {slide.title}
                </h1>

                <a
                  className="px-5 py-2.5 rounded-[2px] bg-white hover:bg-gray-100 text-black font-bold text-[11px] sm:text-xs uppercase tracking-wider text-center transition-all duration-200 flex items-center justify-center gap-2"
                  href="#catalogos-grid"
                >
                  <span>{slide.cta}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 items-center justify-center bg-[#0C0C0E]/80 hover:bg-[#E63946] border border-white/20 hover:border-[#E63946] rounded-[2px] text-[#F4F1EA] transition-all duration-200 backdrop-blur-sm"
          aria-label="Slide anterior"
        >
          <span className="material-symbols-outlined text-[28px]">chevron_left</span>
        </button>
        <button
          onClick={nextSlide}
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 items-center justify-center bg-[#0C0C0E]/80 hover:bg-[#E63946] border border-white/20 hover:border-[#E63946] rounded-[2px] text-[#F4F1EA] transition-all duration-200 backdrop-blur-sm"
          aria-label="Siguiente slide"
        >
          <span className="material-symbols-outlined text-[28px]">chevron_right</span>
        </button>

        {/* Dots Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                index === currentSlide
                  ? 'w-10 h-2 bg-[#E63946]'
                  : 'w-2 h-2 bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Ir al slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ==========================================
          MARQUEE SECTION - Infinite scroll
      =========================================== */}
      <section className="w-full bg-black py-3 overflow-hidden border-b border-white/10">
        <div className="flex gap-8 animate-marquee">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="flex gap-8 flex-shrink-0">
              <div className="flex items-center gap-2.5 whitespace-nowrap">
                <span className="text-white text-base sm:text-lg font-display tracking-tight pointer-events-none">
                  Textura hiperrealista
                </span>
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden flex-shrink-0 pointer-events-none">
                  <img
                    src="/assets/icons/hiperrealista.png"
                    alt=""
                    className="w-full h-full object-cover"
                    draggable={false}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2.5 whitespace-nowrap">
                <span className="text-white text-base sm:text-lg font-display tracking-tight pointer-events-none">
                  Variedad de diseños
                </span>
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden flex-shrink-0 pointer-events-none">
                  <img
                    src="/assets/icons/disenos.png"
                    alt=""
                    className="w-full h-full object-cover"
                    draggable={false}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2.5 whitespace-nowrap">
                <span className="text-white text-base sm:text-lg font-display tracking-tight pointer-events-none">
                  100% Natural
                </span>
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden flex-shrink-0 pointer-events-none">
                  <img
                    src="/assets/icons/natural.png"
                    alt=""
                    className="w-full h-full object-cover"
                    draggable={false}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          TU TATUAJE COBRA VIDA - Interactive Comparison (OVLEM Style)
      =========================================== */}
      <section className="w-full bg-black" style={{ paddingTop: '30px', paddingBottom: '30px' }}>
        <div className="max-w-[1920px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row-reverse flex-wrap gap-8 lg:gap-10 items-center">
            {/* Left: Text Content */}
            <div className="w-full lg:flex-1 self-center">
              <div className="mb-3">
                <div className="text-white text-sm sm:text-base lg:text-lg uppercase tracking-tight mb-2 font-semibold">
                  TU TATUAJE COBRA VIDA
                </div>
              </div>

              <div className="mb-4">
                <h2 className="mt-0 mb-4 text-white font-display text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-tight leading-tight">
                  En las primeras 24 horas
                </h2>
              </div>

              <div className="mb-6">
                <div className="text-sm text-gray-300 leading-relaxed">
                  <p>Nuestros tatuajes evolucionan sobre tu piel. Comienzan como un trazo tenue y revelan su tono intenso entre las 24 y 72 horas, alcanzando un acabado hiperrealista que se siente como parte de ti.</p>
                </div>
              </div>

              <div className="flex items-center flex-wrap gap-4">
                <a href="#catalogos-grid" aria-label="Descubre cómo funciona" className="inline-flex no-underline justify-center px-8 sm:px-10 py-2.5 sm:py-3 bg-transparent border border-white text-white hover:bg-white hover:text-black transition-colors font-semibold text-xs sm:text-sm uppercase tracking-wide">
                  Descubre cómo funciona
                </a>
              </div>
            </div>
            
            {/* Right: Interactive Image Comparison */}
            <div className="relative w-full lg:flex-1 self-baseline">
              <div
                className="relative w-full select-none cursor-ew-resize"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
              >
                {/* Base Image (24 hours) */}
                <div className="relative" style={{ aspectRatio: '4/3' }}>
                  <img
                    src="/assets/evolution/banner-24h.webp"
                    alt="banner_image"
                    width="1080"
                    height="1080"
                    loading="lazy"
                    className="w-full h-full object-cover"
                    draggable={false}
                  />
                  <span className="absolute left-4 top-4 sm:left-6 sm:top-6 lg:left-7 lg:top-7 uppercase z-10 px-2.5 py-1.5 sm:px-3 sm:py-2 bg-white text-black pointer-events-none shadow-lg text-[10px] sm:text-xs font-bold tracking-wide">
                    En 24 horas
                  </span>
                </div>

                {/* Overlay Image (72 hours) with clip-path */}
                <div 
                  className="absolute inset-0 z-10 overflow-hidden"
                  style={{
                    clipPath: `inset(0px 0px 0px ${comparisonPercent}%)`
                  }}
                >
                  <div className="relative" style={{ aspectRatio: '4/3' }}>
                    <img
                      src="/assets/evolution/banner-72h.webp"
                      alt="banner_image"
                      width="1080"
                      height="1080"
                      loading="lazy"
                      className="w-full h-full object-cover"
                      draggable={false}
                    />
                    <span className="absolute right-4 bottom-4 sm:right-6 sm:bottom-6 lg:right-7 lg:bottom-7 uppercase z-10 px-2.5 py-1.5 sm:px-3 sm:py-2 bg-white text-black pointer-events-none shadow-lg text-[10px] sm:text-xs font-bold tracking-wide">
                      En 72 horas
                    </span>
                  </div>
                </div>

                {/* Draggable Handle Button */}
                <button
                  type="button"
                  className="absolute inset-y-0 z-20 flex items-center justify-center cursor-ew-resize"
                  style={{
                    left: `${comparisonPercent}%`,
                    marginInlineStart: '-1.4rem'
                  }}
                  aria-label="Comparación"
                >
                  {/* Handle with 3 lines */}
                  <span className="bg-white w-7 h-10 sm:w-8 sm:h-12 inline-flex items-center justify-center relative z-10 text-black shadow-xl">
                    <svg width="10" height="12" viewBox="0 0 10 12" fill="none" className="w-2 h-2.5 sm:w-2.5 sm:h-3">
                      <rect width="2" height="12" rx="1" fill="currentColor"></rect>
                      <rect x="4" width="2" height="12" rx="1" fill="currentColor"></rect>
                      <rect x="8" width="2" height="12" rx="1" fill="currentColor"></rect>
                    </svg>
                  </span>
                  
                  {/* Vertical line behind */}
                  <div 
                    className="absolute top-0 bottom-0 w-[2px] bg-white"
                    style={{ display: 'block' }}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          CATALOG MATRIX: 7 REAL CATALOGS
      =========================================== */}
      <section className="w-full bg-[#F2F2F2] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-20" id="catalogos-grid">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#E63946] px-3 py-1 rounded-[2px] bg-white border-b border-[#E63946]">
                Archivos Flash Oficiales
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-black mt-2 leading-[0.96]">
                LOS 7 CATÁLOGOS REALES<span className="text-[#E63946]">.</span>
              </h2>
              <p className="font-body text-[#666] text-sm sm:text-base max-w-xl mt-3 leading-relaxed">
                Cada catálogo contiene láminas de alta resolución. Añádelos a tu orden o solicita de inmediato por WhatsApp enviando la captura del diseño que deseas.
              </p>
            </div>
            <div className="flex items-center gap-2 text-[#666] text-xs uppercase font-semibold px-4 py-2 rounded-[2px] bg-white border border-[#ddd] w-fit">
              <span className="material-symbols-outlined text-[18px] text-[#E63946]">sync</span>
              <span>Plantillas listas para estarcido dérmico</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              <div className="col-span-full text-center py-12 text-[#A6A29A]">
                Cargando catálogos...
              </div>
            ) : catalogs.length === 0 ? (
              <div className="col-span-full text-center py-12 text-[#A6A29A]">
                No hay catálogos disponibles
              </div>
            ) : (
              catalogs.map((catalog) => {
                return (
                  <article
                    key={catalog.id}
                    id={catalog.slug}
                    onClick={() => handleOpenCatalog(catalog.id)}
                    className="group relative bg-white flex flex-col transition-all duration-300 border border-gray-200 hover:border-[#E63946] cursor-pointer overflow-hidden shadow-md hover:shadow-xl"
                    style={{ borderRadius: '3%' }}
                  >
                    <div className="relative w-full pb-[125%] overflow-hidden bg-gray-100" style={{ borderRadius: '3% 3% 0 0' }}>
                      <img
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                        alt={catalog.title}
                        src={catalog.cover_image_path || '/designs/placeholder.jpg'}
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 right-3 px-3 py-1 text-xs uppercase font-bold bg-[#E63946] text-white" style={{ borderRadius: '8px' }}>
                        {catalog.badge_label}
                      </div>
                    </div>

                    <div className="flex flex-col p-4 md:p-6 flex-grow">
                      <h3 className="font-display text-xl md:text-2xl font-bold uppercase text-black group-hover:text-[#E63946] transition-colors tracking-tight leading-tight line-clamp-2 mb-2">
                        {catalog.title}
                      </h3>
                      
                      <p className="font-body text-[#666] text-xs md:text-sm leading-relaxed line-clamp-2 mb-4 flex-grow">
                        {catalog.description || catalog.subtitle}
                      </p>

                      <button
                        className="w-full px-4 py-2.5 md:px-5 md:py-3 bg-black group-hover:bg-[#E63946] text-white font-bold text-xs uppercase tracking-wider transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenCatalog(catalog.id);
                        }}
                        type="button"
                        style={{ borderRadius: '8px' }}
                      >
                        <span className="material-symbols-outlined text-[16px] md:text-[18px]">photo_library</span>
                        <span>Ver catálogo</span>
                      </button>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* ==========================================
          AARONINK VS OTRAS MARCAS - Comparison Table
      =========================================== */}
      <section className="w-full bg-[#F2F2F2] py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Text Content */}
            <div className="lg:col-span-5">
              <div className="mb-3">
                <span className="text-xs font-bold uppercase tracking-widest text-[#666]">
                  AARONINK VS OTRAS MARCAS
                </span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-6 leading-tight">
                Tatuajes temporales de alta calidad
              </h2>
              
              <div className="space-y-4 text-sm text-[#666] leading-relaxed mb-8">
                <p>
                  Creada con ingredientes 100% orgánicos y seguros, nuestra fórmula vegetal ofrece una experiencia indolora, duradera y completamente natural.
                </p>
                <p>
                  AARONINK no busca imitar, sino reinventar la forma en que te expresas, combinando moda, arte y rebeldía en un solo gesto efímero.
                </p>
              </div>

              <a
                href="#catalogos-grid"
                className="inline-flex items-center justify-center px-8 py-3 bg-black text-white font-bold text-xs uppercase tracking-wide hover:bg-[#E63946] transition-colors"
              >
                Ver todos los tatuajes
              </a>
            </div>

            {/* Right: Comparison Table */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-white border-b border-gray-200">
                      <th className="text-left p-4 font-bold text-sm uppercase tracking-wide text-black"></th>
                      <th className="text-center p-4 font-bold text-sm uppercase tracking-wide bg-black text-white">
                        AARONINK
                      </th>
                      <th className="text-center p-4 font-bold text-sm uppercase tracking-wide text-black">
                        Otras marcas
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    <tr className="border-b border-gray-200">
                      <td className="p-4 text-black font-medium">Dura hasta 2 semanas</td>
                      <td className="p-4 text-center">
                        <span className="text-green-600 text-xl">✓</span>
                      </td>
                      <td className="p-4 text-center">
                        <span className="text-red-500 text-xl">✗</span>
                      </td>
                    </tr>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <td className="p-4 text-black font-medium">Textura hiperrealista</td>
                      <td className="p-4 text-center bg-gray-100">
                        <span className="text-green-600 text-xl">✓</span>
                      </td>
                      <td className="p-4 text-center">
                        <span className="text-red-500 text-xl">✗</span>
                      </td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="p-4 text-black font-medium">Tatuajes personalizados</td>
                      <td className="p-4 text-center">
                        <span className="text-green-600 text-xl">✓</span>
                      </td>
                      <td className="p-4 text-center">
                        <span className="text-red-500 text-xl">✗</span>
                      </td>
                    </tr>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <td className="p-4 text-black font-medium">Fácil aplicación</td>
                      <td className="p-4 text-center bg-gray-100">
                        <span className="text-green-600 text-xl">✓</span>
                      </td>
                      <td className="p-4 text-center">
                        <span className="text-red-500 text-xl">✗</span>
                      </td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="p-4 text-black font-medium">Resistente al agua</td>
                      <td className="p-4 text-center">
                        <span className="text-green-600 text-xl">✓</span>
                      </td>
                      <td className="p-4 text-center">
                        <span className="text-red-500 text-xl">✗</span>
                      </td>
                    </tr>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <td className="p-4 text-black font-medium">Disponible en mangas completas</td>
                      <td className="p-4 text-center bg-gray-100">
                        <span className="text-green-600 text-xl">✓</span>
                      </td>
                      <td className="p-4 text-center">
                        <span className="text-red-500 text-xl">✗</span>
                      </td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="p-4 text-black font-medium">Viral en redes sociales</td>
                      <td className="p-4 text-center">
                        <span className="text-green-600 text-xl">✓</span>
                      </td>
                      <td className="p-4 text-center">
                        <span className="text-red-500 text-xl">✗</span>
                      </td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="p-4 text-black font-medium">Envío rápido</td>
                      <td className="p-4 text-center bg-gray-100">
                        <span className="text-green-600 text-xl">✓</span>
                      </td>
                      <td className="p-4 text-center">
                        <span className="text-red-500 text-xl">✗</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          CÓMO FUNCIONA
      =========================================== */}
      <section className="w-full bg-[#F2F2F2] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-20 relative overflow-hidden" id="como-funciona">
        <div className="max-w-7xl mx-auto flex flex-col gap-12 relative z-10">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E63946] px-3 py-1 rounded-[2px] bg-white border-b border-[#E63946] w-fit">
              Protocolo Simple y Directo
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-black mt-3 leading-[0.96]">
              CÓMO FUNCIONA<span className="text-[#E63946]">.</span>
            </h2>
            <p className="font-body text-[#666] text-sm sm:text-base max-w-xl mt-1 leading-relaxed">
              Sin intermediarios confusos. Gestionamos tu pedido directamente desde el estudio mediante atención personal por WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white p-7 sm:p-8 rounded-[2px] flex flex-col justify-between relative group border border-[#DDD] hover:border-[#E63946] transition-colors duration-200 shadow-sm">
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between pb-3 border-b border-[#E63946]/40">
                  <span className="font-display text-6xl font-bold leading-none text-[#E63946]">
                    01
                  </span>
                  <div className="w-11 h-11 rounded-[2px] bg-[#F8F8F8] border border-[#DDD] flex items-center justify-center text-[#E63946]">
                    <span className="material-symbols-outlined text-[24px]">collections_bookmark</span>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-2xl font-bold uppercase text-black tracking-tight">
                    Elige tus diseños
                  </h3>
                  <p className="font-body text-[#666] text-sm leading-relaxed">
                    Explora los catálogos por zona corporal o temática. Selecciona la cantidad de cada diseño que deseas y agrégalos a tu carrito.
                  </p>
                </div>
              </div>
              <div className="pt-5 mt-8 border-t border-[#DDD] text-[#666] text-xs font-semibold uppercase tracking-wider">
                Paso inicial · Sin registro
              </div>
            </div>

            <div className="bg-white p-7 sm:p-8 rounded-[2px] flex flex-col justify-between relative group border border-[#DDD] hover:border-[#E63946] transition-colors duration-200 shadow-sm">
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between pb-3 border-b border-[#E63946]/40">
                  <span className="font-display text-6xl font-bold leading-none text-[#E63946]">
                    02
                  </span>
                  <div className="w-11 h-11 rounded-[2px] bg-[#F8F8F8] border border-[#DDD] flex items-center justify-center text-[#E63946]">
                    <span className="material-symbols-outlined text-[24px]">shopping_cart_checkout</span>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-2xl font-bold uppercase text-black tracking-tight">
                    Completa tu pedido
                  </h3>
                  <p className="font-body text-[#666] text-sm leading-relaxed">
                    Revisa tu carrito, elige tu punto de entrega (Tren o Shalom) y llena tus datos. Opcionalmente puedes pagar por adelantado con Yape para asegurar tu pedido.
                  </p>
                </div>
              </div>
              <div className="pt-5 mt-8 border-t border-[#DDD] text-[#666] text-xs font-semibold uppercase tracking-wider">
                Pago opcional · También en entrega
              </div>
            </div>

            <div className="bg-white p-7 sm:p-8 rounded-[2px] flex flex-col justify-between relative group border border-[#DDD] hover:border-[#E63946] transition-colors duration-200 shadow-sm">
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between pb-3 border-b border-[#E63946]/40">
                  <span className="font-display text-6xl font-bold leading-none text-[#E63946]">
                    03
                  </span>
                  <div className="w-11 h-11 rounded-[2px] bg-[#F8F8F8] border border-[#DDD] flex items-center justify-center text-[#E63946]">
                    <span className="material-symbols-outlined text-[24px]">local_shipping</span>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-2xl font-bold uppercase text-black tracking-tight">
                    Recibe tu orden confirmada
                  </h3>
                  <p className="font-body text-[#666] text-sm leading-relaxed">
                    Coordina por WhatsApp tu entrega en Estación del Tren (Lima, 4-7PM) o envío Shalom (todo Perú, despacho 3PM) listo para transferir en piel.
                  </p>
                </div>
              </div>
              <div className="pt-5 mt-8 border-t border-[#DDD] text-[#E63946] text-xs font-bold uppercase tracking-wider">
                Garantía 12-14 días en piel
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          ENTREGAS Y RESERVA & PAGO POR YAPE
      =========================================== */}
      <section className="w-full bg-[#F2F2F2] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-20 relative overflow-hidden" id="pagos">
        <div className="max-w-7xl mx-auto flex flex-col gap-12 relative z-10">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E63946] px-3 py-1 rounded-[2px] bg-white border-b border-[#E63946] w-fit">
              Logística y Medios de Pago
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-black mt-3 leading-[0.96]">
              ENTREGAS, RESERVA Y PAGOS<span className="text-[#E63946]">.</span>
            </h2>
            <p className="font-body text-[#666] text-sm sm:text-base max-w-xl mt-1 leading-relaxed">
              Facilidad de entrega presencial en Lima Metropolitana y despachos diarios blindados a nivel nacional.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="p-6 sm:p-8 rounded-[2px] bg-white flex flex-col justify-between gap-6 border border-[#DDD] hover:border-[#E63946]/50 transition-colors shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-[2px] bg-[#E63946] text-white shrink-0">
                    <span className="material-symbols-outlined text-[26px]">train</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="font-display text-2xl font-bold uppercase text-black tracking-tight">
                        Método A: Estación del Tren Eléctrico (Lima)
                      </h3>
                      <span className="px-3 py-1 rounded-[2px] bg-[#E63946] text-white text-xs uppercase font-bold">
                        Envío Gratis
                      </span>
                    </div>
                    <p className="font-body text-[#666] text-sm leading-relaxed">
                      Entregas coordinadas en las estaciones principales de la Línea 1 (Gamarra, La Cultura, Angamos, Cabitos, Villa El Salvador y estaciones céntricas).
                    </p>
                    <div className="flex items-center gap-2 mt-1 text-[#666] text-xs uppercase font-semibold">
                      <span className="material-symbols-outlined text-[16px] text-[#E63946]">schedule</span>
                      <span>{STUDIO_DATA.trenSchedule}</span>
                    </div>
                  </div>
                </div>
                <div className="p-4 rounded-[2px] bg-[#F8F8F8] text-[#666] text-xs border-l-2 border-[#E63946]">
                  <span className="text-black font-semibold">Opciones de pago:</span> Puedes pagar por adelantado con Yape para asegurar tu pedido, o abonar el total al momento de recibir en la estación elegida.
                </div>
              </div>

              <div className="p-6 sm:p-8 rounded-[2px] bg-white flex flex-col justify-between gap-6 border border-[#DDD] hover:border-[#E63946]/50 transition-colors shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-[2px] bg-[#E63946] text-white shrink-0">
                    <span className="material-symbols-outlined text-[26px]">local_shipping</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="font-display text-2xl font-bold uppercase text-black tracking-tight">
                        Método B: Envíos por Shalom a todo el Perú
                      </h3>
                      <span className="px-3 py-1 rounded-[2px] bg-[#E63946] text-white text-xs uppercase font-bold">
                        S/. 1.50 (1 tattoo) · Gratis (2+)
                      </span>
                    </div>
                    <p className="font-body text-[#666] text-sm leading-relaxed">
                      Cobertura nacional a través de la red Shalom. Recibe tu pedido en 24-72h en tu domicilio. Rastrea el envío con el código de tracking que te enviamos al confirmar despacho.
                    </p>
                  </div>
                </div>
                <div className="p-4 rounded-[2px] bg-[#F8F8F8] text-[#666] text-xs border-l-2 border-[#E63946]">
                  <span className="text-black font-semibold">Opciones de pago:</span> Puedes pagar por adelantado con Yape (recomendado para asegurar envío rápido) o coordinar pago contra entrega con el repartidor.
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="p-6 sm:p-8 rounded-[2px] bg-gradient-to-br from-[#722B85] to-[#520E5D] flex flex-col gap-6 border-2 border-[#A850C8]/30">
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shrink-0">
                    <img 
                      src="/assets/yape-logo.png"
                      alt="Yape"
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="font-display text-2xl font-bold text-white">
                      Pago por Yape
                    </h3>
                    <p className="text-white/80 text-sm">
                      Opcional · Asegura tu pedido
                    </p>
                  </div>
                </div>

                <div className="bg-black/30 p-5 rounded-lg flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[20px] text-white">smartphone</span>
                    <span className="text-white font-mono text-lg font-semibold">{STUDIO_DATA.yapeNumber}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[20px] text-white">person</span>
                    <span className="text-white text-sm">{STUDIO_DATA.yapeOwner}</span>
                  </div>
                </div>

                <div className="text-white/80 text-xs leading-relaxed">
                  <p className="mb-2">
                    <span className="font-bold text-white">Paso 1:</span> Agrega tus diseños al carrito y completa el formulario de pedido.
                  </p>
                  <p className="mb-2">
                    <span className="font-bold text-white">Paso 2:</span> Elige tu método de entrega (Tren o Shalom) y revisa el total.
                  </p>
                  <p className="mb-2">
                    <span className="font-bold text-white">Paso 3 (Opcional):</span> Si deseas asegurar tu pedido, realiza el Yape y adjunta la captura del comprobante.
                  </p>
                  <p className="pt-2 border-t border-white/20">
                    <span className="font-bold text-white">También puedes:</span> Pagar en la entrega sin adelantar nada.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-[2px] bg-white border border-[#DDD] flex items-start gap-3 shadow-sm">
                <span className="material-symbols-outlined text-[22px] text-[#E63946] shrink-0">verified</span>
                <p className="text-[#666] text-xs leading-relaxed">
                  <span className="text-black font-semibold">Garantía de autenticidad:</span> Todos nuestros tatuajes son originales del estudio con tinta orgánica certificada. Duración promedio de 12-14 días visibles en piel.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
