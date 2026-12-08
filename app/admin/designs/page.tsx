'use client';

import { useEffect, useState } from 'react';
import { DesignWithCategory, Category } from '@/types/database';
import Toast from '@/components/Toast';

export default function DesignsPage() {
  const [designs, setDesigns] = useState<DesignWithCategory[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [stockFilter, setStockFilter] = useState<'all' | 'stock' | 'no-stock'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingDesign, setEditingDesign] = useState<DesignWithCategory | null>(null);
  const [formData, setFormData] = useState({
    code: '',
    title: '',
    description: '',
    category_id: 0,
    image_path: '',
    in_stock: true,
    price: 0,
  });
  const [uploading, setUploading] = useState(false);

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
    loadDesigns();
    loadCategories();
  }, []);

  const loadDesigns = async () => {
    const res = await fetch('/api/admin/designs');
    const data = await res.json();
    setDesigns(data);
    setLoading(false);
  };

  const loadCategories = async () => {
    const res = await fetch('/api/admin/catalogs');
    const data = await res.json();
    setCategories(data);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (data.success) {
        setFormData((prev) => ({ ...prev, image_path: data.url }));
        showToast('✓ Imagen subida correctamente', 'success');
      } else {
        showToast(data.error || 'Error al subir imagen', 'error');
      }
    } catch (error) {
      showToast('Error al subir la imagen', 'error');
    } finally {
      setUploading(false);
    }
  };

  const toggleStock = async (id: number) => {
    await fetch(`/api/admin/designs/${id}`, {
      method: 'PATCH',
    });
    loadDesigns();
    showToast('✓ Stock actualizado correctamente', 'success');
  };

  const openCreateModal = () => {
    setEditingDesign(null);
    setFormData({
      code: '',
      title: '',
      description: '',
      category_id: 0, // Forzar a que el usuario seleccione un catálogo
      image_path: '',
      in_stock: true,
      price: 0,
    });
    setShowModal(true);
  };

  const openEditModal = (design: DesignWithCategory) => {
    setEditingDesign(design);
    setFormData({
      code: design.code,
      title: design.title,
      description: design.description || '',
      category_id: design.category_id,
      image_path: design.image_path || '',
      in_stock: design.in_stock,
      price: design.price || 0,
    });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingDesign) {
        await fetch(`/api/admin/designs/${editingDesign.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        showToast('✓ Diseño actualizado correctamente', 'success');
      } else {
        await fetch('/api/admin/designs', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        showToast('✓ Diseño creado correctamente', 'success');
      }
      
      setShowModal(false);
      // Esperar un momento antes de recargar para asegurar que el backend actualizó
      setTimeout(() => {
        loadDesigns();
      }, 100);
    } catch (error) {
      showToast('Error al guardar el diseño', 'error');
    }
  };

  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`¿Estás seguro de eliminar el diseño "${title}"?`)) {
      return;
    }
    
    try {
      await fetch(`/api/admin/designs/${id}`, {
        method: 'DELETE',
      });
      showToast('✓ Diseño eliminado correctamente', 'success');
      loadDesigns();
    } catch (error) {
      showToast('Error al eliminar el diseño', 'error');
    }
  };

  // Filter designs
  const filteredDesigns = designs.filter((d) => {
    // Search filter
    const matchesSearch = searchQuery === '' || 
      d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.category_title.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Category filter
    const matchesCategory = categoryFilter === 'all' || d.category_title === categoryFilter;
    
    // Stock filter
    const matchesStock = 
      stockFilter === 'all' ||
      (stockFilter === 'stock' && d.in_stock) ||
      (stockFilter === 'no-stock' && !d.in_stock);
    
    return matchesSearch && matchesCategory && matchesStock;
  });

  // Get unique categories
  const categoryNames = Array.from(new Set(designs.map((d) => d.category_title)));

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-[#091426]">Cargando diseños...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header Stats */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-white p-5 md:p-6 rounded-2xl custom-shadow border border-[#c5c6cd]/20">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-red-100 rounded-xl">
              <svg className="w-6 h-6 text-[#E63946]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
          <p className="text-xs text-[#45474c] font-bold uppercase">Total Diseños</p>
          <p className="text-2xl font-black text-[#091426] mt-2">{designs.length}</p>
        </div>

        <div className="bg-white p-5 md:p-6 rounded-2xl custom-shadow border border-[#c5c6cd]/20">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 rounded-xl">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <p className="text-xs text-[#45474c] font-bold uppercase">Con Stock</p>
          <p className="text-2xl font-black text-[#091426] mt-2">
            {designs.filter(d => d.in_stock).length}
          </p>
        </div>

        <div className="bg-white p-5 md:p-6 rounded-2xl custom-shadow border border-[#c5c6cd]/20">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-amber-100 rounded-xl">
              <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <p className="text-xs text-[#45474c] font-bold uppercase">Sin Stock</p>
          <p className="text-2xl font-black text-[#091426] mt-2">
            {designs.filter(d => !d.in_stock).length}
          </p>
        </div>

        <div className="bg-white p-5 md:p-6 rounded-2xl custom-shadow border border-[#c5c6cd]/20">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 rounded-xl">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
              </svg>
            </div>
          </div>
          <p className="text-xs text-[#45474c] font-bold uppercase">Catálogos</p>
          <p className="text-2xl font-black text-[#091426] mt-2">{categoryNames.length}</p>
        </div>
      </section>

      {/* Main Table Section */}
      <section className="bg-white rounded-2xl custom-shadow border border-[#c5c6cd]/20 overflow-hidden">
        <div className="px-4 md:px-6 py-4 md:py-5 bg-[#fff5f5]/60 border-b border-[#c5c6cd]/30">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
            <div>
              <h3 className="text-lg font-bold text-[#091426]">Gestión de Diseños</h3>
              <p className="text-xs text-[#45474c] mt-0.5">
                {filteredDesigns.length} de {designs.length} diseños
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <svg className="absolute left-3 top-2.5 w-4 h-4 text-[#45474c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Buscar diseño..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white pl-9 pr-4 py-2 border border-[#c5c6cd] rounded-xl text-xs font-medium text-[#091426] placeholder:text-[#45474c] outline-none focus:ring-2 focus:ring-[#E63946]"
                />
              </div>
              
              <button 
                onClick={openCreateModal}
                className="px-4 py-2 bg-[#E63946] hover:bg-[#D62839] text-white rounded-xl font-bold text-xs uppercase tracking-wide transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Nuevo Diseño
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Category Filter */}
            <div>
              <label className="block text-[#45474c] text-xs font-bold uppercase mb-2">
                Catálogo
              </label>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setCategoryFilter('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors ${
                    categoryFilter === 'all'
                      ? 'bg-[#E63946] text-white'
                      : 'bg-white text-[#45474c] border border-[#c5c6cd] hover:bg-[#f8f9ff]'
                  }`}
                >
                  Todas ({designs.length})
                </button>
                {categoryNames.map((category) => {
                  const count = designs.filter((d) => d.category_title === category).length;
                  return (
                    <button
                      key={category}
                      onClick={() => setCategoryFilter(category)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors ${
                        categoryFilter === category
                          ? 'bg-[#E63946] text-white'
                          : 'bg-white text-[#45474c] border border-[#c5c6cd] hover:bg-[#f8f9ff]'
                      }`}
                    >
                      {category} ({count})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Stock Filter */}
            <div>
              <label className="block text-[#45474c] text-xs font-bold uppercase mb-2">
                Disponibilidad
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setStockFilter('all')}
                  className={`flex-1 px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors ${
                    stockFilter === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-[#45474c] border border-[#c5c6cd] hover:bg-[#f8f9ff]'
                  }`}
                >
                  Todos
                </button>
                <button
                  onClick={() => setStockFilter('stock')}
                  className={`flex-1 px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors ${
                    stockFilter === 'stock'
                      ? 'bg-green-600 text-white'
                      : 'bg-white text-[#45474c] border border-[#c5c6cd] hover:bg-[#f8f9ff]'
                  }`}
                >
                  Con Stock
                </button>
                <button
                  onClick={() => setStockFilter('no-stock')}
                  className={`flex-1 px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors ${
                    stockFilter === 'no-stock'
                      ? 'bg-amber-600 text-white'
                      : 'bg-white text-[#45474c] border border-[#c5c6cd] hover:bg-[#f8f9ff]'
                  }`}
                >
                  Sin Stock
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#f8f9ff] border-b border-[#c5c6cd]/30">
              <tr className="text-left">
                <th className="px-6 py-4 text-xs text-[#45474c] font-bold uppercase tracking-wide">
                  Miniatura
                </th>
                <th className="px-6 py-4 text-xs text-[#45474c] font-bold uppercase tracking-wide">
                  Código
                </th>
                <th className="px-6 py-4 text-xs text-[#45474c] font-bold uppercase tracking-wide">
                  Información
                </th>
                <th className="px-6 py-4 text-xs text-[#45474c] font-bold uppercase tracking-wide">
                  Precio
                </th>
                <th className="px-6 py-4 text-xs text-[#45474c] font-bold uppercase tracking-wide">
                  Catálogo
                </th>
                <th className="px-6 py-4 text-xs text-[#45474c] font-bold uppercase tracking-wide">
                  Disponibilidad
                </th>
                <th className="px-6 py-4 text-xs text-[#45474c] font-bold uppercase tracking-wide text-right">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c5c6cd]/20">
              {filteredDesigns.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 bg-[#E63946]/10 rounded-xl flex items-center justify-center">
                        <svg className="w-6 h-6 text-[#E63946]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <p className="text-sm font-medium text-[#45474c]">
                        {searchQuery || categoryFilter !== 'all' || stockFilter !== 'all'
                          ? 'No se encontraron diseños con estos filtros'
                          : 'No hay diseños todavía'}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredDesigns.map((design) => (
                  <tr key={design.id} className="hover:bg-[#f8f9ff]/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#f8f9ff] border border-[#c5c6cd]/30 flex items-center justify-center">
                        {design.image_path ? (
                          <img
                            src={design.image_path}
                            alt={design.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                              target.parentElement!.innerHTML = `
                                <svg class="w-8 h-8 text-[#c5c6cd]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                              `;
                            }}
                          />
                        ) : (
                          <svg className="w-8 h-8 text-[#c5c6cd]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-[#091426] font-mono text-sm font-semibold">
                        #{design.code.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-semibold text-[#091426]">{design.title}</div>
                        {design.description && (
                          <div className="text-xs text-[#45474c] mt-0.5 line-clamp-1">
                            {design.description}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-[#091426] font-bold text-base">
                        S/. {design.price?.toFixed(2) || '0.00'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full uppercase">
                        {design.category_title}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => toggleStock(design.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all ${
                          design.in_stock
                            ? 'bg-green-100 text-green-700 hover:bg-green-200'
                            : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                        }`}
                      >
                        {design.in_stock ? 'Disponible' : 'Agotado'}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => openEditModal(design)}
                          className="p-2 hover:bg-[#E63946]/10 rounded-lg transition-colors group"
                          title="Editar"
                        >
                          <svg className="w-5 h-5 text-[#45474c] group-hover:text-[#E63946]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button 
                          onClick={() => handleDelete(design.id, design.title)}
                          className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
                          title="Eliminar"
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
          {filteredDesigns.length === 0 ? (
            <div className="py-12 text-center">
              <div className="w-12 h-12 bg-[#E63946]/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-[#E63946]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-[#45474c]">
                {searchQuery || categoryFilter !== 'all' || stockFilter !== 'all'
                  ? 'No se encontraron diseños'
                  : 'No hay diseños todavía'}
              </p>
            </div>
          ) : (
            filteredDesigns.map((design) => (
              <div
                key={design.id}
                className="border border-[#c5c6cd]/30 rounded-xl p-4 space-y-3"
              >
                <div className="flex gap-3">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#f8f9ff] border border-[#c5c6cd]/30 flex items-center justify-center flex-shrink-0">
                    {design.image_path ? (
                      <img
                        src={design.image_path}
                        alt={design.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <svg className="w-6 h-6 text-[#c5c6cd]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[#091426] font-mono text-xs font-semibold mb-1">
                      #{design.code.toUpperCase()}
                    </div>
                    <div className="font-semibold text-[#091426] text-sm">{design.title}</div>
                    <div className="text-[#E63946] font-bold text-base mt-1">
                      S/. {design.price?.toFixed(2) || '0.00'}
                    </div>
                    <div className="flex gap-2 mt-2">
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-bold rounded-full uppercase">
                        {design.category_title}
                      </span>
                      <button
                        onClick={() => toggleStock(design.id)}
                        className={`px-2 py-0.5 rounded-full text-xs font-bold uppercase ${
                          design.in_stock
                            ? 'bg-green-100 text-green-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {design.in_stock ? 'Disponible' : 'Agotado'}
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 pt-2 border-t border-[#c5c6cd]/20">
                  <button 
                    onClick={() => openEditModal(design)}
                    className="flex-1 px-3 py-2 text-[#E63946] hover:bg-[#E63946]/10 rounded-lg transition-colors text-sm font-medium"
                  >
                    Editar
                  </button>
                  <button 
                    onClick={() => handleDelete(design.id, design.title)}
                    className="flex-1 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm font-medium"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl custom-shadow max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-5 border-b border-[#c5c6cd]/30 flex items-center justify-between bg-[#fff5f5]/60">
              <h2 className="text-xl font-bold text-[#091426]">
                {editingDesign ? 'Editar Diseño' : 'Nuevo Diseño'}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-[#45474c] hover:text-[#091426] transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <div>
                  <label className="block text-[#091426] text-sm font-bold mb-2">
                    Catálogo *
                  </label>
                  <select
                    required
                    value={formData.category_id || 0}
                    onChange={async (e) => {
                      const categoryId = parseInt(e.target.value);
                      setFormData({ ...formData, category_id: categoryId });
                      
                      // Auto-generar código basado en el catálogo
                      if (categoryId && categoryId > 0 && !editingDesign) {
                        try {
                          const res = await fetch(`/api/designs?category_id=${categoryId}`);
                          const existingDesigns = await res.json();
                          
                          // Obtener el nombre del catálogo
                          const selectedCategory = categories.find(cat => cat.id === categoryId);
                          if (selectedCategory) {
                            // Crear prefijo del código (primeras letras del catálogo)
                            const prefix = selectedCategory.title
                              .toUpperCase()
                              .replace(/[^A-Z0-9\s]/g, '')
                              .split(' ')
                              .slice(0, 2)
                              .map(word => word.slice(0, 3))
                              .join('');
                            
                            // Contar diseños existentes para este catálogo
                            const count = existingDesigns.length + 1;
                            const code = `${prefix}-${count.toString().padStart(3, '0')}`;
                            
                            setFormData(prev => ({ ...prev, code, category_id: categoryId }));
                          }
                        } catch (error) {
                          console.error('Error generando código:', error);
                        }
                      }
                    }}
                    className="w-full px-4 py-2.5 bg-white border border-[#c5c6cd] rounded-xl text-[#091426] text-sm font-medium outline-none focus:ring-2 focus:ring-[#E63946]"
                  >
                    <option value="0">-- Seleccione un catálogo --</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.title}
                      </option>
                    ))}
                  </select>
                  {formData.code && (
                    <p className="text-xs text-[#45474c] mt-2 font-mono">
                      Código generado: <span className="font-bold text-[#E63946]">{formData.code}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-[#091426] text-sm font-bold mb-2">
                  Título *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-[#c5c6cd] rounded-xl text-[#091426] text-sm font-medium outline-none focus:ring-2 focus:ring-[#E63946]"
                  placeholder="Nombre del diseño"
                />
              </div>

              <div>
                <label className="block text-[#091426] text-sm font-bold mb-2">
                  Precio (S/.) *
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-2.5 bg-white border border-[#c5c6cd] rounded-xl text-[#091426] text-sm font-medium outline-none focus:ring-2 focus:ring-[#E63946]"
                  placeholder="17.00"
                />
                <p className="text-xs text-[#45474c] mt-2">
                  Precio en soles (S/.)
                </p>
              </div>

              <div>
                <label className="block text-[#091426] text-sm font-bold mb-2">
                  Descripción
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2.5 bg-white border border-[#c5c6cd] rounded-xl text-[#091426] text-sm font-medium outline-none focus:ring-2 focus:ring-[#E63946]"
                  placeholder="Descripción del diseño"
                />
              </div>

              <div>
                <label className="block text-[#091426] text-sm font-bold mb-2">
                  Imagen del Diseño *
                </label>
                
                <div className="flex gap-3 mb-3">
                  <label className="flex-1 cursor-pointer">
                    <div className="px-4 py-2.5 bg-[#E63946] hover:bg-[#D62839] text-white rounded-xl font-bold text-sm uppercase tracking-wide transition-colors text-center flex items-center justify-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                      <span>{uploading ? 'Subiendo...' : 'Subir Imagen'}</span>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={uploading}
                      className="hidden"
                    />
                  </label>
                </div>

                {formData.image_path && (
                  <div className="mt-3">
                    <div className="w-full h-64 rounded-xl overflow-hidden bg-[#f8f9ff] border border-[#c5c6cd]">
                      <img
                        src={formData.image_path}
                        alt="Preview"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <p className="text-[#45474c] text-xs mt-2 font-mono break-all">
                      {formData.image_path}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3 p-4 bg-[#f8f9ff] rounded-xl border border-[#c5c6cd]/30">
                <input
                  type="checkbox"
                  id="in_stock"
                  checked={formData.in_stock}
                  onChange={(e) => setFormData({ ...formData, in_stock: e.target.checked })}
                  className="w-5 h-5 rounded bg-white border-[#c5c6cd] text-[#E63946] focus:ring-[#E63946]"
                />
                <label htmlFor="in_stock" className="text-[#091426] text-sm font-semibold">
                  Diseño disponible (con stock)
                </label>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-6 py-3 bg-white hover:bg-[#f8f9ff] border border-[#c5c6cd] text-[#091426] rounded-xl font-bold text-sm uppercase tracking-wide transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-[#E63946] hover:bg-[#D62839] text-white rounded-xl font-bold text-sm uppercase tracking-wide transition-colors"
                >
                  {editingDesign ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </form>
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
    </div>
  );
}
