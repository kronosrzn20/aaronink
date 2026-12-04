export default function OrdersPage() {
  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header */}
      <div className="bg-white p-6 md:p-8 rounded-2xl custom-shadow border border-[#c5c6cd]/20">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-[#E63946] to-[#D62839] rounded-xl flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-[#091426] uppercase tracking-tight">
              Órdenes
            </h1>
            <p className="text-[#45474c] text-sm font-medium mt-1">
              Gestiona los pedidos de tus clientes
            </p>
          </div>
        </div>
      </div>

      {/* Empty State */}
      <div className="bg-white rounded-2xl custom-shadow border border-[#c5c6cd]/20 overflow-hidden">
        <div className="p-12 md:p-16 text-center">
          <div className="w-20 h-20 mx-auto bg-[#f8f9ff] rounded-2xl flex items-center justify-center mb-6">
            <svg className="w-10 h-10 text-[#45474c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
          </div>
          
          <h2 className="text-xl font-bold text-[#091426] mb-3">
            Aún no hay órdenes
          </h2>
          
          <p className="text-[#45474c] text-sm max-w-md mx-auto leading-relaxed">
            Las órdenes aparecerán aquí cuando los clientes hagan pedidos desde la web pública.
            Podrás ver los detalles de cada pedido, diseños solicitados e información de contacto.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#E63946] hover:bg-[#D62839] text-white rounded-xl font-bold text-sm uppercase tracking-wide transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <span>Ver Catálogo Público</span>
            </a>
            
            <a
              href="/admin/designs"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white hover:bg-[#f8f9ff] border border-[#c5c6cd] text-[#091426] rounded-xl font-bold text-sm uppercase tracking-wide transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>Gestionar Diseños</span>
            </a>
          </div>

          {/* Info Cards */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
            <div className="p-5 bg-[#f8f9ff] rounded-xl border border-[#c5c6cd]/30">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mb-3">
                <svg className="w-5 h-5 text-[#E63946]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="font-bold text-[#091426] text-sm mb-1">Pedidos en tiempo real</h3>
              <p className="text-[#45474c] text-xs leading-relaxed">
                Los pedidos llegarán automáticamente cuando los clientes completen el checkout
              </p>
            </div>

            <div className="p-5 bg-[#f8f9ff] rounded-xl border border-[#c5c6cd]/30">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mb-3">
                <svg className="w-5 h-5 text-[#E63946]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <h3 className="font-bold text-[#091426] text-sm mb-1">Notificaciones</h3>
              <p className="text-[#45474c] text-xs leading-relaxed">
                Recibirás notificaciones por cada nuevo pedido realizado en la web
              </p>
            </div>

            <div className="p-5 bg-[#f8f9ff] rounded-xl border border-[#c5c6cd]/30">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mb-3">
                <svg className="w-5 h-5 text-[#E63946]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-[#091426] text-sm mb-1">Información completa</h3>
              <p className="text-[#45474c] text-xs leading-relaxed">
                Verás datos de contacto, diseños, método de entrega y notas del cliente
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
