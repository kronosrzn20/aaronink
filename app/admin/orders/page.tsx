'use client';

import { useEffect, useState } from 'react';
import Toast from '@/components/Toast';

interface Order {
  id: number;
  order_number: string;
  client_name: string;
  client_phone: string;
  client_email: string | null;
  delivery_mode: string;
  delivery_agency: string | null;
  client_notes: string | null;
  receipt_image_path: string | null;
  total_amount: number;
  paid_in_advance: boolean;
  status: string;
  created_at: string;
}

interface OrderItem {
  design_id: number;
  design_title: string;
  design_code: string;
  design_image: string;
  quantity: number;
  price_at_purchase: number;
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // Toast notifications
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [toastType, setToastType] = useState<'success' | 'error' | 'info'>('success');

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToastMessage(message);
    setToastType(type);
    setToastVisible(true);
  };

  const hideToast = () => {
    setToastVisible(false);
  };

  useEffect(() => {
    loadOrders();
    
    // Check if there's an order parameter in the URL
    const params = new URLSearchParams(window.location.search);
    const orderNumber = params.get('order');
    if (orderNumber) {
      setSearchQuery(orderNumber);
      // Will auto-open the order when loaded
      setTimeout(() => {
        const order = orders.find(o => o.order_number === orderNumber);
        if (order) {
          handleViewOrder(order);
        }
      }, 500);
    }
  }, []);

  const loadOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      setOrders(data);
    } catch (error) {
      console.error('Error loading orders:', error);
      showToast('Error al cargar órdenes', 'error');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      pending: { label: 'Pendiente', color: 'bg-yellow-100 text-yellow-700' },
      processing: { label: 'En Proceso', color: 'bg-blue-100 text-blue-700' },
      completed: { label: 'Entregado', color: 'bg-green-100 text-green-700' },
      cancelled: { label: 'Cancelado', color: 'bg-red-100 text-red-700' },
    };
    const badge = badges[status as keyof typeof badges] || badges.pending;
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${badge.color}`}>
        {badge.label}
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString + 'Z'); // Add Z to indicate UTC
    return date.toLocaleString('es-PE', {
      timeZone: 'America/Lima',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleViewOrder = async (order: Order) => {
    setSelectedOrder(order);
    setShowModal(true);
    
    // Cargar los items de la orden
    try {
      const res = await fetch(`/api/orders/${order.id}/items`);
      const data = await res.json();
      setOrderItems(data);
    } catch (error) {
      console.error('Error loading order items:', error);
      setOrderItems([]);
    }
  };

  const handleUpdateStatus = async (orderId: number, newStatus: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        showToast(`✓ Estado actualizado a: ${newStatus}`, 'success');
        loadOrders();
        if (selectedOrder?.id === orderId) {
          setSelectedOrder({ ...selectedOrder, status: newStatus });
        }
      } else {
        throw new Error('Error al actualizar');
      }
    } catch (error) {
      showToast('Error al actualizar el estado', 'error');
    }
  };

  const handleUpdatePaymentStatus = async (orderId: number, isPaid: boolean) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paid_in_advance: isPaid }),
      });

      if (res.ok) {
        showToast(`✓ Pago marcado como: ${isPaid ? 'Pagado' : 'Pendiente'}`, 'success');
        loadOrders();
        if (selectedOrder?.id === orderId) {
          setSelectedOrder({ ...selectedOrder, paid_in_advance: isPaid });
        }
      } else {
        throw new Error('Error al actualizar');
      }
    } catch (error) {
      showToast('Error al actualizar el estado de pago', 'error');
    }
  };

  const handleDeleteOrder = async (orderId: number, orderNumber: string) => {
    const confirmed = window.confirm(
      `⚠️ ¿Estás seguro de eliminar la orden ${orderNumber}?\n\nEsta acción no se puede deshacer y eliminará permanentemente:\n- La orden\n- Los productos asociados\n- El comprobante de pago\n\n¿Continuar?`
    );
    
    if (!confirmed) return;

    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        showToast('✓ Orden eliminada exitosamente', 'success');
        loadOrders();
        setShowModal(false);
      } else {
        throw new Error('Error al eliminar');
      }
    } catch (error) {
      showToast('Error al eliminar la orden', 'error');
    }
  };

  // Filter orders based on search query
  const filteredOrders = orders.filter(order => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      order.order_number.toLowerCase().includes(query) ||
      order.client_name.toLowerCase().includes(query) ||
      order.client_phone.includes(query)
    );
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-[#091426]">Cargando órdenes...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header Stats */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-white p-5 md:p-6 rounded-2xl custom-shadow border border-[#c5c6cd]/20">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-100 rounded-xl">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
          </div>
          <p className="text-xs text-[#45474c] font-bold uppercase">Total Órdenes</p>
          <p className="text-2xl font-black text-[#091426] mt-2">{orders.length}</p>
        </div>

        <div className="bg-white p-5 md:p-6 rounded-2xl custom-shadow border border-[#c5c6cd]/20">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-yellow-100 rounded-xl">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <p className="text-xs text-[#45474c] font-bold uppercase">Pendientes</p>
          <p className="text-2xl font-black text-[#091426] mt-2">
            {orders.filter(o => o.status === 'pending').length}
          </p>
        </div>

        <div className="bg-white p-5 md:p-6 rounded-2xl custom-shadow border border-[#c5c6cd]/20">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 rounded-xl">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <p className="text-xs text-[#45474c] font-bold uppercase">Completadas</p>
          <p className="text-2xl font-black text-[#091426] mt-2">
            {orders.filter(o => o.status === 'completed').length}
          </p>
        </div>

        <div className="bg-white p-5 md:p-6 rounded-2xl custom-shadow border border-[#c5c6cd]/20">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 rounded-xl">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <p className="text-xs text-[#45474c] font-bold uppercase">Ingresos Total</p>
          <p className="text-2xl font-black text-[#091426] mt-2">
            S/. {orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + (o.total_amount || 0), 0).toFixed(2)}
          </p>
        </div>
      </section>

      {/* Orders Table */}
      <section className="bg-white rounded-2xl custom-shadow border border-[#c5c6cd]/20 overflow-hidden">
        <div className="px-4 md:px-6 py-4 md:py-5 bg-[#fff5f5]/60 border-b border-[#c5c6cd]/30">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-[#091426]">Gestión de Órdenes</h3>
              <p className="text-xs text-[#45474c] mt-0.5">
                {searchQuery ? (
                  <>
                    {filteredOrders.length} de {orders.length} órdenes
                    {filteredOrders.length === 0 && ' - No se encontraron resultados'}
                  </>
                ) : (
                  `${orders.length} órdenes registradas`
                )}
              </p>
            </div>
            
            {/* Search box */}
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por nº de orden o cliente..."
                className="pl-10 pr-10 py-2 border border-[#c5c6cd]/30 rounded-lg text-sm text-[#091426] placeholder:text-[#999] focus:outline-none focus:border-[#E63946] w-full md:w-80"
              />
              <svg className="w-5 h-5 text-[#45474c] absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2.5 text-[#45474c] hover:text-[#E63946] transition-colors"
                  title="Limpiar búsqueda"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#f8f9ff] border-b border-[#c5c6cd]/30">
              <tr className="text-left">
                <th className="px-6 py-4 text-xs text-[#45474c] font-bold uppercase tracking-wide">Nº Orden</th>
                <th className="px-6 py-4 text-xs text-[#45474c] font-bold uppercase tracking-wide">Cliente</th>
                <th className="px-6 py-4 text-xs text-[#45474c] font-bold uppercase tracking-wide">Teléfono</th>
                <th className="px-6 py-4 text-xs text-[#45474c] font-bold uppercase tracking-wide">Pago</th>
                <th className="px-6 py-4 text-xs text-[#45474c] font-bold uppercase tracking-wide">Total</th>
                <th className="px-6 py-4 text-xs text-[#45474c] font-bold uppercase tracking-wide">Estado</th>
                <th className="px-6 py-4 text-xs text-[#45474c] font-bold uppercase tracking-wide">Fecha</th>
                <th className="px-6 py-4 text-xs text-[#45474c] font-bold uppercase tracking-wide text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c5c6cd]/20">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                      </div>
                      <p className="text-sm font-medium text-[#45474c]">
                        {searchQuery ? 'No se encontraron órdenes' : 'No hay órdenes todavía'}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-[#f8f9ff]/50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="text-[#091426] font-mono text-sm font-semibold">
                        {order.order_number}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-[#091426]">{order.client_name}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#45474c]">{order.client_phone}</span>
                    </td>
                    <td className="px-6 py-4">
                      {order.paid_in_advance ? (
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                          ✓ Pagado
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-700">
                          Pendiente
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-bold text-[#091426]">S/. {order.total_amount.toFixed(2)}</span>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(order.status)}
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs text-[#45474c]">{formatDate(order.created_at)}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => handleViewOrder(order)}
                          className="p-2 hover:bg-[#E63946]/10 rounded-lg transition-colors group"
                          title="Ver detalles"
                        >
                          <svg className="w-5 h-5 text-[#45474c] group-hover:text-[#E63946]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </button>
                        <button 
                          onClick={() => handleDeleteOrder(order.id, order.order_number)}
                          className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
                          title="Eliminar orden"
                        >
                          <svg className="w-5 h-5 text-[#45474c] group-hover:text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden p-4 space-y-3">
          {filteredOrders.length === 0 ? (
            <div className="py-12 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-[#45474c]">
                {searchQuery ? 'No se encontraron órdenes' : 'No hay órdenes todavía'}
              </p>
            </div>
          ) : (
            filteredOrders.map((order) => (
              <div
                key={order.id}
                className="border border-[#c5c6cd]/30 rounded-xl p-4 space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-[#091426] font-mono text-sm font-semibold mb-1">
                      {order.order_number}
                    </div>
                    <div className="font-semibold text-[#000]">{order.client_name}</div>
                    <div className="text-sm text-[#666]">{order.client_phone}</div>
                    <div className="mt-2">
                      {order.paid_in_advance ? (
                        <span className="px-2 py-1 rounded text-xs font-bold bg-green-100 text-green-700">
                          ✓ Pagado
                        </span>
                      ) : (
                        <span className="px-2 py-1 rounded text-xs font-bold bg-orange-100 text-orange-700">
                          Pago pendiente
                        </span>
                      )}
                    </div>
                  </div>
                  {getStatusBadge(order.status)}
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-[#c5c6cd]/20">
                  <span className="font-bold text-lg text-[#091426]">S/. {order.total_amount.toFixed(2)}</span>
                  <button
                    onClick={() => handleViewOrder(order)}
                    className="px-4 py-2 bg-[#E63946] text-white text-sm font-semibold rounded hover:bg-[#D62839] transition-colors"
                  >
                    Ver
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Order Detail Modal */}
      {showModal && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl custom-shadow max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-5 border-b border-[#c5c6cd]/30 flex items-center justify-between bg-white sticky top-0 z-10">
              <div>
                <h2 className="text-xl font-bold text-[#091426]">Detalle de Orden</h2>
                <p className="text-sm text-[#45474c] mt-1">{selectedOrder.order_number}</p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="text-[#45474c] hover:text-[#091426] transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Products Ordered */}
              <div>
                <h3 className="font-bold text-[#091426] mb-3">Productos del Pedido</h3>
                <div className="space-y-3">
                  {orderItems.length === 0 ? (
                    <p className="text-sm text-[#45474c]">Cargando productos...</p>
                  ) : (
                    orderItems.map((item, index) => (
                      <div key={index} className="flex items-center gap-4 p-3 bg-[#f8f9ff] rounded-lg border border-[#c5c6cd]/20">
                        <button
                          onClick={() => setLightboxImage(item.design_image)}
                          className="w-16 h-16 flex-shrink-0 bg-white rounded overflow-hidden hover:ring-2 hover:ring-[#E63946] transition-all cursor-zoom-in relative group"
                          title="Click para ver en grande"
                        >
                          {item.design_image ? (
                            <>
                              <img 
                                src={item.design_image} 
                                alt={item.design_title}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                                </svg>
                              </div>
                            </>
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-[#f0f0f0]">
                              <svg className="w-6 h-6 text-[#999]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                            </div>
                          )}
                        </button>
                        <div className="flex-1">
                          <h4 className="font-semibold text-[#091426]">{item.design_title}</h4>
                          <p className="text-xs text-[#45474c] mt-0.5">Código: {item.design_code}</p>
                          <div className="flex items-center gap-4 mt-2">
                            <span className="text-sm text-[#45474c]">Cantidad: <strong className="text-[#091426]">{item.quantity}</strong></span>
                            <span className="text-sm text-[#45474c]">Precio: <strong className="text-[#091426]">S/. {item.price_at_purchase.toFixed(2)}</strong></span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-[#45474c]">Subtotal</p>
                          <p className="text-lg font-bold text-[#E63946]">
                            S/. {(item.quantity * item.price_at_purchase).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Client Info */}
              <div>
                <h3 className="font-bold text-[#091426] mb-3">Datos del Cliente</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#45474c]">Nombre:</span>
                    <span className="font-semibold text-[#091426]">{selectedOrder.client_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#45474c]">Teléfono:</span>
                    <span className="font-semibold text-[#091426]">{selectedOrder.client_phone}</span>
                  </div>
                  {selectedOrder.client_email && (
                    <div className="flex justify-between">
                      <span className="text-[#45474c]">Email:</span>
                      <span className="font-semibold text-[#091426]">{selectedOrder.client_email}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-[#45474c]">Entrega:</span>
                    <span className="font-semibold text-[#091426]">
                      {selectedOrder.delivery_mode === 'tren' ? 'Estación del Tren' : 'Shalom'}
                    </span>
                  </div>
                  {selectedOrder.delivery_agency && (
                    <div className="flex justify-between">
                      <span className="text-[#45474c]">Agencia:</span>
                      <span className="font-semibold text-[#091426]">{selectedOrder.delivery_agency}</span>
                    </div>
                  )}
                  {selectedOrder.client_notes && (
                    <div>
                      <span className="text-[#45474c]">Notas:</span>
                      <p className="font-semibold text-[#091426] mt-1">{selectedOrder.client_notes}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Receipt Image or Payment Status */}
              <div>
                <h3 className="font-bold text-[#091426] mb-3">Estado de Pago</h3>
                {selectedOrder.paid_in_advance ? (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-4 py-2 rounded-lg text-sm font-bold bg-green-100 text-green-700">
                        ✓ Pagado por adelantado
                      </span>
                    </div>
                    {selectedOrder.receipt_image_path && (
                      <div className="bg-[#f8f9ff] p-4 rounded-xl">
                        <p className="text-xs text-[#45474c] mb-2">Comprobante de pago:</p>
                        <img 
                          src={selectedOrder.receipt_image_path} 
                          alt="Comprobante" 
                          className="w-full max-w-md mx-auto rounded-lg shadow-lg"
                        />
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-2 p-4 bg-orange-50 border border-orange-200 rounded-lg">
                    <svg className="w-5 h-5 text-orange-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p className="text-sm font-bold text-orange-700">Pago pendiente</p>
                      <p className="text-xs text-orange-600 mt-0.5">El cliente pagará en la entrega</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Order Info */}
              <div>
                <h3 className="font-bold text-[#091426] mb-3">Información de la Orden</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#45474c]">Fecha:</span>
                    <span className="font-semibold text-[#091426]">{formatDate(selectedOrder.created_at)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#45474c]">Total:</span>
                    <span className="font-bold text-lg text-[#E63946]">S/. {selectedOrder.total_amount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#45474c]">Estado:</span>
                    {getStatusBadge(selectedOrder.status)}
                  </div>
                </div>
              </div>

              {/* Status Update Actions */}
              <div>
                <h3 className="font-bold text-[#091426] mb-3">Cambiar Estado</h3>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleUpdateStatus(selectedOrder.id, 'processing')}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded transition-colors"
                    disabled={selectedOrder.status === 'processing'}
                  >
                    En Proceso
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(selectedOrder.id, 'completed')}
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded transition-colors"
                    disabled={selectedOrder.status === 'completed'}
                  >
                    Entregado
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(selectedOrder.id, 'cancelled')}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded transition-colors"
                    disabled={selectedOrder.status === 'cancelled'}
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(selectedOrder.id, 'pending')}
                    className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white text-sm font-semibold rounded transition-colors"
                    disabled={selectedOrder.status === 'pending'}
                  >
                    Pendiente
                  </button>
                </div>
              </div>

              {/* Payment Status Toggle */}
              <div>
                <h3 className="font-bold text-[#091426] mb-3">Estado de Pago</h3>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleUpdatePaymentStatus(selectedOrder.id, true)}
                    className={`px-4 py-2 text-sm font-semibold rounded transition-colors ${
                      selectedOrder.paid_in_advance
                        ? 'bg-green-600 text-white cursor-default'
                        : 'bg-green-100 text-green-700 hover:bg-green-600 hover:text-white'
                    }`}
                    disabled={selectedOrder.paid_in_advance}
                  >
                    {selectedOrder.paid_in_advance ? '✓ Pagado' : 'Marcar como Pagado'}
                  </button>
                  <button
                    onClick={() => handleUpdatePaymentStatus(selectedOrder.id, false)}
                    className={`px-4 py-2 text-sm font-semibold rounded transition-colors ${
                      !selectedOrder.paid_in_advance
                        ? 'bg-orange-600 text-white cursor-default'
                        : 'bg-orange-100 text-orange-700 hover:bg-orange-600 hover:text-white'
                    }`}
                    disabled={!selectedOrder.paid_in_advance}
                  >
                    {!selectedOrder.paid_in_advance ? '⚠ Pendiente' : 'Marcar como Pendiente'}
                  </button>
                </div>
              </div>

              {/* Delete Order */}
              <div className="pt-4 border-t border-[#c5c6cd]/30">
                <button
                  onClick={() => handleDeleteOrder(selectedOrder.id, selectedOrder.order_number)}
                  className="w-full px-4 py-3 bg-red-50 hover:bg-red-100 text-red-700 font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Eliminar Orden Definitivamente
                </button>
                <p className="text-xs text-center text-[#999] mt-2">Esta acción no se puede deshacer</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      <Toast 
        message={toastMessage} 
        isVisible={toastVisible} 
        onClose={hideToast}
        type={toastType}
      />

      {/* Lightbox for Product Images */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-[60] flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
            title="Cerrar"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img 
            src={lightboxImage} 
            alt="Diseño" 
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
