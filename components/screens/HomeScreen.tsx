'use client';

import React, { useEffect, useState } from 'react';
import { useCart } from '@/lib/cart-context';
import { STUDIO_DATA } from '@/lib/catalog-data';
import { Category } from '@/types/database';

export default function HomeScreen() {
  const { setActiveScreen, setSelectedCatalogId } = useCart();
  const [catalogs, setCatalogs] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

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
      title: "TATUAJES SEMIPERMANENTES",
      subtitle: "DURAN 12-14 DÍAS · 100% INDOLORO",
      image: "/assets/aistudio/slider_h6_1_133626f3.jpg",
      cta: "Ver Catálogos (+450 Diseños)",
      ctaIcon: "photo_library"
    },
    {
      title: "TINTA NATURAL AMAZÓNICA",
      subtitle: "GENIPA AMERICANA · 100% ORGÁNICO",
      image: "/assets/aistudio/slider_h6_1_133626f3.jpg",
      cta: "Conoce más",
      ctaIcon: "eco"
    },
    {
      title: "ENTREGA EN 24-48 HORAS",
      subtitle: "ENVÍOS A TODO EL PERÚ",
      image: "/assets/aistudio/slider_h6_1_133626f3.jpg",
      cta: "Consultar por WhatsApp",
      ctaIcon: "local_shipping"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Cambia cada 5 segundos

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

  return (
    <div className="flex flex-col w-full text-[#F4F1EA]">
      {/* ==========================================
          HERO CAROUSEL SECTION - OVLEM STYLE
      =========================================== */}
      <section className="relative w-full overflow-hidden bg-[#050505] h-[500px] sm:h-[600px] lg:h-[700px] border-b border-[#E63946]/35">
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
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                {/* Overlay gradients */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/60 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-transparent to-[#050505]/40" />
              </div>

              {/* Content */}
              <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-start">
                {/* Label */}
                <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-[2px] bg-[#0C0C0E]/80 backdrop-blur-sm border border-[#E63946]/45 text-[#F4F1EA] text-xs font-bold uppercase tracking-wider mb-6">
                  <span className="w-2 h-2 bg-[#E63946]" />
                  <span>Atelier Semipermanente Clínico · Lima, Perú</span>
                </div>

                {/* Title */}
                <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tight text-[#F4F1EA] leading-[0.94] font-bold mb-4 max-w-4xl animate-fade-in-up">
                  {slide.title}
                  <span className="text-[#E63946]">.</span>
                </h1>

                {/* Subtitle */}
                <p className="font-headline text-sm sm:text-lg lg:text-xl uppercase tracking-wide text-[#F4F1EA] flex items-center gap-2 font-bold pb-3 border-b border-[#E63946] w-fit mb-8 animate-fade-in-up animation-delay-200">
                  <span className="material-symbols-outlined text-[20px] sm:text-[24px] text-[#E63946]">verified_user</span>
                  <span>{slide.subtitle}</span>
                </p>

                {/* CTA Button */}
                <a
                  className="px-8 py-4 rounded-[2px] bg-[#E63946] hover:bg-[#D62839] text-[#F4F1EA] font-bold text-sm sm:text-base uppercase tracking-wider text-center transition-all duration-200 flex items-center justify-center gap-2 animate-fade-in-up animation-delay-400"
                  href="#catalogos-grid"
                >
                  <span className="material-symbols-outlined text-[20px]">{slide.ctaIcon}</span>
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
          FEATURES CARDS (Lo que antes estaba en hero)
      =========================================== */}
      <section className="w-full bg-[#050505] py-8 px-4 sm:px-6 lg:px-8 border-b border-[#E63946]/35">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="p-4 sm:p-5 rounded-[2px] bg-[#0C0C0E] border border-white/20 hover:border-[#E63946]/60 flex flex-col transition-colors duration-200 justify-center">
            <span className="text-[9px] sm:text-[11px] uppercase font-semibold text-[#A6A29A] tracking-wider leading-tight mb-1">Fórmula Activa</span>
            <span className="font-display text-sm sm:text-xl lg:text-2xl uppercase text-[#F4F1EA] font-bold leading-tight">Genipa Americana</span>
          </div>
          <div className="p-4 sm:p-5 rounded-[2px] bg-[#0C0C0E] border border-white/20 hover:border-[#E63946]/60 flex flex-col transition-colors duration-200 justify-center">
            <span className="text-[9px] sm:text-[11px] uppercase font-semibold text-[#A6A29A] tracking-wider leading-tight mb-1">Desarrollo</span>
            <span className="font-display text-sm sm:text-xl lg:text-2xl uppercase text-[#E63946] font-bold leading-tight">24-36 Horas</span>
          </div>
          <div className="p-4 sm:p-5 rounded-[2px] bg-[#0C0C0E] border border-white/20 hover:border-[#E63946]/60 flex flex-col transition-colors duration-200 justify-center">
            <span className="text-[9px] sm:text-[11px] uppercase font-semibold text-[#A6A29A] tracking-wider leading-tight mb-1">Resistencia</span>
            <span className="font-display text-sm sm:text-xl lg:text-2xl uppercase text-[#F4F1EA] font-bold leading-tight">Agua y Sudor</span>
          </div>
          <div className="p-4 sm:p-5 rounded-[2px] bg-[#0C0C0E] border border-white/20 hover:border-[#E63946]/60 flex flex-col transition-colors duration-200 justify-center">
            <span className="text-[9px] sm:text-[11px] uppercase font-semibold text-[#A6A29A] tracking-wider leading-tight mb-1">Sensación</span>
            <span className="font-display text-sm sm:text-xl lg:text-2xl uppercase text-[#E63946] font-bold leading-tight">Cero Dolor</span>
          </div>
        </div>
      </section>

      {/* ==========================================
          CATALOG MATRIX: 7 REAL CATALOGS
      =========================================== */}
      <section className="w-full bg-[#050505] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-20 border-t border-[#E63946]/35" id="catalogos-grid">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          {/* Grid Section Heading */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#E63946] px-3 py-1 rounded-[2px] bg-[#0C0C0E] border-b border-[#E63946]">
                Archivos Flash Oficiales
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-[#F4F1EA] mt-2 leading-[0.96]">
                LOS 7 CATÁLOGOS REALES<span className="text-[#E63946]">.</span>
              </h2>
              <p className="font-body text-[#A6A29A] text-sm sm:text-base max-w-xl mt-3 leading-relaxed">
                Cada catálogo contiene láminas de alta resolución. Añádelos a tu orden o solicita de inmediato por WhatsApp enviando la captura del diseño que deseas.
              </p>
            </div>
            <div className="flex items-center gap-2 text-[#A6A29A] text-xs uppercase font-semibold px-4 py-2 rounded-[2px] bg-[#0C0C0E] border border-white/10 w-fit">
              <span className="material-symbols-outlined text-[18px] text-[#E63946]">sync</span>
              <span>Plantillas listas para estarcido dérmico</span>
            </div>
          </div>

          {/* Matrix of 7 Large-Photo Straight Editorial Cards */}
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
                    className="group relative bg-[#0C0C0E] flex flex-col transition-all duration-300 border border-white/10 hover:border-[#E63946] cursor-pointer overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.6),0_4px_15px_rgba(0,0,0,0.4)] hover:shadow-[0_15px_50px_rgba(0,0,0,0.8),0_8px_25px_rgba(230,57,70,0.4)]"
                    style={{ borderRadius: '3%' }}
                  >
                    {/* Image Container - Fixed aspect ratio 4:5 */}
                    <div className="relative w-full pb-[125%] overflow-hidden bg-[#050505]" style={{ borderRadius: '3% 3% 0 0' }}>
                      <img
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                        alt={catalog.title}
                        src={catalog.cover_image_path || '/designs/placeholder.jpg'}
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 pointer-events-none" />
                      <div className="absolute bottom-3 right-3 px-3 py-1 text-xs uppercase font-bold bg-[#E63946] text-[#F4F1EA]" style={{ borderRadius: '8px' }}>
                        {catalog.badge_label}
                      </div>
                    </div>

                    {/* Content Container - Fixed height for consistency */}
                    <div className="flex flex-col p-6 flex-grow">
                      {/* Title - max 2 lines */}
                      <h3 className="font-display text-2xl font-bold uppercase text-[#F4F1EA] group-hover:text-[#E63946] transition-colors tracking-tight leading-tight line-clamp-2 mb-3">
                        {catalog.title}
                      </h3>
                      
                      {/* Description - max 2 lines */}
                      <p className="font-body text-[#A6A29A] text-sm leading-relaxed line-clamp-2 mb-6 flex-grow">
                        {catalog.description || catalog.subtitle}
                      </p>

                      {/* Button - Always at bottom */}
                      <button
                        className="w-full px-5 py-3 bg-[#E63946] group-hover:bg-[#D62839] text-[#F4F1EA] font-bold text-xs uppercase tracking-wider transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px]"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenCatalog(catalog.id);
                        }}
                        type="button"
                        style={{ borderRadius: '8px' }}
                      >
                        <span className="material-symbols-outlined text-[18px]">photo_library</span>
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
          CÓMO FUNCIONA: 3 PASOS TÁCTICOS
      =========================================== */}
      <section className="w-full bg-[#050505] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-20 border-t border-[#E63946]/35 relative overflow-hidden" id="como-funciona">
        <div className="max-w-7xl mx-auto flex flex-col gap-12 relative z-10">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E63946] px-3 py-1 rounded-[2px] bg-[#0C0C0E] border-b border-[#E63946] w-fit">
              Protocolo Simple y Directo
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-[#F4F1EA] mt-3 leading-[0.96]">
              CÓMO FUNCIONA<span className="text-[#E63946]">.</span>
            </h2>
            <p className="font-body text-[#A6A29A] text-sm sm:text-base max-w-xl mt-1 leading-relaxed">
              Sin intermediarios confusos. Gestionamos tu pedido directamente desde el estudio mediante atención personal por WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Paso 1 */}
            <div className="bg-[#0C0C0E] p-7 sm:p-8 rounded-[2px] flex flex-col justify-between relative group border border-white/10 hover:border-[#E63946] transition-colors duration-200">
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between pb-3 border-b border-[#E63946]/40">
                  <span className="font-display text-6xl font-bold leading-none text-[#E63946]">
                    01
                  </span>
                  <div className="w-11 h-11 rounded-[2px] bg-[#121215] border border-white/10 flex items-center justify-center text-[#E63946]">
                    <span className="material-symbols-outlined text-[24px]">collections_bookmark</span>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-2xl font-bold uppercase text-[#F4F1EA] tracking-tight">
                    Elige tus catálogos
                  </h3>
                  <p className="font-body text-[#A6A29A] text-sm leading-relaxed">
                    Explora las colecciones por zona corporal o temática. Agrega tus favoritos a tu lista de pedido temporal con el botón de carrito.
                  </p>
                </div>
              </div>
              <div className="pt-5 mt-8 border-t border-white/10 text-[#A6A29A] text-xs font-semibold uppercase tracking-wider">
                Paso inicial · Sin registro
              </div>
            </div>

            {/* Paso 2 */}
            <div className="bg-[#0C0C0E] p-7 sm:p-8 rounded-[2px] flex flex-col justify-between relative group border border-white/10 hover:border-[#E63946] transition-colors duration-200">
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between pb-3 border-b border-[#E63946]/40">
                  <span className="font-display text-6xl font-bold leading-none text-[#E63946]">
                    02
                  </span>
                  <div className="w-11 h-11 rounded-[2px] bg-[#121215] border border-white/10 flex items-center justify-center text-[#E63946]">
                    <span className="material-symbols-outlined text-[24px]">photo_camera</span>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-2xl font-bold uppercase text-[#F4F1EA] tracking-tight">
                    Envíame la captura
                  </h3>
                  <p className="font-body text-[#A6A29A] text-sm leading-relaxed">
                    Abre el enlace directo a WhatsApp y mándame la captura del diseño exacto que más te gusta del catálogo para confirmar medidas y escala.
                  </p>
                </div>
              </div>
              <div className="pt-5 mt-8 border-t border-white/10 text-[#A6A29A] text-xs font-semibold uppercase tracking-wider">
                Atención humana inmediata
              </div>
            </div>

            {/* Paso 3 */}
            <div className="bg-[#0C0C0E] p-7 sm:p-8 rounded-[2px] flex flex-col justify-between relative group border border-white/10 hover:border-[#E63946] transition-colors duration-200">
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between pb-3 border-b border-[#E63946]/40">
                  <span className="font-display text-6xl font-bold leading-none text-[#E63946]">
                    03
                  </span>
                  <div className="w-11 h-11 rounded-[2px] bg-[#121215] border border-white/10 flex items-center justify-center text-[#E63946]">
                    <span className="material-symbols-outlined text-[24px]">local_shipping</span>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-2xl font-bold uppercase text-[#F4F1EA] tracking-tight">
                    Reserva y recibe tu tatuaje
                  </h3>
                  <p className="font-body text-[#A6A29A] text-sm leading-relaxed">
                    Coordina tu entrega en Estación del Tren Eléctrico (Lima) o con envío rápido vía Shalom a todo el Perú listo para transferir en piel.
                  </p>
                </div>
              </div>
              <div className="pt-5 mt-8 border-t border-white/10 text-[#E63946] text-xs font-bold uppercase tracking-wider">
                Garantía 12-14 días en piel
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          ENTREGAS Y RESERVA & PAGO POR YAPE
      =========================================== */}
      <section className="w-full bg-[#080809] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-20 border-t border-[#E63946]/35 relative overflow-hidden" id="pagos">
        <div className="max-w-7xl mx-auto flex flex-col gap-12 relative z-10">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E63946] px-3 py-1 rounded-[2px] bg-[#0C0C0E] border-b border-[#E63946] w-fit">
              Logística y Medios de Pago
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-[#F4F1EA] mt-3 leading-[0.96]">
              ENTREGAS, RESERVA Y PAGOS<span className="text-[#E63946]">.</span>
            </h2>
            <p className="font-body text-[#A6A29A] text-sm sm:text-base max-w-xl mt-1 leading-relaxed">
              Facilidad de entrega presencial en Lima Metropolitana y despachos diarios blindados a nivel nacional.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            {/* Delivery Modalities (Span 7) */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Modalidad A: Estación del Tren */}
              <div className="p-6 sm:p-8 rounded-[2px] bg-[#0C0C0E] flex flex-col justify-between gap-6 border border-white/10 hover:border-[#E63946]/50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-[2px] bg-[#E63946] text-[#F4F1EA] shrink-0">
                    <span className="material-symbols-outlined text-[26px]">train</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="font-display text-2xl font-bold uppercase text-[#F4F1EA] tracking-tight">
                        Método A: Estación del Tren Eléctrico (Lima)
                      </h3>
                      <span className="px-3 py-1 rounded-[2px] bg-[#E63946] text-[#F4F1EA] text-xs uppercase font-bold">
                        Reserva con {STUDIO_DATA.trenDeposit}
                      </span>
                    </div>
                    <p className="font-body text-[#A6A29A] text-sm leading-relaxed">
                      Entregas coordinadas en las estaciones principales de la Línea 1 (Gamarra, La Cultura, Angamos, Cabitos, Villa El Salvador y estaciones céntricas).
                    </p>
                    <div className="flex items-center gap-2 mt-1 text-[#A6A29A] text-xs uppercase font-semibold">
                      <span className="material-symbols-outlined text-[16px] text-[#E63946]">schedule</span>
                      <span>{STUDIO_DATA.trenSchedule}</span>
                    </div>
                  </div>
                </div>
                <div className="p-4 rounded-[2px] bg-[#050505] text-[#A6A29A] text-xs border-l-2 border-[#E63946]">
                  <span className="text-[#F4F1EA] font-semibold">Saldo restante:</span> Se abona al momento de recibir el producto en mano en la estación elegida.
                </div>
              </div>

              {/* Modalidad B: Envío Shalom */}
              <div className="p-6 sm:p-8 rounded-[2px] bg-[#0C0C0E] flex flex-col justify-between gap-6 border border-white/10 hover:border-[#E63946]/50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-[2px] bg-[#E63946] text-[#F4F1EA] shrink-0">
                    <span className="material-symbols-outlined text-[26px]">local_shipping</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="font-display text-2xl font-bold uppercase text-[#F4F1EA] tracking-tight">
                        Método B: Envíos por Shalom a todo el Perú
                      </h3>
                      <span className="px-3 py-1 rounded-[2px] bg-[#E63946] text-[#F4F1EA] text-xs uppercase font-bold">
                        Reserva {STUDIO_DATA.shalomDeposit}
                      </span>
                    </div>
                    <p className="font-body text-[#A6A29A] text-sm leading-relaxed">
                      Envíos a todas las agencias Shalom y Olva Courier de provincias (Arequipa, Cusco, Trujillo, Chiclayo, Huancayo, Piura, etc.) o entrega a domicilio.
                    </p>
                    <div className="flex items-center gap-2 mt-1 text-[#A6A29A] text-xs uppercase font-semibold">
                      <span className="material-symbols-outlined text-[16px] text-[#E63946]">inventory_2</span>
                      <span>Embalaje hermético anti-humedad para protección del adhesivo</span>
                    </div>
                  </div>
                </div>
                <div className="p-4 rounded-[2px] bg-[#050505] text-[#A6A29A] text-xs border-l-2 border-[#E63946]">
                  <span className="text-[#F4F1EA] font-semibold">Envío de Clave y Guía:</span> Recibes foto del voucher de envío y código de seguimiento al despachar.
                </div>
              </div>
            </div>

            {/* Yape Module (Span 5) with subtle Coral Diagonal Ribbon */}
            <div className="lg:col-span-5 bg-[#0C0C0E] p-6 sm:p-8 rounded-[2px] flex flex-col justify-between relative overflow-hidden border border-[#E63946]/50">
              <div className="hidden sm:block absolute -top-4 -right-12 w-36 h-24 bg-[#E63946]/20 coral-slash pointer-events-none" />
              <div className="flex flex-col gap-6 relative z-10">
                <div className="flex items-center justify-between pb-3 border-b border-[#E63946]/35">
                  <span className="px-3.5 py-1 rounded-[2px] bg-[#E63946] text-[#F4F1EA] text-xs uppercase font-bold tracking-wider">
                    Yape / Plin Oficial
                  </span>
                  <span className="text-xs uppercase text-[#A6A29A] font-semibold">Sin Comisión</span>
                </div>

                <div className="flex flex-col gap-2 p-6 rounded-[2px] bg-[#050505] border border-white/10">
                  <span className="text-xs uppercase text-[#A6A29A] tracking-wider font-semibold">
                    Número de Yape &amp; Plin:
                  </span>
                  <span className="font-display text-5xl sm:text-6xl text-[#E63946] leading-none tracking-tight font-bold tabular-nums">
                    {STUDIO_DATA.yapeNumber}
                  </span>
                  <div className="pt-4 flex items-center justify-between border-t border-white/10 mt-2">
                    <span className="text-xs text-[#A6A29A]">Titular Oficial:</span>
                    <span className="font-display text-lg text-[#F4F1EA] uppercase font-bold tracking-wide">
                      {STUDIO_DATA.yapeOwner}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-3 font-body text-xs sm:text-sm text-[#A6A29A]">
                  <div className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[#E63946] text-[20px] shrink-0 mt-0.5">check_circle</span>
                    <p>Realiza tu depósito de reserva (S/ 5 para Estación del Tren o 50% para Shalom nacional).</p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[#E63946] text-[20px] shrink-0 mt-0.5">check_circle</span>
                    <p>Toma una captura nítida de tu pantalla con la constancia de pago.</p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[#E63946] text-[20px] shrink-0 mt-0.5">info</span>
                    <p className="text-[#F4F1EA] font-semibold">Envía tu comprobante para confirmar tu reserva al instante.</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 relative z-10">
                <a
                  className="w-full px-6 py-4 rounded-[2px] bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-xs uppercase tracking-wider text-center transition-colors duration-200 flex items-center justify-center gap-2"
                  href={`https://wa.me/${STUDIO_DATA.phone}?text=Hola%20AaronInk%2C%20te%20env%C3%ADo%20mi%20comprobante%20de%20reserva%2E`}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className="material-symbols-outlined text-[20px]">send</span>
                  <span>Enviar comprobante por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
