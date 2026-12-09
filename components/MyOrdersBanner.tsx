'use client';

import { useState, useEffect } from 'react';
import { useCart } from '@/lib/cart-context';

export default function MyOrdersBanner() {
  const { setActiveScreen } = useCart();
  const [orderCount, setOrderCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    checkActiveOrders();
    
    // Escuchar cuando se agregue una nueva orden
    const handleStorageChange = () => {
      checkActiveOrders();
    };
    
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('orderCreated', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('orderCreated', handleStorageChange);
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
        
        if (activeOrders.length > 0) {
          setOrderCount(activeOrders.length);
          setIsVisible(true);
        }
      }
    } catch (error) {
      console.error('Error checking orders:', error);
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-24 md:bottom-6 right-4 md:right-6 z-40 animate-slide-up">
      <button
        onClick={() => setActiveScreen('my-orders')}
        className="group bg-gradient-to-r from-[#E63946] to-[#D62839] text-white px-4 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3 hover:scale-105"
        type="button"
      >
        <div className="relative">
          <span className="material-symbols-outlined text-[24px]">shopping_bag</span>
          <span className="absolute -top-1 -right-1 bg-white text-[#E63946] text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
            {orderCount}
          </span>
        </div>
        <div className="text-left">
          <p className="text-xs font-bold leading-tight">Mis Pedidos</p>
          <p className="text-[10px] opacity-90">{orderCount} activo{orderCount > 1 ? 's' : ''}</p>
        </div>
      </button>
    </div>
  );
}
