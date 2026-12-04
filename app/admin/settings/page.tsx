'use client';

import { useEffect, useState } from 'react';
import { Setting } from '@/types/database';
import Toast from '@/components/Toast';

export default function SettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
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
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const res = await fetch('/api/admin/settings');
      const data: Setting[] = await res.json();
      const obj: Record<string, string> = {};
      data.forEach((s) => {
        obj[s.key] = s.value;
      });
      setSettings(obj);
    } catch (error) {
      showToast('Error al cargar configuración', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      // Guardar todas las configuraciones
      const promises = Object.entries(settings).map(([key, value]) =>
        fetch('/api/admin/settings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ key, value }),
        })
      );
      
      await Promise.all(promises);
      showToast('✓ Configuración guardada correctamente', 'success');
    } catch (error) {
      showToast('Error al guardar la configuración', 'error');
    } finally {
      setSaving(false);
    }
  };

  const updateSetting = (key: string, value: string) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-[#091426] text-lg font-semibold">Cargando configuración...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header */}
      <div className="bg-white p-6 md:p-8 rounded-2xl custom-shadow border border-[#c5c6cd]/20">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-[#E63946] to-[#D62839] rounded-xl flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-[#091426] uppercase tracking-tight">
              Configuración
            </h1>
            <p className="text-[#45474c] text-sm font-medium mt-1">
              Gestiona los ajustes generales de la aplicación
            </p>
          </div>
        </div>
      </div>

      {/* Settings Form */}
      <div className="bg-white rounded-2xl custom-shadow border border-[#c5c6cd]/20 overflow-hidden">
        <div className="px-6 py-5 border-b border-[#c5c6cd]/30 bg-[#fff5f5]/60">
          <h2 className="text-lg font-black text-[#091426] uppercase tracking-tight">
            Información de Contacto
          </h2>
        </div>

        <div className="p-6 space-y-6">
          {/* WhatsApp */}
          <div>
            <label className="block text-[#091426] text-sm font-bold mb-2">
              Teléfono WhatsApp
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="w-5 h-5 text-[#45474c]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </div>
              <input
                type="text"
                value={settings.whatsapp_phone || ''}
                onChange={(e) => updateSetting('whatsapp_phone', e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white border border-[#c5c6cd] rounded-xl text-[#091426] text-sm font-medium outline-none focus:ring-2 focus:ring-[#E63946]"
                placeholder="Ej: 51985753468"
              />
            </div>
            <p className="text-[#45474c] text-xs mt-2">
              Número con código de país, sin símbolos. Ej: 51985753468
            </p>
          </div>

          {/* Yape Number */}
          <div>
            <label className="block text-[#091426] text-sm font-bold mb-2">
              Número Yape
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="w-5 h-5 text-[#45474c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <input
                type="text"
                value={settings.yape_number || ''}
                onChange={(e) => updateSetting('yape_number', e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white border border-[#c5c6cd] rounded-xl text-[#091426] text-sm font-medium outline-none focus:ring-2 focus:ring-[#E63946]"
                placeholder="Ej: 963753468"
              />
            </div>
          </div>

          {/* Yape Owner */}
          <div>
            <label className="block text-[#091426] text-sm font-bold mb-2">
              Titular Yape
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="w-5 h-5 text-[#45474c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <input
                type="text"
                value={settings.yape_owner || ''}
                onChange={(e) => updateSetting('yape_owner', e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white border border-[#c5c6cd] rounded-xl text-[#091426] text-sm font-medium outline-none focus:ring-2 focus:ring-[#E63946]"
                placeholder="Ej: Samir Coronado"
              />
            </div>
          </div>

          {/* Show Prices Toggle */}
          <div className="pt-4 border-t border-[#c5c6cd]/30">
            <div className="flex items-start gap-3 p-4 bg-[#f8f9ff] rounded-xl border border-[#c5c6cd]/30">
              <input
                type="checkbox"
                id="show_prices"
                checked={settings.show_prices === 'true'}
                onChange={(e) => updateSetting('show_prices', e.target.checked.toString())}
                className="mt-0.5 w-5 h-5 rounded bg-white border-[#c5c6cd] text-[#E63946] focus:ring-[#E63946]"
              />
              <div className="flex-1">
                <label htmlFor="show_prices" className="text-[#091426] text-sm font-semibold block cursor-pointer">
                  Mostrar precios en la web pública
                </label>
                <p className="text-[#45474c] text-xs mt-1">
                  Si está activado, los precios se mostrarán en el catálogo público
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer con botón guardar */}
        <div className="px-6 py-5 bg-[#f8f9ff] border-t border-[#c5c6cd]/30 flex justify-end">
          <button
            onClick={handleSaveAll}
            disabled={saving}
            className="px-8 py-3 bg-[#E63946] hover:bg-[#D62839] disabled:bg-[#c5c6cd] text-white rounded-xl font-bold text-sm uppercase tracking-wide transition-colors shadow-lg shadow-[#E63946]/20 flex items-center gap-2"
          >
            {saving ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Guardando...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Guardar Cambios</span>
              </>
            )}
          </button>
        </div>
      </div>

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
