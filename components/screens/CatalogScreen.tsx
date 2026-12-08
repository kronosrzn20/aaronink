'use client';

import React, { useState, useEffect } from 'react';
import { useCart } from '@/lib/cart-context';
import { STUDIO_DATA } from '@/lib/catalog-data';
import LightboxModal from '@/components/LightboxModal';
import ProductQuickView from '@/components/ProductQuickView';
import { Category } from '@/types/database';

interface Design {
  id: number;
  code: string;
  title: string;
  description: string | null;
  category_id: number;
  category_title: string;
  category_slug: string;
  image_path: string | null;
  in_stock: boolean;
  price: number;
}

export default function CatalogScreen() {
  const {
    addToCart,
    setActiveScreen,
    selectedCatalogId,
    setSelectedCatalogId,
    cart,
  } = useCart();

  const [catalogs, setCatalogs] = useState<Category[]>([]);
  const [currentCatalog, setCurrentCatalog] = useState<Category | null>(null);
  const [designs, setDesigns] = useState<Design[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<'all'>('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [selectedDesign, setSelectedDesign] = useState<Design | null>(null);

  useEffect(() => {
    loadCatalogs();
  }, []);

  useEffect(() => {
    if (selectedCatalogId && catalogs.length > 0) {
      const catalog = catalogs.find((c) => c.id.toString() === selectedCatalogId);
      if (catalog) {
        setCurrentCatalog(catalog);
        loadDesigns(catalog.id);
      }
    }
  }, [selectedCatalogId, catalogs]);

  const loadCatalogs = async () => {
    try {
      const res = await fetch('/api/catalogs');
      const data = await res.json();
      setCatalogs(data);
      
      // Si no hay catálogo seleccionado, seleccionar el primero
      if (!selectedCatalogId && data.length > 0) {
        setSelectedCatalogId(data[0].id.toString());
      }
    } catch (error) {
      console.error('Error loading catalogs:', error);
    }
  };

  const loadDesigns = async (categoryId: number) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/designs?category_id=${categoryId}`);
      const data = await res.json();
      setDesigns(data);
    } catch (error) {
      console.error('Error loading designs:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredDesigns = designs; // Ya vienen filtrados por stock desde la API

  const handleOpenLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const handleOpenQuickView = (design: Design) => {
    setSelectedDesign(design);
    setIsQuickViewOpen(true);
  };

  const handleAddDesignToCart = (e: React.MouseEvent, design: Design) => {
    e.stopPropagation();
    addToCart({
      id: design.id.toString(),
      title: design.title,
      subtitle: currentCatalog?.title || '',
      image: design.image_path || '',
      price: design.price || 0,
    });
  };

  if (!currentCatalog) {
    return (
      <div className="flex items-center justify-center min-h-screen text-[#F4F1EA]">
        Cargando catálogo...
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full text-[#000000]">
      {/* Hero Image Banner - Cover Image del Catálogo */}
      <section className="relative w-full h-64 sm:h-80 md:h-96 overflow-hidden">
        <img
          src={currentCatalog.cover_image_path || '/designs/placeholder.jpg'}
          alt={currentCatalog.title}
          className="w-full h-full object-cover object-center"
        />
        {/* Overlay gradient para legibilidad */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent" />
        
        {/* Badge y título sobre la imagen */}
        <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-8">
          <div className="max-w-7xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[2px] bg-[#E63946] text-[#F4F1EA] text-xs font-bold uppercase tracking-wider mb-3">
              <span className="material-symbols-outlined text-[16px]">collections_bookmark</span>
              <span>{currentCatalog.badge_label}</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-[#F4F1EA] leading-none">
              {currentCatalog.title}<span className="text-[#E63946]">.</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Top Specimen Header */}
      <section className="relative w-full bg-[#F2F2F2] px-4 sm:px-6 lg:px-8 py-10 md:py-12 overflow-hidden border-b border-[#DDD]">
        <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-7">
          {/* Breadcrumb & Catalog Switcher Dropdown */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#666] font-medium">
              <button
                onClick={() => setActiveScreen('home')}
                className="hover:text-[#E63946] transition-colors cursor-pointer"
              >
                Inicio
              </button>
              <span className="text-[#999]">/</span>
              <button
                onClick={() => setActiveScreen('home')}
                className="hover:text-[#E63946] transition-colors cursor-pointer"
              >
                Catálogos
              </button>
              <span className="text-[#999]">/</span>
              <span className="text-[#000] font-bold">{currentCatalog.title}</span>
            </nav>

            {/* Rapid Switcher for All 7 Real Catalogs */}
            <div className="relative inline-flex items-center bg-white rounded-[2px] px-4 py-2.5 gap-2.5 border border-[#DDD] w-full sm:w-auto">
              <span className="material-symbols-outlined text-[#E63946] text-[18px] shrink-0">folder_open</span>
              <label className="sr-only" htmlFor="catalogSwitcher">
                Cambiar de catálogo
              </label>
              <select
                id="catalogSwitcher"
                value={currentCatalog.id}
                onChange={(e) => setSelectedCatalogId(e.target.value)}
                className="bg-transparent text-xs uppercase tracking-wider text-[#000] font-bold focus:outline-none cursor-pointer pr-4 w-full sm:w-auto"
              >
                {catalogs.map((cat, idx) => (
                  <option key={cat.id} value={cat.id} className="bg-white text-[#000]">
                    0{idx + 1}. {cat.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Description */}
          <p className="font-body text-sm sm:text-base text-[#666] max-w-3xl leading-relaxed">
            {currentCatalog.description || currentCatalog.subtitle}
          </p>

          {/* Spec Tags Row */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] bg-white text-[#000] text-xs uppercase tracking-wider font-semibold border border-[#DDD] min-h-[44px]">
              <span className="material-symbols-outlined text-[16px] text-[#E63946]">timer</span>
              <span>Duración: 12-14 Días</span>
            </div>
            <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] bg-white text-[#000] text-xs uppercase tracking-wider font-semibold border border-[#DDD] min-h-[44px]">
              <span className="material-symbols-outlined text-[16px] text-[#E63946]">view_quilt</span>
              <span>{designs.length} Diseños</span>
            </div>
            <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] bg-white text-[#000] text-xs uppercase tracking-wider font-semibold border border-[#DDD] min-h-[44px]">
              <span className="material-symbols-outlined text-[16px] text-[#E63946]">water_drop</span>
              <span>Resistente al Agua</span>
            </div>
          </div>
        </div>
      </section>

      {/* GRID GALLERY SECTION - OVLEM STYLE */}
      <section className="w-full bg-[#F2F2F2] px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {filteredDesigns.map((design) => {
              return (
                <div
                  key={design.id}
                  className="group cursor-pointer flex flex-col"
                  onClick={() => handleOpenQuickView(design)}
                >
                  {/* Imagen con padding blanco */}
                  <div className="relative bg-[#F5F5F5] p-4 md:p-6 aspect-square flex items-center justify-center rounded-lg mb-3">
                    <img
                      className="w-full h-full object-contain"
                      alt={design.title}
                      src={design.image_path || '/designs/placeholder.jpg'}
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Info */}
                  <div className="text-center space-y-1 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="font-semibold text-xs md:text-sm text-[#000] leading-tight line-clamp-2 mb-1">
                        {design.title}
                      </h3>
                      <p className="text-[10px] md:text-xs text-[#666]">
                        {currentCatalog.title}
                      </p>
                    </div>
                    <p className="text-base md:text-lg font-bold text-[#000] mt-2">
                      S/. {design.price?.toFixed(2) || '0.00'}
                    </p>
                  </div>

                  {/* Botón */}
                  <button
                    className="w-full bg-[#000] hover:bg-[#E63946] text-white text-[10px] md:text-xs font-bold py-2.5 md:py-3 transition-colors uppercase tracking-wider mt-3 rounded"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddDesignToCart(e, design);
                    }}
                    type="button"
                  >
                    Añadir al carrito
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* APPLICATION PROTOCOL & INK SCIENCE STRIP */}
      <section className="w-full bg-[#F2F2F2] px-4 sm:px-6 lg:px-8 py-16 border-t border-[#DDD]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-7 rounded-[2px] bg-white flex flex-col gap-2.5 border border-[#DDD] hover:border-[#999] transition-colors">
            <span className="font-display text-5xl text-[#E63946] font-bold pb-2 border-b border-[#E63946]/40 w-fit">01</span>
            <span className="font-display text-xl font-bold uppercase text-[#000] tracking-wide mt-1">Colocación 90 Seg</span>
            <p className="text-xs sm:text-sm text-[#666] leading-relaxed">
              Limpia la zona con alcohol, posiciona la lámina transfer y presiona uniformemente con un paño húmedo durante 90 segundos.
            </p>
          </div>
          <div className="p-7 rounded-[2px] bg-white flex flex-col gap-2.5 border border-[#DDD] hover:border-[#999] transition-colors">
            <span className="font-display text-5xl text-[#E63946] font-bold pb-2 border-b border-[#E63946]/40 w-fit">02</span>
            <span className="font-display text-xl font-bold uppercase text-[#000] tracking-wide mt-1">Oxidación Jagua</span>
            <p className="text-xs sm:text-sm text-[#666] leading-relaxed">
              El color inicial es translúcido. Reacciona con la queratina de la piel y alcanza máxima oscuridad en 24 a 36 horas.
            </p>
          </div>
          <div className="p-7 rounded-[2px] bg-white flex flex-col gap-2.5 border border-[#DDD] hover:border-[#999] transition-colors">
            <span className="font-display text-5xl text-[#E63946] font-bold pb-2 border-b border-[#E63946]/40 w-fit">03</span>
            <span className="font-display text-xl font-bold uppercase text-[#000] tracking-wide mt-1">12 a 14 Días</span>
            <p className="text-xs sm:text-sm text-[#666] leading-relaxed">
              Sin brillo plástico. Luce como un tatuaje real con aguja bajo la dermis superficial, resistente a ducha y sudor.
            </p>
          </div>
          <div className="p-7 rounded-[2px] bg-white flex flex-col gap-2.5 border border-[#DDD] hover:border-[#999] transition-colors">
            <span className="font-display text-5xl text-[#E63946] font-bold pb-2 border-b border-[#E63946]/40 w-fit">04</span>
            <span className="font-display text-xl font-bold uppercase text-[#000] tracking-wide mt-1">Cero Dolor</span>
            <p className="text-xs sm:text-sm text-[#666] leading-relaxed">
              100% orgánico, hipoalergénico y con desvanecimiento progresivo natural sin dejar manchas ni marcas dérmicas.
            </p>
          </div>
        </div>
      </section>

      {/* BOTTOM CHECKOUT NOTIFICATION */}
      <section className="w-full bg-[#F2F2F2] px-4 sm:px-6 lg:px-8 py-12 border-t border-[#DDD]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6 p-7 sm:p-9 rounded-[2px] bg-white border border-[#DDD]">
          <div className="flex flex-col gap-2.5 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#E63946]" />
              <span className="text-xs uppercase tracking-widest text-[#E63946] font-bold">
                Pago Seguro
              </span>
            </div>
            <h3 className="font-display text-3xl sm:text-4xl uppercase text-[#000] tracking-tight font-bold">
              Paga vía Yape o Plin<span className="text-[#E63946]">.</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#666] leading-relaxed">
              Número oficial: <strong className="text-[#000] font-bold">{STUDIO_DATA.yapeNumber}</strong> a nombre de{' '}
              <strong className="text-[#000] font-bold">{STUDIO_DATA.yapeOwner}</strong>. Envíos express a Lima en 24h y despachos diarios a provincias.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <button
              className="flex-1 lg:flex-initial bg-[#F9F9F9] hover:bg-[#F2F2F2] text-[#000] text-xs uppercase tracking-wider px-6 py-4 rounded-[2px] font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer border border-[#DDD] hover:border-[#999] min-h-[44px]"
              onClick={() => {
                setActiveScreen('checkout');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              type="button"
            >
              <span className="material-symbols-outlined text-[20px] text-[#E63946]">shopping_bag</span>
              <span>Ver Mi Carrito ({cart.length})</span>
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        designs={designs.map(d => ({
          id: d.id.toString(),
          code: d.code,
          title: d.title,
          category: 'minimal' as const,
          categoryLabel: currentCatalog.title,
          dims: 'Tamaño Real',
          style: 'Semipermanente',
          image: d.image_path || '/designs/placeholder.jpg',
          alt: d.title,
          duration: '12-14 Días'
        }))}
        currentIndex={lightboxIndex}
        onNavigate={(newIdx) => setLightboxIndex(newIdx)}
      />

      {/* Product Quick View Modal */}
      {selectedDesign && (
        <ProductQuickView
          isOpen={isQuickViewOpen}
          onClose={() => setIsQuickViewOpen(false)}
          design={{
            id: selectedDesign.id.toString(),
            title: selectedDesign.title,
            category: currentCatalog.title,
            image: selectedDesign.image_path || '/designs/placeholder.jpg',
            price: selectedDesign.price || 0
          }}
        />
      )}
    </div>
  );
}
