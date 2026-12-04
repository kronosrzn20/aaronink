'use client';

import { useEffect, useState } from 'react';
import { Category } from '@/types/database';
import Toast from '@/components/Toast';

export default function CatalogsPage() {
  const [catalogs, setCatalogs] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCatalog, setEditingCatalog] = useState<Category | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    slug: '',
    description: '',
    cover_image_path: '',
    badge_label: '',
    order_index: 0,
    is_visible: true,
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
    loadCatalogs();
  }, []);

  const loadCatalogs = async () => {
    const res = await fetch('/api/admin/catalogs');
    const data = await res.json();
    setCatalogs(data);
    setLoading(false);
  };

  const filteredCatalogs = catalogs.filter(
    (cat) =>
      cat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.slug.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
        setFormData((prev) => ({ ...prev, cover_image_path: data.url }));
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

  const openCreateModal = () => {
    setEditingCatalog(null);
    setFormData({
      title: '',
      subtitle: '',
      slug: '',
      description: '',
      cover_image_path: '',
      badge_label: '',
      order_index: catalogs.length + 1,
      is_visible: true,
    });
    setShowModal(true);
  };

  const openEditModal = (catalog: Category) => {
    setEditingCatalog(catalog);
    setFormData({
      title: catalog.title,
      subtitle: catalog.subtitle || '',
      slug: catalog.slug,
      description: catalog.description || '',
      cover_image_path: catalog.cover_image_path || '',
      badge_label: catalog.badge_label || '',
      order_index: catalog.order_index,
      is_visible: catalog.is_visible,
    });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingCatalog) {
        await fetch(`/api/admin/catalogs/${editingCatalog.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        showToast('✓ Catálogo actualizado correctamente', 'success');
      } else {
        await fetch('/api/admin/catalogs', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        showToast('✓ Catálogo creado correctamente', 'success');
      }
      
      setShowModal(false);
      // Esperar un momento antes de recargar para asegurar que el backend actualizó
      setTimeout(() => {
        loadCatalogs();
      }, 100);
    } catch (error) {
      showToast('Error al guardar el catálogo', 'error');
    }
  };

  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`¿Estás seguro de eliminar el catálogo "${title}"?`)) {
      return;
    }
    
    try {
      await fetch(`/api/admin/catalogs/${id}`, {
        method: 'DELETE',
      });
      showToast('✓ Catálogo eliminado correctamente', 'success');
      loadCatalogs();
    } catch (error) {
      showToast('Error al eliminar el catálogo', 'error');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-[#091426]">Cargando catálogos...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header Stats */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-white p-5 md:p-6 rounded-2xl custom-shadow border border-[#c5c6cd]/20">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-red-100 rounded-xl">
              <svg className="w-6 h-6 text-[#E63946]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
              </svg>
            </div>
          </div>
          <p className="text-xs text-[#45474c] font-bold uppercase">Total Catálogos</p>
          <p className="text-2xl font-black text-[#091426] mt-2">{catalogs.length}</p>
        </div>

        <div className="bg-white p-5 md:p-6 rounded-2xl custom-shadow border border-[#c5c6cd]/20">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 rounded-xl">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
          </div>
          <p className="text-xs text-[#45474c] font-bold uppercase">Visibles</p>
          <p className="text-2xl font-black text-[#091426] mt-2">
            {catalogs.filter(c => c.is_visible).length}
          </p>
        </div>

        <div className="bg-white p-5 md:p-6 rounded-2xl custom-shadow border border-[#c5c6cd]/20">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-amber-100 rounded-xl">
              <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
              </svg>
            </div>
          </div>
          <p className="text-xs text-[#45474c] font-bold uppercase">Ocultos</p>
          <p className="text-2xl font-black text-[#091426] mt-2">
            {catalogs.filter(c => !c.is_visible).length}
          </p>
        </div>

        <div className="bg-white p-5 md:p-6 rounded-2xl custom-shadow border border-[#c5c6cd]/20">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 rounded-xl">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
          <p className="text-xs text-[#45474c] font-bold uppercase">Con Imagen</p>
          <p className="text-2xl font-black text-[#091426] mt-2">
            {catalogs.filter(c => c.cover_image_path).length}
          </p>
        </div>
      </section>

      {/* Main Table Section */}
      <section className="bg-white rounded-2xl custom-shadow border border-[#c5c6cd]/20 overflow-hidden">
        <div className="px-4 md:px-6 py-4 md:py-5 bg-[#fff5f5]/60 border-b border-[#c5c6cd]/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h3 className="text-lg font-bold text-[#091426]">Gestión de Catálogos</h3>
            <p className="text-xs text-[#45474c] mt-0.5">Organiza y administra tus colecciones de diseños</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <svg className="absolute left-3 top-2.5 w-4 h-4 text-[#45474c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Buscar catálogo..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white pl-9 pr-4 py-2 border border-[#c5c6cd] rounded-xl text-xs font-medium outline-none focus:ring-2 focus:ring-[#E63946]"
              />
            </div>
            
            <button 
              onClick={openCreateModal}
              className="px-4 py-2 bg-[#E63946] hover:bg-[#D62839] text-white rounded-xl font-bold text-xs uppercase tracking-wide transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Nuevo Catálogo
            </button>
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
                  Información
                </th>
                <th className="px-6 py-4 text-xs text-[#45474c] font-bold uppercase tracking-wide">
                  Badge
                </th>
                <th className="px-6 py-4 text-xs text-[#45474c] font-bold uppercase tracking-wide">
                  Estado
                </th>
                <th className="px-6 py-4 text-xs text-[#45474c] font-bold uppercase tracking-wide">
                  Orden
                </th>
                <th className="px-6 py-4 text-xs text-[#45474c] font-bold uppercase tracking-wide text-right">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c5c6cd]/20">
              {filteredCatalogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 bg-[#E63946]/10 rounded-xl flex items-center justify-center">
                        <svg className="w-6 h-6 text-[#E63946]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                        </svg>
                      </div>
                      <p className="text-sm font-medium text-[#45474c]">
                        {searchQuery ? 'No se encontraron catálogos' : 'No hay catálogos todavía'}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredCatalogs.map((cat) => (
                  <tr key={cat.id} className="hover:bg-[#f8f9ff]/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#f8f9ff] border border-[#c5c6cd]/30 flex items-center justify-center">
                        {cat.cover_image_path ? (
                          <img
                            src={cat.cover_image_path}
                            alt={cat.title}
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
                      <div>
                        <div className="font-semibold text-[#091426]">{cat.title}</div>
                        {cat.subtitle && (
                          <div className="text-xs text-[#45474c] mt-0.5">{cat.subtitle}</div>
                        )}
                        <div className="text-xs text-[#45474c] mt-1 font-mono">/{cat.slug}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full uppercase">
                        {cat.badge_label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                          cat.is_visible
                            ? 'bg-green-100 text-green-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {cat.is_visible ? 'Visible' : 'Oculto'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-[#091426] font-mono text-sm font-semibold">{cat.order_index}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => openEditModal(cat)}
                          className="p-2 hover:bg-[#E63946]/10 rounded-lg transition-colors group"
                          title="Editar"
                        >
                          <svg className="w-5 h-5 text-[#45474c] group-hover:text-[#E63946]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button 
                          onClick={() => handleDelete(cat.id, cat.title)}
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
          {filteredCatalogs.length === 0 ? (
            <div className="py-12 text-center">
              <div className="w-12 h-12 bg-[#E63946]/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-[#E63946]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-[#45474c]">
                {searchQuery ? 'No se encontraron catálogos' : 'No hay catálogos todavía'}
              </p>
            </div>
          ) : (
            filteredCatalogs.map((cat) => (
              <div
                key={cat.id}
                className="border border-[#c5c6cd]/30 rounded-xl p-4 space-y-3"
              >
                <div className="flex gap-3">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#f8f9ff] border border-[#c5c6cd]/30 flex items-center justify-center flex-shrink-0">
                    {cat.cover_image_path ? (
                      <img
                        src={cat.cover_image_path}
                        alt={cat.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <svg className="w-6 h-6 text-[#c5c6cd]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-[#091426]">{cat.title}</div>
                    {cat.subtitle && (
                      <div className="text-xs text-[#45474c] mt-0.5">{cat.subtitle}</div>
                    )}
                    <div className="flex gap-2 mt-2">
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                        {cat.badge_label}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                          cat.is_visible
                            ? 'bg-green-100 text-green-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {cat.is_visible ? 'Visible' : 'Oculto'}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 pt-2 border-t border-[#c5c6cd]/20">
                  <button 
                    onClick={() => openEditModal(cat)}
                    className="flex-1 px-3 py-2 text-[#E63946] hover:bg-[#E63946]/10 rounded-lg transition-colors text-sm font-medium"
                  >
                    Editar
                  </button>
                  <button 
                    onClick={() => handleDelete(cat.id, cat.title)}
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
                {editingCatalog ? 'Editar Catálogo' : 'Nuevo Catálogo'}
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    placeholder="Ej: Brazo Completo"
                  />
                </div>

                <div>
                  <label className="block text-[#091426] text-sm font-bold mb-2">
                    Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                    className="w-full px-4 py-2.5 bg-white border border-[#c5c6cd] rounded-xl text-[#091426] text-sm font-medium outline-none focus:ring-2 focus:ring-[#E63946] font-mono"
                    placeholder="ej: brazo-completo"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#091426] text-sm font-bold mb-2">
                  Subtítulo
                </label>
                <input
                  type="text"
                  value={formData.subtitle}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-[#c5c6cd] rounded-xl text-[#091426] text-sm font-medium outline-none focus:ring-2 focus:ring-[#E63946]"
                  placeholder="Descripción corta"
                />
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
                  placeholder="Descripción completa del catálogo"
                />
              </div>

              <div>
                <label className="block text-[#091426] text-sm font-bold mb-2">
                  Imagen de Portada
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

                {formData.cover_image_path && (
                  <div className="mt-3">
                    <div className="w-full h-48 rounded-xl overflow-hidden bg-[#f8f9ff] border border-[#c5c6cd]">
                      <img
                        src={formData.cover_image_path}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="text-[#45474c] text-xs mt-2 font-mono">
                      {formData.cover_image_path}
                    </p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#091426] text-sm font-bold mb-2">
                    Etiqueta Badge
                  </label>
                  <input
                    type="text"
                    value={formData.badge_label}
                    onChange={(e) => setFormData({ ...formData, badge_label: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-[#c5c6cd] rounded-xl text-[#091426] text-sm font-medium outline-none focus:ring-2 focus:ring-[#E63946]"
                    placeholder="Ej: 20 Diseños"
                  />
                </div>

                <div>
                  <label className="block text-[#091426] text-sm font-bold mb-2">
                    Orden
                  </label>
                  <input
                    type="number"
                    value={formData.order_index}
                    onChange={(e) => setFormData({ ...formData, order_index: parseInt(e.target.value) })}
                    className="w-full px-4 py-2.5 bg-white border border-[#c5c6cd] rounded-xl text-[#091426] text-sm font-medium outline-none focus:ring-2 focus:ring-[#E63946]"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-[#f8f9ff] rounded-xl border border-[#c5c6cd]/30">
                <input
                  type="checkbox"
                  id="is_visible"
                  checked={formData.is_visible}
                  onChange={(e) => setFormData({ ...formData, is_visible: e.target.checked })}
                  className="w-5 h-5 rounded bg-white border-[#c5c6cd] text-[#E63946] focus:ring-[#E63946]"
                />
                <label htmlFor="is_visible" className="text-[#091426] text-sm font-semibold">
                  Visible en la web pública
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
                  {editingCatalog ? 'Actualizar' : 'Crear'}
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
