'use client';

import React, { useState } from 'react';
import { useCart } from '@/lib/cart-context';
import { STUDIO_DATA } from '@/lib/catalog-data';

export default function CheckoutScreen() {
  const { cart, removeFromCart, updateQuantity, setActiveScreen, clearCart, showToast } = useCart();
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [deliveryMode, setDeliveryMode] = useState<'tren' | 'shalom'>('tren');
  const [shalomAgency, setShalomAgency] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [receiptImage, setReceiptImage] = useState<File | null>(null);
  const [receiptPreview, setReceiptPreview] = useState<string>('');
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'payment'>('cart');

  const totalPrice = cart.reduce((sum, item) => sum + ((item.price || 0) * (item.quantity || 1)), 0);
  const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  
  // Calcular costo de envío según las reglas
  const getShippingCost = () => {
    if (deliveryMode === 'tren') {
      // Tren: S/. 1.50 si es 1 tatuaje, GRATIS desde 2
      if (totalItems >= 2) {
        return 0; // Gratis desde 2 tatuajes
      } else {
        return 1.50; // S/. 1.50 por 1 tatuaje
      }
    } else {
      // Shalom: No se cobra envío (desde 2 tatuajes)
      return 0;
    }
  };

  const shippingCost = getShippingCost();
  const finalTotal = totalPrice + shippingCost;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validar tipo de archivo
    if (!file.type.startsWith('image/')) {
      alert('Por favor selecciona una imagen válida');
      return;
    }

    // Validar tamaño (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('La imagen no debe superar 5MB');
      return;
    }

    setReceiptImage(file);
    
    // Crear preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setReceiptPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleCheckout = async () => {
    // Validaciones
    if (!clientName.trim()) {
      alert('Por favor ingresa tu nombre completo');
      return;
    }

    if (!clientPhone.trim()) {
      alert('Por favor ingresa tu teléfono');
      return;
    }

    if (deliveryMode === 'shalom') {
      if (totalItems < 2) {
        alert('⚠️ El envío por Shalom requiere mínimo 2 tatuajes. Por favor agrega más productos o selecciona "Estación del Tren".');
        return;
      }
      
      if (!shalomAgency.trim()) {
        alert('Por favor ingresa tu ciudad o agencia Shalom');
        return;
      }
    }

    setSubmitting(true);

    try {
      let receiptImagePath = null;
      
      // 1. Subir imagen del comprobante (si existe)
      if (receiptImage) {
        const formData = new FormData();
        formData.append('file', receiptImage);

        const uploadRes = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });

        const uploadData = await uploadRes.json();
        
        if (!uploadData.success) {
          throw new Error('Error al subir el comprobante');
        }
        
        receiptImagePath = uploadData.url;
      }

      // 2. Crear la orden
      const orderData = {
        client_name: clientName.trim(),
        client_phone: clientPhone.trim(),
        client_email: clientEmail.trim() || null,
        delivery_mode: deliveryMode,
        delivery_agency: deliveryMode === 'shalom' ? shalomAgency.trim() : null,
        client_notes: orderNotes.trim() || null,
        receipt_image_path: receiptImagePath,
        total_amount: finalTotal,
        paid_in_advance: receiptImagePath ? true : false, // Nuevo campo
        items: cart.map(item => ({
          design_id: parseInt(item.id),
          quantity: item.quantity || 1,
          price_at_purchase: item.price || 0,
        })),
      };

      const orderRes = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });

      const orderResult = await orderRes.json();

      if (!orderResult.success) {
        throw new Error('Error al crear la orden');
      }

      // 3. Obtener número de orden
      const orderNumber = orderResult.order_number;
      
      // 4. Crear mensaje de WhatsApp
      const adminOrderUrl = `${window.location.origin}/admin/orders?order=${orderNumber}`;
      
      let message = `Hola! Acabo de realizar mi pedido 🛒\n\n`;
      message += `📋 *Orden:* ${orderNumber}\n`;
      message += `🎨 *Tatuajes:* ${totalItems} unidad${totalItems > 1 ? 'es' : ''}\n`;
      message += `💰 *Subtotal:* S/. ${totalPrice.toFixed(2)}\n`;
      if (shippingCost > 0) {
        message += `🚚 *Envío:* S/. ${shippingCost.toFixed(2)}\n`;
      } else {
        message += `🚚 *Envío:* GRATIS ✅\n`;
      }
      message += `💳 *Total:* S/. ${finalTotal.toFixed(2)}\n\n`;
      
      if (receiptImagePath) {
        message += `✅ Ya realicé el pago por adelantado (ver comprobante)\n\n`;
      } else {
        message += `📌 Pago pendiente (pagaré en la entrega)\n\n`;
      }
      
      message += `🔗 Ver orden completa:\n${adminOrderUrl}\n\n`;
      message += `Por favor gestiona mi pedido.\n`;
      message += `Gracias! 😊`;

      const encoded = encodeURIComponent(message);
      const waUrl = `https://wa.me/${STUDIO_DATA.phone}?text=${encoded}`;
      
      // 4. Abrir WhatsApp - Usar location.href para iOS (más confiable que window.open)
      // Guardamos la URL antes de redirigir
      const redirectUrl = waUrl;
      
      // 5. Guardar orden en localStorage para seguimiento (7 días)
      try {
        const existingOrders = JSON.parse(localStorage.getItem('aaronink_my_orders') || '[]');
        existingOrders.push({
          id: orderNumber,
          timestamp: Date.now()
        });
        localStorage.setItem('aaronink_my_orders', JSON.stringify(existingOrders));
        
        // Disparar evento para actualizar el header
        window.dispatchEvent(new Event('orderCreated'));
      } catch (error) {
        console.warn('Error saving order to localStorage:', error);
      }
      
      // 6. Limpiar carrito
      clearCart();
      
      // 7. Mostrar mensaje de éxito
      showToast(`✓ Orden ${orderNumber} creada exitosamente`);
      
      // 8. Redirigir a WhatsApp (location.href funciona mejor en iOS que window.open)
      setTimeout(() => {
        window.location.href = redirectUrl;
      }, 500);

    } catch (error) {
      console.error('Error:', error);
      alert('Hubo un error al procesar tu orden. Por favor intenta de nuevo.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-[#E0E0E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="text-sm text-[#666]">
            <button
              onClick={() => setActiveScreen('home')}
              className="hover:text-[#000] transition-colors"
            >
              Inicio
            </button>
            <span className="mx-2">›</span>
            {checkoutStep === 'cart' ? (
              <span className="text-[#000] font-medium">Tu carrito</span>
            ) : (
              <>
                <button
                  onClick={() => setCheckoutStep('cart')}
                  className="hover:text-[#000] transition-colors"
                >
                  Tu carrito
                </button>
                <span className="mx-2">›</span>
                <span className="text-[#000] font-medium">Pago y envío</span>
              </>
            )}
          </nav>
        </div>
      </div>

      {/* Title */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-[#000] text-center">
          {checkoutStep === 'cart' ? 'Carrito de compra' : 'Información de pago y envío'}
        </h1>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {cart.length === 0 ? (
          <div className="bg-white rounded-lg p-12 text-center">
            <span className="material-symbols-outlined text-[64px] text-[#DDD] mb-4">shopping_cart</span>
            <p className="text-lg text-[#666] mb-6">Tu carrito está vacío</p>
            <button
              onClick={() => setActiveScreen('home')}
              className="bg-[#000] hover:bg-[#1a1a1a] text-white font-semibold px-8 py-3 rounded transition-colors"
            >
              Ir a comprar
            </button>
          </div>
        ) : checkoutStep === 'cart' ? (
          // STEP 1: CART VIEW
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Cart items table */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg overflow-hidden">
                {/* Table header */}
                <div className="hidden md:grid md:grid-cols-12 gap-4 px-6 py-4 border-b border-[#E0E0E0] bg-[#FAFAFA]">
                  <div className="col-span-5 text-xs font-semibold text-[#666] uppercase">Producto</div>
                  <div className="col-span-2 text-xs font-semibold text-[#666] uppercase text-center">Precio</div>
                  <div className="col-span-3 text-xs font-semibold text-[#666] uppercase text-center">Cantidad</div>
                  <div className="col-span-2 text-xs font-semibold text-[#666] uppercase text-right">Total</div>
                </div>

                {/* Cart items */}
                <div className="divide-y divide-[#E0E0E0]">
                  {cart.map((item) => {
                    const itemTotal = (item.price || 0) * (item.quantity || 1);
                    return (
                      <div key={item.id} className="p-6">
                        {/* Mobile layout */}
                        <div className="md:hidden space-y-4">
                          <div className="flex gap-4">
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-[#999] hover:text-[#E63946] transition-colors"
                              aria-label="Eliminar"
                              type="button"
                            >
                              <span className="material-symbols-outlined text-[18px]">delete</span>
                            </button>
                            <div className="w-20 h-20 flex-shrink-0 bg-[#F5F5F5] rounded overflow-hidden">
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
                            <div className="flex-1">
                              <h3 className="font-semibold text-[#000] text-sm mb-1">{item.title}</h3>
                              <p className="text-xs text-[#666]">{item.subtitle}</p>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-[#666]">Precio:</span>
                            <span className="font-semibold text-sm text-[#000]">S/. {(item.price || 0).toFixed(2)}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-[#666]">Cantidad:</span>
                            <div className="flex items-center gap-3">
                              <button
                                onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}
                                className="w-9 h-9 flex items-center justify-center bg-white border-2 border-[#000] text-[#000] hover:bg-[#000] hover:text-white transition-colors rounded font-bold text-lg shadow-sm"
                                type="button"
                              >
                                −
                              </button>
                              <span className="text-lg font-bold min-w-[35px] text-center text-[#000]">{item.quantity || 1}</span>
                              <button
                                onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                                className="w-9 h-9 flex items-center justify-center bg-white border-2 border-[#000] text-[#000] hover:bg-[#000] hover:text-white transition-colors rounded font-bold text-lg shadow-sm"
                                type="button"
                              >
                                +
                              </button>
                            </div>
                          </div>
                          <div className="flex items-center justify-between pt-2 border-t border-[#E0E0E0]">
                            <span className="text-sm text-[#666]">Total:</span>
                            <span className="font-bold text-base text-[#000]">S/. {itemTotal.toFixed(2)}</span>
                          </div>
                        </div>

                        {/* Desktop layout */}
                        <div className="hidden md:grid md:grid-cols-12 gap-4 items-center">
                          {/* Producto */}
                          <div className="col-span-5 flex items-center gap-3">
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-[#999] hover:text-[#E63946] transition-colors flex-shrink-0"
                              aria-label="Eliminar"
                              type="button"
                            >
                              <span className="material-symbols-outlined text-[18px]">delete</span>
                            </button>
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
                            <div>
                              <h3 className="font-semibold text-sm text-[#000]">{item.title}</h3>
                              <p className="text-xs text-[#666] mt-1">{item.subtitle}</p>
                            </div>
                          </div>

                          {/* Precio */}
                          <div className="col-span-2 text-center">
                            <span className="text-sm font-semibold text-[#000]">S/. {(item.price || 0).toFixed(2)}</span>
                          </div>

                          {/* Cantidad */}
                          <div className="col-span-3 flex items-center justify-center gap-3">
                            <button
                              onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}
                              className="w-9 h-9 flex items-center justify-center bg-white border-2 border-[#000] text-[#000] hover:bg-[#000] hover:text-white transition-colors rounded font-bold text-lg shadow-sm"
                              type="button"
                            >
                              −
                            </button>
                            <span className="text-lg font-bold min-w-[35px] text-center text-[#000]">{item.quantity || 1}</span>
                            <button
                              onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                              className="w-9 h-9 flex items-center justify-center bg-white border-2 border-[#000] text-[#000] hover:bg-[#000] hover:text-white transition-colors rounded font-bold text-lg shadow-sm"
                              type="button"
                            >
                              +
                            </button>
                          </div>

                          {/* Total */}
                          <div className="col-span-2 text-right">
                            <span className="text-sm font-bold text-[#000]">S/. {itemTotal.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Info sections - Desktop only */}
              <div className="hidden md:grid md:grid-cols-3 gap-6 mt-6">
                <div className="text-center p-6 bg-white rounded-lg">
                  <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                    <svg className="w-8 h-8 text-[#666]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-sm text-[#000] mb-2">¿Tienes preguntas?</h3>
                  <p className="text-xs text-[#666] mb-3">WhatsApp: +51 917 513 150</p>
                </div>
                <div className="text-center p-6 bg-white rounded-lg">
                  <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                    <svg className="w-8 h-8 text-[#666]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-sm text-[#000] mb-2">Compras seguras</h3>
                  <p className="text-xs text-[#666]">Todas las transacciones están protegidas por tecnología SSL.</p>
                </div>
                <div className="text-center p-6 bg-white rounded-lg">
                  <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                    <svg className="w-8 h-8 text-[#666]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-sm text-[#000] mb-2">Protección de la privacidad</h3>
                  <p className="text-xs text-[#666]">Su privacidad es siempre nuestra máxima prioridad.</p>
                </div>
              </div>
            </div>

            {/* Right: Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg p-6 sticky top-4">
                {/* Progress bar */}
                <div className="mb-4">
                  <div className="relative">
                    <div className="h-1 bg-[#E0E0E0] rounded-full overflow-hidden">
                      <div className="h-full bg-green-600 rounded-full" style={{width: '50%'}} />
                    </div>
                    <div className="absolute left-0 -top-2 w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-xs text-green-600 font-semibold">1. Carrito</span>
                    <span className="text-xs text-[#999]">2. Pago</span>
                  </div>
                </div>

                {/* Order summary */}
                <div className="mb-6 pb-6 border-b border-[#E0E0E0]">
                  <h3 className="font-semibold text-sm text-[#000] mb-3">Resumen del pedido</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#666]">Subtotal ({totalItems} {totalItems === 1 ? 'tatuaje' : 'tatuajes'}):</span>
                      <span className="font-semibold text-[#000]">S/. {totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#666]">Envío:</span>
                      <span className="text-xs text-[#999]">Se calcula en el siguiente paso</span>
                    </div>
                    <div className="pt-3 mt-3 border-t border-[#E0E0E0]">
                      <div className="flex items-baseline justify-between">
                        <span className="text-base font-bold text-[#000]">Subtotal:</span>
                        <span className="text-2xl font-bold text-[#000]">S/. {totalPrice.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Order notes */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-[#000] mb-2">
                    Agregar nota de pedido
                  </label>
                  <textarea
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    placeholder="¿Alguna indicación especial?"
                    rows={3}
                    className="w-full px-3 py-2 border border-[#DDD] rounded text-sm text-[#000] placeholder:text-[#999] focus:outline-none focus:border-[#000] resize-none"
                  />
                </div>

                {/* Checkout button */}
                <button
                  onClick={() => setCheckoutStep('payment')}
                  className="w-full py-3 px-4 bg-[#000] hover:bg-[#1a1a1a] text-white font-semibold text-sm transition-colors rounded"
                  type="button"
                >
                  Proceder al pago
                </button>

                {/* Info text */}
                <p className="text-xs text-[#999] text-center mt-3">
                  Envío gratis disponible según modalidad
                </p>
              </div>
            </div>
          </div>
        ) : (
          // STEP 2: PAYMENT VIEW
          <div className="max-w-3xl mx-auto">
            {/* Back button */}
            <button
              onClick={() => setCheckoutStep('cart')}
              className="flex items-center gap-2 text-[#666] hover:text-[#000] transition-colors mb-6"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Volver al carrito
            </button>

            {/* Progress indicator */}
            <div className="bg-white rounded-lg p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-sm text-green-600 font-semibold">1. Carrito</span>
                </div>
                <div className="flex-1 h-1 bg-green-600 mx-4"></div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-sm">2</div>
                  <span className="text-sm text-green-600 font-semibold">2. Pago y Envío</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-sm border border-[#E0E0E0]">
              <div className="space-y-6">
              {/* Personal info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#000] mb-2">
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Ej. Samir Coronado Vargas"
                    className="w-full px-4 py-3 border border-[#DDD] rounded text-sm text-[#000] placeholder:text-[#999] focus:outline-none focus:border-[#000] focus:ring-2 focus:ring-[#000] focus:ring-opacity-10"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#000] mb-2">
                    Teléfono / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="Ej. 983753468"
                    className="w-full px-4 py-3 border border-[#DDD] rounded text-sm text-[#000] placeholder:text-[#999] focus:outline-none focus:border-[#000] focus:ring-2 focus:ring-[#000] focus:ring-opacity-10"
                    required
                  />
                </div>
              </div>

              {/* Delivery mode */}
              <div>
                <label className="block text-sm font-medium text-[#000] mb-3">
                  Modalidad de Entrega *
                </label>
                <div className="space-y-3">
                  <label className="flex items-start gap-3 p-4 border-2 border-[#DDD] rounded-lg cursor-pointer hover:border-[#000] transition-colors has-[:checked]:border-[#000] has-[:checked]:bg-[#F9F9F9]">
                    <input
                      type="radio"
                      value="tren"
                      checked={deliveryMode === 'tren'}
                      onChange={(e) => setDeliveryMode(e.target.value as 'tren')}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="font-semibold text-sm text-[#000]">🚉 Estación del Tren (Lima)</div>
                      <div className="text-xs text-[#666] mt-1">
                        S/. 1.50 (1 tatuaje) · <span className="text-green-600 font-semibold">GRATIS desde 2 tatuajes</span>
                      </div>
                      <div className="text-xs text-[#666] mt-1">Lunes a Sábado · 4:00 PM - 7:00 PM</div>
                    </div>
                  </label>
                  
                  <label className="flex items-start gap-3 p-4 border-2 border-[#DDD] rounded-lg cursor-pointer hover:border-[#000] transition-colors has-[:checked]:border-[#000] has-[:checked]:bg-[#F9F9F9]">
                    <input
                      type="radio"
                      value="shalom"
                      checked={deliveryMode === 'shalom'}
                      onChange={(e) => setDeliveryMode(e.target.value as 'shalom')}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="font-semibold text-sm text-[#000]">📦 Envío por Shalom (Todo el Perú)</div>
                      <div className="text-xs text-[#666] mt-1">
                        A partir de 2 tatuajes · Mínimo 2 unidades
                      </div>
                      <div className="text-xs text-[#666] mt-1">Despacho: 3:00 PM mismo día</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Shalom agency - conditional */}
              {deliveryMode === 'shalom' && (
                <div>
                  <label className="block text-sm font-medium text-[#000] mb-2">
                    Ciudad o Agencia Shalom *
                  </label>
                  <input
                    type="text"
                    value={shalomAgency}
                    onChange={(e) => setShalomAgency(e.target.value)}
                    placeholder="Ej. Chiclayo - Agencia Central"
                    className="w-full px-4 py-3 border border-[#DDD] rounded text-sm text-[#000] placeholder:text-[#999] focus:outline-none focus:border-[#000] focus:ring-2 focus:ring-[#000] focus:ring-opacity-10"
                    required
                  />
                </div>
              )}

              {/* Final total */}
              <div className="p-6 bg-[#F9F9F9] rounded-lg border border-[#E0E0E0]">
                <h3 className="font-semibold text-sm text-[#000] mb-3">Resumen final</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#666]">Subtotal ({totalItems} {totalItems === 1 ? 'tatuaje' : 'tatuajes'}):</span>
                    <span className="font-semibold text-[#000]">S/. {totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#666]">Envío ({deliveryMode === 'tren' ? 'Tren' : 'Shalom'}):</span>
                    {shippingCost === 0 ? (
                      <span className="font-semibold text-green-600">GRATIS ✓</span>
                    ) : (
                      <span className="font-semibold text-[#000]">S/. {shippingCost.toFixed(2)}</span>
                    )}
                  </div>
                  <div className="pt-3 mt-3 border-t border-[#DDD]">
                    <div className="flex items-baseline justify-between">
                      <span className="text-lg font-bold text-[#000]">Total a pagar:</span>
                      <span className="text-3xl font-bold text-[#000]">S/. {finalTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                
                {/* Shipping info message */}
                {deliveryMode === 'shalom' && totalItems < 2 && (
                  <div className="text-xs text-[#E63946] bg-red-50 border border-red-200 rounded p-3 mt-4">
                    ⚠️ <strong>Envío por Shalom requiere mínimo 2 tatuajes.</strong> Por favor agrega más productos o elige "Estación del Tren".
                  </div>
                )}
                {deliveryMode === 'shalom' && totalItems >= 2 && (
                  <div className="text-xs text-[#666] bg-blue-50 border border-blue-200 rounded p-3 mt-4">
                    📦 <strong>Envío disponible</strong> · Despacho: 3:00 PM mismo día
                  </div>
                )}
                {deliveryMode === 'tren' && totalItems === 1 && (
                  <div className="text-xs text-[#666] bg-gray-50 border border-gray-200 rounded p-3 mt-4">
                    📍 <strong>Costo de envío: S/. 1.50</strong> · Horario: 4:00 PM - 7:00 PM
                  </div>
                )}
                {deliveryMode === 'tren' && totalItems >= 2 && (
                  <div className="text-xs text-green-600 bg-green-50 border border-green-200 rounded p-3 mt-4">
                    ✓ <strong>Envío gratis</strong> · Horario: 4:00 PM - 7:00 PM
                  </div>
                )}
              </div>

              {/* Datos de Yape */}
              <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                <h3 className="font-semibold text-sm text-[#000] mb-2">💳 ¿Deseas asegurar tu pedido?</h3>
                <p className="text-sm text-[#666] mb-2">
                  Puedes realizar el pago ahora por Yape/Plin y tu pedido estará confirmado:
                </p>
                <p className="text-sm text-[#666]">
                  <strong>Número:</strong> {STUDIO_DATA.yapeNumber}<br />
                  <strong>Titular:</strong> {STUDIO_DATA.yapeOwner}
                </p>
                <p className="text-xs text-[#999] mt-2">
                  También puedes pagar en la entrega si lo prefieres 😊
                </p>
              </div>

              {/* Upload comprobante */}
              <div>
                <label className="block text-sm font-medium text-[#000] mb-2">
                  Comprobante de Pago
                  <span className="text-xs text-[#666] font-normal ml-2">(Opcional - Solo si pagaste ahora)</span>
                </label>
                {!receiptPreview ? (
                  <label className="block cursor-pointer">
                    <div className="border-2 border-dashed border-[#DDD] rounded p-8 text-center hover:border-[#000] transition-colors">
                      <svg className="w-16 h-16 mx-auto mb-3 text-[#999]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                      <p className="text-sm text-[#000] font-medium mb-1">Click para subir tu comprobante</p>
                      <p className="text-xs text-[#999]">PNG, JPG (máx. 5MB)</p>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                ) : (
                  <div className="relative">
                    <img 
                      src={receiptPreview} 
                      alt="Comprobante" 
                      className="w-full max-h-64 object-contain border border-[#DDD] rounded bg-[#F5F5F5] p-4"
                    />
                    <button
                      onClick={() => {
                        setReceiptImage(null);
                        setReceiptPreview('');
                      }}
                      className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors shadow-lg"
                      type="button"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>

              {/* Submit button */}
              <button
                onClick={handleCheckout}
                disabled={submitting}
                className="w-full py-4 px-6 bg-[#000] hover:bg-[#1a1a1a] disabled:bg-[#999] disabled:cursor-not-allowed text-white font-bold text-base transition-colors rounded-lg shadow-sm"
                type="button"
              >
                {submitting ? 'Procesando pedido...' : 'Finalizar Compra'}
              </button>

              <p className="text-xs text-center text-[#999]">
                Al hacer clic en "Finalizar Compra", serás redirigido a WhatsApp para confirmar tu pedido
              </p>
            </div>
          </div>
          </div>
        )}
      </div>
    </div>
  );
}
