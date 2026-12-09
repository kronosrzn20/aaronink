'use client';

import React from 'react';
import { useCart } from '@/lib/cart-context';

export default function CartDrawer() {
  const { cart, removeFromCart, updateQuantity, isDrawerOpen, closeDrawer, setActiveScreen } = useCart();

  if (!isDrawerOpen) return null;

  const totalPrice = cart.reduce((sum, item) => sum + ((item.price || 0) * (item.quantity || 1)), 0);
  const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  const handleCheckout = () => {
    closeDrawer();
    setActiveScreen('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={closeDrawer} />

      {/* Drawer panel */}
      <div className="relative w-full max-w-md bg-white flex flex-col shadow-2xl h-full max-h-screen">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E0E0E0] flex-shrink-0">
          <h2 className="text-lg font-semibold text-[#000]">
            Carrito de compra ({totalItems})
          </h2>
          <button
            onClick={closeDrawer}
            className="text-[#666] hover:text-[#000] transition-colors"
            aria-label="Cerrar"
            type="button"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Progress bar */}
        <div className="px-6 pt-4 flex-shrink-0">
          <div className="relative">
            <div className="h-1 bg-[#E0E0E0] rounded-full overflow-hidden">
              <div className="h-full bg-green-600 rounded-full" style={{width: '100%'}} />
            </div>
            <div className="absolute right-0 -top-2 w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        {/* Felicidades message */}
        <div className="px-6 pt-4 pb-2 flex-shrink-0">
          <p className="text-sm text-[#000]">¡Felicidades!</p>
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 min-h-0">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <p className="text-[#666]">Tu carrito está vacío</p>
            </div>
          ) : (
            <div className="space-y-6">
              {cart.map((item) => (
                <div key={item.id} className="flex items-start gap-4">
                  {/* Product image */}
                  <div className="w-16 h-16 flex-shrink-0 bg-[#F5F5F5] rounded overflow-hidden">
                    {item.image ? (
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#CCC]">
                        <span className="material-symbols-outlined text-[24px]">image</span>
                      </div>
                    )}
                  </div>

                  {/* Product info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-[#000] text-sm mb-1">{item.title}</h3>
                    <p className="font-semibold text-[#000] text-sm mb-3">S/. {(item.price || 0).toFixed(2)}</p>
                    
                    {/* Quantity controls */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}
                        className="w-8 h-8 flex items-center justify-center border border-[#DDD] hover:border-[#000] transition-colors text-[#000]"
                        type="button"
                      >
                        −
                      </button>
                      <span className="text-sm font-medium text-[#000] min-w-[20px] text-center">
                        {item.quantity || 1}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                        className="w-8 h-8 flex items-center justify-center border border-[#DDD] hover:border-[#000] transition-colors text-[#000]"
                        type="button"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Delete button */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-[#999] hover:text-[#E63946] transition-colors flex-shrink-0"
                    aria-label="Eliminar"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[20px]">delete</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#E0E0E0] space-y-3 flex-shrink-0 bg-white">
          {/* Total */}
          <div className="flex items-center justify-between">
            <span className="text-base font-semibold text-[#000]">Total parcial</span>
            <span className="text-xl font-bold text-[#000]">S/. {totalPrice.toFixed(2)}</span>
          </div>

          {/* Buttons */}
          <button
            onClick={() => {
              closeDrawer();
              setActiveScreen('checkout');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full py-3 px-4 bg-white hover:bg-gray-50 border-2 border-[#000] text-[#000] font-semibold text-sm transition-colors"
            type="button"
          >
            Ver carrito
          </button>
          
          <button
            onClick={handleCheckout}
            className="w-full py-3 px-4 bg-[#000] hover:bg-[#1a1a1a] text-white font-semibold text-sm transition-colors"
            type="button"
          >
            Finalizar Compra
          </button>
        </div>
      </div>
    </div>
  );
}
