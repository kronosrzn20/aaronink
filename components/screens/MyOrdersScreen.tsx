'use client';

import React, { useState, useEffect } from 'react';
import { useCart } from '@/lib/cart-context';
import { STUDIO_DATA } from '@/lib/catalog-data';

interface Order {
  id: string;
  timestamp: number;
  status?: string;
}

interface OrderDetails {
  order_number: string;
  client_name: string;
  client_phone: string;
  delivery_mode: string;
  delivery_station?: string;
  total_amount: number;
  paid_in_advance: boolean;
  status: string;
  created_at: string;
  items: Array<{
    design_title: string;
    design_image?: string;
    quantity: number;
    price_at_purchase: number;
  }>;
}

export default function MyOrdersScreen() {
  const { setActiveScreen } = useCart();
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersDetails, setOrdersDetails] = useState<{ [key: string]: OrderDetails }>({});
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMyOrders();
  }, []);

  const loadMyOrders = async () => {
    try {
      const stored = localStorage.getItem('aaronink_my_orders');
      if (stored) {
        const ordersData = JSON.parse(stored);
        const now = Date.now();
        const sevenDaysAgo = now - (7 * 24 * 60 * 60 * 1000);
        
        // Filtrar órdenes activas
        const activeOrders = ordersData.filter((order: Order) => order.timestamp > sevenDaysAgo);
        setOrders(activeOrders);

        // Cargar detalles de cada orden
        const details: { [key: string]: OrderDetails } = {};
        for (const order of activeOrders) {
          try {
            const res = await fetch(`/api/orders?order_number=${order.id}`);
            const data = await res.json();
            console.log('Order data:', data); // Debug
            if (data.length > 0) {
              details[order.id] = data[0];
              console.log('Order items:', data[0].items); // Debug
            }
          } catch (error) {
            console.error(`Error loading order ${order.id}:`, error);
          }
        }
        setOrdersDetails(details);
      }
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusInfo = (status: string) => {
    const statusMap: { [key: string]: { label: string; color: string } } = {
      'pending': { label: 'Pendiente', color: 'bg-yellow-100 text-yellow-800' },
      'confirmed': { label: 'Confirmado', color: 'bg-blue-100 text-blue-800' },
      'in_progress': { label: 'En preparación', color: 'bg-purple-100 text-purple-800' },
      'shipped': { label: 'Enviado', color: 'bg-orange-100 text-orange-800' },
      'delivered': { label: 'Entregado', color: 'bg-green-100 text-green-800' },
    };
    return statusMap[status] || statusMap['pending'];
  };

  const handleSendReminder = (order: OrderDetails) => {
    const totalItems = (order.items || []).reduce((sum, item) => sum + item.quantity, 0);
    const adminOrderUrl = `${window.location.origin}/admin/orders?order=${order.order_number}`;
    
    let message = `Hola! Te escribo para recordarte sobre mi pedido 🔔\n\n`;
    message += `📋 *Orden:* ${order.order_number}\n`;
    message += `🎨 *Tatuajes:* ${totalItems} unidad${totalItems > 1 ? 'es' : ''}\n`;
    
    // Calcular subtotal desde los items
    const subtotal = (order.items || []).reduce((sum, item) => 
      sum + (item.price_at_purchase * item.quantity), 0
    );
    
    message += `💰 *Subtotal:* S/. ${subtotal.toFixed(2)}\n`;
    message += `🚚 *Envío:* GRATIS ✅\n`;
    message += `💳 *Total:* S/. ${order.total_amount?.toFixed(2) || '0.00'}\n\n`;
    
    if (order.paid_in_advance) {
      message += `✅ Ya realicé el pago por adelantado (ver comprobante)\n\n`;
    } else {
      message += `📌 Pago pendiente (pagaré en la entrega)\n\n`;
    }
    
    message += `🔗 Ver orden completa:\n${adminOrderUrl}\n\n`;
    message += `Por favor gestiona mi pedido.\n`;
    message += `Gracias! 😊`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${STUDIO_DATA.phone}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const removeOrder = (orderId: string) => {
    if (confirm('¿Eliminar este pedido de tu vista?')) {
      const updatedOrders = orders.filter(o => o.id !== orderId);
      setOrders(updatedOrders);
      localStorage.setItem('aaronink_my_orders', JSON.stringify(updatedOrders));
      
      // Disparar evento para actualizar el header
      window.dispatchEvent(new Event('orderCreated'));
      
      if (selectedOrder === orderId) {
        setSelectedOrder(null);
      }
      
      // Si no quedan pedidos, volver al home
      if (updatedOrders.length === 0) {
        setActiveScreen('home');
      }
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-PE', { 
      day: '2-digit', 
      month: 'short', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Vista de detalles del pedido
  if (selectedOrder && ordersDetails[selectedOrder]) {
    const order = ordersDetails[selectedOrder];
    const statusInfo = getStatusInfo(order.status);

    return (
      <div className="min-h-screen bg-[#F2F2F2] py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <button
              onClick={() => setSelectedOrder(null)}
              className="flex items-center gap-2 text-[#666] hover:text-[#E63946] transition-colors mb-4"
              type="button"
            >
              <span className="material-symbols-outlined text-[20px]">arrow_back</span>
              <span className="text-sm font-medium">Volver a mis pedidos</span>
            </button>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#000]">Detalle del Pedido</h1>
          </div>

          {/* Tarjeta principal */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            {/* Encabezado con estado */}
            <div className="bg-gradient-to-r from-[#000] to-[#1a1a1a] px-6 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/80 text-xs uppercase tracking-wider mb-1">Orden</p>
                  <p className="text-white font-mono text-lg font-bold">{order.order_number}</p>
                </div>
                <div className={`px-4 py-2 rounded-lg ${statusInfo.color} font-bold text-sm`}>
                  {statusInfo.label}
                </div>
              </div>
              <p className="text-white/60 text-xs mt-2">{formatDate(order.created_at)}</p>
            </div>

            {/* Contenido */}
            <div className="p-6 space-y-6">
              {/* Productos */}
              <div>
                <h3 className="text-sm font-bold text-[#000] uppercase tracking-wide mb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px] text-[#E63946]">palette</span>
                  Productos
                </h3>
                <div className="space-y-2">
                  {(order.items || []).map((item, index) => (
                    <div key={index} className="flex items-center gap-3 py-2 border-b border-[#F2F2F2] last:border-0">
                      <div className="w-16 h-16 flex-shrink-0 bg-[#F5F5F5] rounded overflow-hidden">
                        {item.design_image ? (
                          <img 
                            src={item.design_image} 
                            alt={item.design_title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[#CCC]">
                            <span className="material-symbols-outlined text-[24px]">image</span>
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="text-[#000] font-medium text-sm">{item.design_title}</p>
                        <p className="text-[#666] text-xs">Cantidad: {item.quantity}</p>
                      </div>
                      <p className="text-[#000] font-bold text-sm">S/. {(item.price_at_purchase * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Resumen de pago */}
              <div className="bg-[#F9F9F9] rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#666] text-sm">Subtotal</span>
                  <span className="text-[#000] font-semibold text-sm">S/. {order.total_amount?.toFixed(2) || '0.00'}</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#666] text-sm">Envío</span>
                  <span className="text-green-600 font-semibold text-sm">GRATIS</span>
                </div>
                <div className="pt-2 border-t border-[#E0E0E0] flex items-center justify-between">
                  <span className="text-[#000] font-bold text-base">Total</span>
                  <span className="text-[#E63946] font-bold text-xl">S/. {order.total_amount?.toFixed(2) || '0.00'}</span>
                </div>
              </div>

              {/* Info de entrega */}
              <div>
                <h3 className="text-sm font-bold text-[#000] uppercase tracking-wide mb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px] text-[#E63946]">local_shipping</span>
                  Información de Entrega
                </h3>
                <div className="bg-[#F9F9F9] rounded-lg p-4 space-y-2">
                  <div className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#666] mt-0.5">person</span>
                    <div>
                      <p className="text-xs text-[#666]">Cliente</p>
                      <p className="text-sm text-[#000] font-medium">{order.client_name}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#666] mt-0.5">phone</span>
                    <div>
                      <p className="text-xs text-[#666]">Teléfono</p>
                      <p className="text-sm text-[#000] font-medium">{order.client_phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#666] mt-0.5">location_on</span>
                    <div>
                      <p className="text-xs text-[#666]">Método de entrega</p>
                      <p className="text-sm text-[#000] font-medium">
                        {order.delivery_mode === 'tren' ? 'Tren Eléctrico' : 'Shalom'}
                      </p>
                      {order.delivery_station && (
                        <p className="text-xs text-[#666] mt-1">Estación: {order.delivery_station}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#666] mt-0.5">payments</span>
                    <div>
                      <p className="text-xs text-[#666]">Estado de pago</p>
                      <p className="text-sm text-[#000] font-medium">
                        {order.paid_in_advance ? 'Pagado por adelantado ✅' : 'Pago pendiente (en la entrega)'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Botón de recordatorio */}
              {/* Botón de recordatorio WhatsApp - Siempre visible */}
              <div className="bg-[#F0FFF4] border border-[#25D366]/20 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[24px] text-[#25D366]">support_agent</span>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-[#000] mb-1">¿Necesitas contactar al vendedor?</p>
                    <p className="text-xs text-[#666] mb-3">
                      Envía un recordatorio por WhatsApp con los detalles de tu pedido
                    </p>
                    <button
                      onClick={() => handleSendReminder(order)}
                      className="w-full bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold text-sm py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[20px]">send</span>
                      Enviar recordatorio por WhatsApp
                    </button>
                  </div>
                </div>
              </div>

              {/* Botón eliminar */}
              <button
                onClick={() => removeOrder(order.order_number)}
                className="w-full text-[#999] hover:text-[#E63946] text-sm font-medium py-2 transition-colors flex items-center justify-center gap-2"
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">delete</span>
                Eliminar de mi vista
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Vista de lista de pedidos
  return (
    <div className="min-h-screen bg-[#F2F2F2] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => setActiveScreen('home')}
            className="flex items-center gap-2 text-[#666] hover:text-[#E63946] transition-colors mb-4"
            type="button"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
            <span className="text-sm font-medium">Volver al inicio</span>
          </button>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#000] mb-2">Mis Pedidos</h1>
          <p className="text-[#666] text-sm">Consulta el estado de tus pedidos activos</p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#E63946] border-t-transparent"></div>
            <p className="text-[#666] mt-4">Cargando tus pedidos...</p>
          </div>
        )}

        {/* Empty state */}
        {!loading && orders.length === 0 && (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <div className="w-20 h-20 bg-[#F2F2F2] rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-[40px] text-[#999]">shopping_bag</span>
            </div>
            <h3 className="text-xl font-bold text-[#000] mb-2">No tienes pedidos activos</h3>
            <p className="text-[#666] text-sm mb-6">Explora nuestros catálogos y realiza tu primer pedido</p>
            <button
              onClick={() => setActiveScreen('home')}
              className="bg-[#E63946] hover:bg-[#D62839] text-white font-bold text-sm py-3 px-6 rounded-lg transition-colors"
              type="button"
            >
              Ver catálogos
            </button>
          </div>
        )}

        {/* Lista de pedidos */}
        {!loading && orders.length > 0 && (
          <div className="space-y-4">
            {orders.map((order) => {
              const details = ordersDetails[order.id];
              if (!details) return null;
              
              const statusInfo = getStatusInfo(details.status);
              
              return (
                <div
                  key={order.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden cursor-pointer"
                  onClick={() => setSelectedOrder(order.id)}
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="text-[#666] text-xs uppercase tracking-wider mb-1">Orden</p>
                        <p className="text-[#000] font-mono font-bold text-lg">{details.order_number}</p>
                        <p className="text-[#666] text-xs mt-1">{formatDate(details.created_at)}</p>
                      </div>
                      <div className={`px-3 py-1.5 rounded-lg ${statusInfo.color} font-bold text-xs`}>
                        {statusInfo.label}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-[#F2F2F2]">
                      <div>
                        <p className="text-[#666] text-xs mb-1">
                          {details.items?.length || 0} tatuaje{(details.items?.length || 0) > 1 ? 's' : ''}
                        </p>
                        <p className="text-[#000] font-bold text-xl">S/. {details.total_amount?.toFixed(2) || '0.00'}</p>
                      </div>
                      <div className="flex items-center gap-2 text-[#E63946] font-medium text-sm">
                        <span>Ver detalles</span>
                        <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
