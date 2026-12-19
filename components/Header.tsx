'use client';

import React, { useState, useEffect } from 'react';
import { useCart } from '@/lib/cart-context';
import { STUDIO_DATA } from '@/lib/catalog-data';

interface HeaderProps {
  onNavigateSection?: (sectionId: string) => void;
}

export default function Header({ onNavigateSection }: HeaderProps) {
  const { cart, activeScreen, setActiveScreen, openDrawer } = useCart();
  const [hasActiveOrders, setHasActiveOrders] = useState(false);
  const [orderCount, setOrderCount] = useState(0);

  useEffect(() => {
    checkActiveOrders();
    
    // Escuchar cuando se agregue una nueva orden
    const handleOrderChange = () => {
      checkActiveOrders();
    };
    
    window.addEventListener('storage', handleOrderChange);
    window.addEventListener('orderCreated', handleOrderChange);
    
    return () => {
      window.removeEventListener('storage', handleOrderChange);
      window.removeEventListener('orderCreated', handleOrderChange);
    };
  }, []);

  const checkActiveOrders = () => {
    try {
      const stored = localStorage.getItem('aaronink_my_orders');
      if (stored) {
        const orders = JSON.parse(stored);
        const now = Date.now();
        const sevenDaysAgo = now - (7 * 24 * 60 * 60 * 1000);
        
        // Filtrar órdenes activas (menos de 7 días)
        const activeOrders = orders.filter((order: any) => order.timestamp > sevenDaysAgo);
        
        setHasActiveOrders(activeOrders.length > 0);
        setOrderCount(activeOrders.length);
      } else {
        setHasActiveOrders(false);
        setOrderCount(0);
      }
    } catch (error) {
      console.error('Error checking orders:', error);
      setHasActiveOrders(false);
      setOrderCount(0);
    }
  };

  const handleNavClick = (sectionId: string) => {
    if (activeScreen !== 'home') {
      setActiveScreen('home');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Banner */}
      <div className="fixed top-0 left-0 w-full z-50 bg-[#5b4fb8] text-white text-center py-2 text-xs font-semibold">
        Envíos a TODO el PERÚ
      </div>

      {/* Main Header */}
      <header className="fixed top-8 left-0 w-full z-50 bg-[#000000] border-b border-[#222]">
        <div className="h-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Mobile: Hamburger - Logo Center - Icons Right */}
          <div className="lg:hidden flex items-center justify-between w-full">
            {/* Hamburger Menu */}
            <button
              onClick={() => {
                const menu = document.getElementById('mobile-menu');
                if (menu) {
                  menu.classList.toggle('hidden');
                }
              }}
              className="w-10 h-10 rounded bg-[#1a1a1a] hover:bg-[#2a2a2a] text-white flex items-center justify-center transition-colors duration-200 cursor-pointer"
              type="button"
              aria-label="Abrir menú"
            >
              <span className="material-symbols-outlined text-[20px]">menu</span>
            </button>

            {/* Logo Center */}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (typeof window !== 'undefined') {
                  window.history.pushState({}, '', window.location.pathname);
                  window.dispatchEvent(new Event('urlchange'));
                }
                setActiveScreen('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 text-left focus:outline-none cursor-pointer group"
              type="button"
              aria-label="Volver al inicio"
            >
              <img
                alt="AaronInk Logo"
                className="h-8 w-auto object-contain"
                src="/assets/aistudio/logo.webp"
              />
              <span className="font-display text-lg font-bold uppercase tracking-tight text-white group-hover:text-[#16A34A] transition-colors duration-200 leading-none">
                AARONINK
              </span>
            </button>

            {/* Icons Right */}
            <div className="flex items-center gap-2">
              <a
                className="bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-xs px-3 py-2 rounded flex items-center gap-1 transition-colors duration-200"
                href={`https://wa.me/${STUDIO_DATA.phone}?text=Hola%20AaronInk%20%F0%9F%91%8B%20Quiero%20solicitar%20informaci%C3%B3n%20sobre%20los%20tatuajes%20semipermanentes.`}
                rel="noopener noreferrer"
                target="_blank"
                aria-label="Consultar por WhatsApp"
              >
                <img src="/whatsapp-icon.png" alt="WhatsApp" className="w-[16px] h-[16px]" />
              </a>

              <a
                className="w-10 h-10 rounded bg-[#000000] hover:bg-[#1a1a1a] text-white flex items-center justify-center transition-colors duration-200"
                href="https://www.tiktok.com/@aron.tatoo?_r=1&_t=ZS-9CMPO4D2Pzg"
                rel="noopener noreferrer"
                target="_blank"
                aria-label="Seguir en TikTok"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>

              <button
                aria-label="Ver Carrito"
                className="relative w-10 h-10 rounded bg-[#1a1a1a] hover:bg-[#2a2a2a] text-white flex items-center justify-center transition-colors duration-200 cursor-pointer"
                onClick={openDrawer}
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-[#16A34A] text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                    {cart.length}
                  </span>
                )}
              </button>

              {hasActiveOrders && (
                <button
                  aria-label="Mis Pedidos"
                  className="flex flex-col items-center gap-0.5 cursor-pointer group"
                  onClick={() => setActiveScreen('my-orders')}
                  type="button"
                  style={{ height: '40px' }}
                >
                  <div className="relative w-10 rounded bg-[#1a1a1a] hover:bg-[#2a2a2a] text-white flex items-center justify-center transition-colors duration-200" style={{ height: '28px' }}>
                    <span className="material-symbols-outlined text-[20px]">receipt_long</span>
                    {orderCount > 0 && (
                      <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-[#5b4fb8] text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                        {orderCount}
                      </span>
                    )}
                  </div>
                  <span className="text-white text-[9px] font-medium leading-none">Pedidos</span>
                </button>
              )}
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="hidden lg:flex items-center justify-between w-full">
            {/* Brand Zone */}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (typeof window !== 'undefined') {
                  window.history.pushState({}, '', window.location.pathname);
                  window.dispatchEvent(new Event('urlchange'));
                }
                setActiveScreen('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-3 text-left focus:outline-none cursor-pointer group shrink-0"
              type="button"
              aria-label="Volver al inicio"
            >
              <img
                alt="AaronInk Logo"
                className="h-8 sm:h-10 w-auto object-contain"
                src="/assets/aistudio/logo.webp"
              />
              <div className="flex flex-col">
                <span className="font-display text-lg sm:text-xl font-bold uppercase tracking-tight text-white group-hover:text-[#16A34A] transition-colors duration-200 leading-none">
                  AARONINK
                </span>
                <span className="text-[9px] text-[#999] font-normal tracking-wide hidden sm:inline-block mt-0.5">
                  Tatuajes Semipermanentes · 12-14 Días
                </span>
              </div>
            </button>

            {/* Navigation Zone - Desktop */}
            <nav className="flex items-center gap-6">
              <button
                onClick={() => {
                  setActiveScreen('home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-sm font-medium text-white hover:text-[#16A34A] transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                Inicio
              </button>
              <button
                onClick={() => handleNavClick('catalogos-grid')}
                className="text-sm font-medium text-white hover:text-[#16A34A] transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                Catálogos
              </button>
              <button
                onClick={() => handleNavClick('como-funciona')}
                className="text-sm font-medium text-white hover:text-[#16A34A] transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                Cómo funciona
              </button>
              <button
                onClick={() => {
                  setActiveScreen('correcta-aplicacion');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-sm font-medium text-white hover:text-[#16A34A] transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                Proceso de aplicación
              </button>
              <button
                onClick={() => {
                  setActiveScreen('faq');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-sm font-medium text-white hover:text-[#16A34A] transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                Preguntas frecuentes
              </button>
              <button
                onClick={() => handleNavClick('pagos')}
                className="text-sm font-medium text-white hover:text-[#16A34A] transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                Pagos y envíos
              </button>
            </nav>

            {/* Action Controls Zone */}
            <div className="flex items-center gap-3">
              <a
                className="bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-xs px-4 py-2.5 rounded flex items-center gap-2 transition-colors duration-200 whitespace-nowrap"
                href={`https://wa.me/${STUDIO_DATA.phone}?text=Hola%20AaronInk%20%F0%9F%91%8B%20Quiero%20solicitar%20informaci%C3%B3n%20sobre%20los%20tatuajes%20semipermanentes.`}
                rel="noopener noreferrer"
                target="_blank"
                aria-label="Consultar por WhatsApp"
              >
                <img src="/whatsapp-icon.png" alt="WhatsApp" className="w-[16px] h-[16px]" />
                <span>Consulta</span>
              </a>

              <a
                className="w-10 h-10 rounded bg-[#000000] hover:bg-[#1a1a1a] text-white flex items-center justify-center transition-colors duration-200"
                href="https://www.tiktok.com/@aron.tatoo?_r=1&_t=ZS-9CMPO4D2Pzg"
                rel="noopener noreferrer"
                target="_blank"
                aria-label="Seguir en TikTok"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>

              <button
                aria-label="Ver Carrito"
                className="relative w-10 h-10 rounded bg-[#1a1a1a] hover:bg-[#2a2a2a] text-white flex items-center justify-center transition-colors duration-200 cursor-pointer"
                onClick={openDrawer}
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-[#16A34A] text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                    {cart.length}
                  </span>
                )}
              </button>

              {hasActiveOrders && (
                <button
                  aria-label="Mis Pedidos"
                  className="flex flex-col items-center gap-0.5 cursor-pointer group"
                  onClick={() => setActiveScreen('my-orders')}
                  type="button"
                  style={{ height: '40px' }}
                >
                  <div className="relative w-10 rounded bg-[#1a1a1a] hover:bg-[#2a2a2a] text-white flex items-center justify-center transition-colors duration-200" style={{ height: '28px' }}>
                    <span className="material-symbols-outlined text-[20px]">receipt_long</span>
                    {orderCount > 0 && (
                      <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-[#5b4fb8] text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                        {orderCount}
                      </span>
                    )}
                  </div>
                  <span className="text-white text-[9px] font-medium leading-none">Pedidos</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Bottom Nav - Horizontal Scroll */}
        <div className="lg:hidden border-t border-[#222] overflow-x-auto scrollbar-hide">
          <nav className="flex items-center gap-0 px-4 min-w-max">
            <button
              onClick={() => handleNavClick('catalogos-grid')}
              className="text-sm font-medium text-white hover:text-[#16A34A] py-3 px-4 transition-colors duration-200 cursor-pointer whitespace-nowrap border-b-2 border-transparent hover:border-[#16A34A]"
            >
              Catálogos
            </button>
            <button
              onClick={() => handleNavClick('como-funciona')}
              className="text-sm font-medium text-white hover:text-[#16A34A] py-3 px-4 transition-colors duration-200 cursor-pointer whitespace-nowrap border-b-2 border-transparent hover:border-[#16A34A]"
            >
              Cómo funciona
            </button>
            <button
              onClick={() => {
                setActiveScreen('faq');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-sm font-medium text-white hover:text-[#16A34A] py-3 px-4 transition-colors duration-200 cursor-pointer whitespace-nowrap border-b-2 border-transparent hover:border-[#16A34A]"
            >
              Dudas frecuentes
            </button>
            <button
              onClick={() => {
                setActiveScreen('correcta-aplicacion');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-sm font-medium text-white hover:text-[#16A34A] py-3 px-4 transition-colors duration-200 cursor-pointer whitespace-nowrap border-b-2 border-transparent hover:border-[#16A34A]"
            >
              Correcta aplicación
            </button>
            <button
              onClick={() => handleNavClick('pagos')}
              className="text-sm font-medium text-white hover:text-[#16A34A] py-3 px-4 transition-colors duration-200 cursor-pointer whitespace-nowrap border-b-2 border-transparent hover:border-[#16A34A]"
            >
              Entregas y pagos
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Menu Dropdown (for hamburger) */}
      <div
        id="mobile-menu"
        className="hidden lg:hidden fixed top-24 left-0 w-full bg-[#000000] border-b border-[#222] py-4 px-4 z-40"
      >
        <nav className="flex flex-col gap-0 max-w-7xl mx-auto">
          <button
            onClick={() => {
              setActiveScreen('home');
              document.getElementById('mobile-menu')?.classList.add('hidden');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-sm font-medium text-white hover:text-[#16A34A] py-3 px-4 transition-colors duration-200 cursor-pointer text-left border-b border-[#222]"
          >
            Inicio
          </button>
          <button
            onClick={() => {
              handleNavClick('catalogos-grid');
              document.getElementById('mobile-menu')?.classList.add('hidden');
            }}
            className="text-sm font-medium text-white hover:text-[#16A34A] py-3 px-4 transition-colors duration-200 cursor-pointer text-left border-b border-[#222]"
          >
            Catálogos
          </button>
          <button
            onClick={() => {
              handleNavClick('como-funciona');
              document.getElementById('mobile-menu')?.classList.add('hidden');
            }}
            className="text-sm font-medium text-white hover:text-[#16A34A] py-3 px-4 transition-colors duration-200 cursor-pointer text-left border-b border-[#222]"
          >
            Cómo funciona
          </button>
          <button
            onClick={() => {
              setActiveScreen('correcta-aplicacion');
              document.getElementById('mobile-menu')?.classList.add('hidden');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-sm font-medium text-white hover:text-[#16A34A] py-3 px-4 transition-colors duration-200 cursor-pointer text-left border-b border-[#222]"
          >
            Correcta aplicación
          </button>
          <button
            onClick={() => {
              setActiveScreen('faq');
              document.getElementById('mobile-menu')?.classList.add('hidden');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-sm font-medium text-white hover:text-[#16A34A] py-3 px-4 transition-colors duration-200 cursor-pointer text-left border-b border-[#222]"
          >
            Dudas frecuentes
          </button>
          <button
            onClick={() => {
              handleNavClick('pagos');
              document.getElementById('mobile-menu')?.classList.add('hidden');
            }}
            className="text-sm font-medium text-white hover:text-[#16A34A] py-3 px-4 transition-colors duration-200 cursor-pointer text-left"
          >
            Entregas y pagos
          </button>
        </nav>
      </div>
    </>
  );
}
