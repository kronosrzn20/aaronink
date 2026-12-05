// app/admin/page.tsx
import { query } from '@/lib/turso';
import { DashboardStats } from '@/types/database';
import Link from 'next/link';

async function getStats(): Promise<DashboardStats> {
  const totalOrders = await query<{ count: number }>(
    'SELECT COUNT(*) as count FROM orders'
  );
  const pendingOrders = await query<{ count: number }>(
    "SELECT COUNT(*) as count FROM orders WHERE status = 'pending'"
  );
  const totalDesigns = await query<{ count: number }>(
    'SELECT COUNT(*) as count FROM designs'
  );
  const outOfStock = await query<{ count: number }>(
    'SELECT COUNT(*) as count FROM designs WHERE in_stock = 0'
  );
  const totalCategories = await query<{ count: number }>(
    'SELECT COUNT(*) as count FROM categories WHERE is_visible = 1'
  );
  const ordersThisWeek = await query<{ count: number }>(
    "SELECT COUNT(*) as count FROM orders WHERE created_at >= date('now', '-7 days')"
  );
  const ordersThisMonth = await query<{ count: number}>(
    "SELECT COUNT(*) as count FROM orders WHERE created_at >= date('now', 'start of month')"
  );

  return {
    total_orders: totalOrders[0]?.count || 0,
    pending_orders: pendingOrders[0]?.count || 0,
    total_designs: totalDesigns[0]?.count || 0,
    out_of_stock: outOfStock[0]?.count || 0,
    total_categories: totalCategories[0]?.count || 0,
    orders_this_week: ordersThisWeek[0]?.count || 0,
    orders_this_month: ordersThisMonth[0]?.count || 0,
  };
}

export default async function AdminDashboard() {
  const stats = await getStats();

  return (
    <div className="space-y-8">
      {/* Header Premium */}
      <div className="relative overflow-hidden rounded-2xl bg-white border border-[#c5c6cd]/20 custom-shadow p-8">
        <div className="relative">
          <div className="inline-block px-3 py-1 bg-[#E63946]/10 rounded-full text-[#E63946] text-xs font-semibold uppercase tracking-wider mb-3">
            Panel de Control
          </div>
          <h1 className="text-4xl font-bold text-[#091426] mb-2">
            Dashboard
          </h1>
          <p className="text-[#45474c] text-lg">
            Bienvenido al panel de administración de AaronInk
          </p>
        </div>
      </div>

      {/* Stats Grid Premium */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Órdenes */}
        <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <div className="px-3 py-1 bg-white/20 rounded-full">
                <span className="text-white text-xs font-semibold uppercase tracking-wider">
                  Total
                </span>
              </div>
            </div>
            <div className="text-5xl font-bold text-white mb-2">
              {stats.total_orders}
            </div>
            <div className="text-white/80 font-medium">Órdenes</div>
          </div>
        </div>

        {/* Pendientes */}
        <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="px-3 py-1 bg-white/20 rounded-full">
                <span className="text-white text-xs font-semibold uppercase tracking-wider">
                  Pendiente
                </span>
              </div>
            </div>
            <div className="text-5xl font-bold text-white mb-2">
              {stats.pending_orders}
            </div>
            <div className="text-white/80 font-medium">Por Procesar</div>
          </div>
        </div>

        {/* Total Diseños */}
        <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#E63946] to-[#C01828] p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="px-3 py-1 bg-white/20 rounded-full">
                <span className="text-white text-xs font-semibold uppercase tracking-wider">
                  Total
                </span>
              </div>
            </div>
            <div className="text-5xl font-bold text-white mb-2">
              {stats.total_designs}
            </div>
            <div className="text-white/80 font-medium">Diseños</div>
          </div>
        </div>

        {/* Sin Stock */}
        <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-500 to-purple-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div className="px-3 py-1 bg-white/20 rounded-full">
                <span className="text-white text-xs font-semibold uppercase tracking-wider">
                  Ocultos
                </span>
              </div>
            </div>
            <div className="text-5xl font-bold text-white mb-2">
              {stats.out_of_stock}
            </div>
            <div className="text-white/80 font-medium">Sin Stock</div>
          </div>
        </div>
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        <div className="bg-white border border-[#c5c6cd]/20 rounded-2xl custom-shadow p-4 md:p-6 hover:shadow-lg transition-all duration-300">
          <div className="flex flex-col md:flex-row items-center gap-3 md:gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-100 to-cyan-200 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
              </svg>
            </div>
            <div className="text-center md:text-left">
              <h4 className="text-2xl md:text-3xl font-bold text-[#091426]">
                {stats.total_categories}
              </h4>
              <p className="text-xs md:text-sm text-[#45474c] font-medium">Total Catálogos</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#c5c6cd]/20 rounded-2xl custom-shadow p-4 md:p-6 hover:shadow-lg transition-all duration-300">
          <div className="flex flex-col md:flex-row items-center gap-3 md:gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="text-center md:text-left">
              <h4 className="text-2xl md:text-3xl font-bold text-[#091426]">
                {stats.orders_this_week}
              </h4>
              <p className="text-xs md:text-sm text-[#45474c] font-medium">Esta Semana</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#c5c6cd]/20 rounded-2xl custom-shadow p-4 md:p-6 hover:shadow-lg transition-all duration-300">
          <div className="flex flex-col md:flex-row items-center gap-3 md:gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-100 to-pink-200 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div className="text-center md:text-left">
              <h4 className="text-2xl md:text-3xl font-bold text-[#091426]">
                {stats.orders_this_month}
              </h4>
              <p className="text-xs md:text-sm text-[#45474c] font-medium">Este Mes</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions Premium */}
      <div className="bg-white border border-[#c5c6cd]/20 rounded-2xl custom-shadow p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-[#E63946] to-[#C01828] rounded-xl flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-[#091426] uppercase tracking-wide">
            Acciones Rápidas
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/admin/designs"
            className="group relative overflow-hidden px-6 py-4 bg-gradient-to-br from-[#E63946]/20 to-[#C01828]/20 hover:from-[#E63946] hover:to-[#C01828] border border-[#E63946]/30 hover:border-[#E63946] rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-[#E63946]/20"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/10 group-hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors">
                <svg className="w-5 h-5 text-[#E63946] group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <span className="text-[#E63946] group-hover:text-white font-semibold transition-colors">
                Nuevo Diseño
              </span>
            </div>
          </Link>

          <Link
            href="/admin/catalogs"
            className="group relative overflow-hidden px-6 py-4 bg-gradient-to-br from-[#E63946]/20 to-[#C01828]/20 hover:from-[#E63946] hover:to-[#C01828] border border-[#E63946]/30 hover:border-[#E63946] rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-[#E63946]/20"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/10 group-hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors">
                <svg className="w-5 h-5 text-[#E63946] group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <span className="text-[#E63946] group-hover:text-white font-semibold transition-colors">
                Nuevo Catálogo
              </span>
            </div>
          </Link>

          <Link
            href="/admin/orders"
            className="group relative overflow-hidden px-6 py-4 bg-blue-50 hover:bg-blue-100 border border-blue-200 hover:border-blue-300 rounded-xl transition-all duration-300"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 group-hover:bg-blue-200 rounded-lg flex items-center justify-center transition-colors">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <span className="text-[#091426] font-semibold">
                Ver Órdenes
              </span>
            </div>
          </Link>

          <Link
            href="/admin/settings"
            className="group relative overflow-hidden px-6 py-4 bg-purple-50 hover:bg-purple-100 border border-purple-200 hover:border-purple-300 rounded-xl transition-all duration-300"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 group-hover:bg-purple-200 rounded-lg flex items-center justify-center transition-colors">
                <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <span className="text-[#091426] font-semibold">
                Configuración
              </span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
