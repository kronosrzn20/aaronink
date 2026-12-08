'use client';

import React from 'react';
import { useCart } from '@/lib/cart-context';

interface ProductQuickViewProps {
  isOpen: boolean;
  onClose: () => void;
  design: {
    id: string;
    title: string;
    category: string;
    image: string;
    price: number;
  };
}

export default function ProductQuickView({ isOpen, onClose, design }: ProductQuickViewProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = React.useState(1);

  if (!isOpen) return null;

  const handleAddToCart = () => {
    addToCart({
      id: design.id,
      title: design.title,
      subtitle: design.category,
      image: design.image,
      price: design.price,
      quantity: quantity,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 z-10"
          aria-label="Cerrar"
        >
          <span className="material-symbols-outlined text-[24px]">close</span>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
          {/* Left: Image */}
          <div className="flex items-center justify-center">
            <div className="relative w-full">
              <img
                src={design.image}
                alt={design.title}
                className="w-full h-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right: Product info */}
          <div className="flex flex-col justify-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {design.title}
            </h2>
            
            <p className="text-sm text-gray-600 mb-4">
              {design.category}
            </p>

            <div className="text-3xl font-bold text-gray-900 mb-6">
              S/. {design.price.toFixed(2)}
            </div>

            {/* Quantity selector */}
            <div className="flex items-center gap-4 mb-6">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center border border-gray-300 hover:border-gray-400 rounded"
              >
                <span className="text-lg">−</span>
              </button>
              <span className="text-lg font-medium min-w-[40px] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center border border-gray-300 hover:border-gray-400 rounded"
              >
                <span className="text-lg">+</span>
              </button>
            </div>

            {/* Add to cart button */}
            <button
              onClick={handleAddToCart}
              className="w-full bg-black hover:bg-gray-800 text-white font-semibold py-4 px-6 rounded-md transition-colors"
            >
              Añadir al carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
