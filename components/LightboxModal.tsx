'use client';

import React, { useEffect } from 'react';
import { FlashDesign } from '@/lib/catalog-data';

interface LightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  designs: FlashDesign[];
  currentIndex: number;
  onNavigate: (index: number) => void;
}

export default function LightboxModal({
  isOpen,
  onClose,
  designs,
  currentIndex,
  onNavigate,
}: LightboxModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + designs.length) % designs.length);
      }
      if (e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % designs.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, currentIndex, designs.length, onClose, onNavigate]);

  if (!isOpen || !designs[currentIndex]) return null;

  const current = designs[currentIndex];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2a2a2a] flex items-center justify-center"
      onClick={onClose}
    >
      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 py-5">
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-[#E63946]">{current.code}</span>
          <span className="text-sm font-semibold text-white">{current.title}</span>
        </div>
        <button
          onClick={onClose}
          className="w-9 h-9 flex items-center justify-center text-white hover:text-[#E63946] transition-colors"
          aria-label="Cerrar"
        >
          <span className="material-symbols-outlined text-[26px]">close</span>
        </button>
      </div>

      {/* Left arrow */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNavigate((currentIndex - 1 + designs.length) % designs.length);
        }}
        className="absolute left-6 w-10 h-10 flex items-center justify-center text-white hover:text-[#E63946] transition-colors"
        aria-label="Anterior"
      >
        <span className="material-symbols-outlined text-[32px]">chevron_left</span>
      </button>

      {/* Image with white border */}
      <div className="flex flex-col items-center gap-4" onClick={(e) => e.stopPropagation()}>
        <div className="bg-white p-1">
          <img
            src={current.image}
            alt={current.alt}
            className="max-w-[60vw] max-h-[70vh] w-auto h-auto object-contain"
          />
        </div>

        {/* Info badges below image */}
        <div className="flex items-center gap-3 text-white text-xs">
          <span className="font-semibold">{current.dims}</span>
          <span className="text-gray-600">|</span>
          <span className="text-[#E63946] font-semibold">{current.style}</span>
          <span className="text-gray-600">|</span>
          <span className="font-semibold">{current.duration}</span>
        </div>
      </div>

      {/* Right arrow */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNavigate((currentIndex + 1) % designs.length);
        }}
        className="absolute right-6 w-10 h-10 flex items-center justify-center text-white hover:text-[#E63946] transition-colors"
        aria-label="Siguiente"
      >
        <span className="material-symbols-outlined text-[32px]">chevron_right</span>
      </button>
    </div>
  );
}
