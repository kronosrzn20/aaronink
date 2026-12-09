'use client';

import { useState, useEffect } from 'react';

export default function InAppBrowserBanner() {
  const [isInAppBrowser, setIsInAppBrowser] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [browserName, setBrowserName] = useState('');

  useEffect(() => {
    // Detectar si está en navegador in-app
    const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
    
    let detectedBrowser = '';
    let isInApp = false;

    // TikTok
    if (/BytedanceWebview|TikTok|musical_ly/i.test(userAgent)) {
      isInApp = true;
      detectedBrowser = 'TikTok';
    }
    // Instagram
    else if (/Instagram/i.test(userAgent)) {
      isInApp = true;
      detectedBrowser = 'Instagram';
    }
    // Facebook
    else if (/FBAN|FBAV|FB_IAB|FB4A/i.test(userAgent)) {
      isInApp = true;
      detectedBrowser = 'Facebook';
    }
    // Messenger
    else if (/Messenger/i.test(userAgent)) {
      isInApp = true;
      detectedBrowser = 'Messenger';
    }
    // Twitter/X
    else if (/Twitter/i.test(userAgent)) {
      isInApp = true;
      detectedBrowser = 'Twitter';
    }
    // LinkedIn
    else if (/LinkedInApp/i.test(userAgent)) {
      isInApp = true;
      detectedBrowser = 'LinkedIn';
    }
    // WeChat
    else if (/MicroMessenger/i.test(userAgent)) {
      isInApp = true;
      detectedBrowser = 'WeChat';
    }

    setIsInAppBrowser(isInApp);
    setBrowserName(detectedBrowser);

    // Verificar si ya fue dismisseado en esta sesión
    const dismissed = sessionStorage.getItem('inAppBannerDismissed');
    if (dismissed) {
      setIsDismissed(true);
    }

    // Intentar abrir en navegador externo automáticamente (solo la primera vez)
    if (isInApp && !dismissed) {
      attemptOpenInExternalBrowser(detectedBrowser);
    }
  }, []);

  const attemptOpenInExternalBrowser = (browser: string) => {
    const currentUrl = window.location.href;
    
    // Diferentes estrategias según el navegador in-app
    try {
      if (browser === 'Instagram' || browser === 'Facebook') {
        // Para Instagram/Facebook: intentar con intent:// (Android)
        if (/Android/i.test(navigator.userAgent)) {
          window.location.href = `intent://${currentUrl.replace(/^https?:\/\//, '')}#Intent;scheme=https;package=com.android.chrome;end`;
        }
      } else if (browser === 'TikTok') {
        // Para TikTok: algunos dispositivos responden a esto
        const link = document.createElement('a');
        link.href = currentUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch (error) {
      console.log('No se pudo abrir automáticamente en navegador externo');
    }
  };

  const handleDismiss = () => {
    setIsDismissed(true);
    sessionStorage.setItem('inAppBannerDismissed', 'true');
  };

  const handleOpenInBrowser = () => {
    const currentUrl = window.location.href;
    
    // Estrategia múltiple para abrir en navegador
    
    // 1. Intentar con window.open
    try {
      const newWindow = window.open(currentUrl, '_blank', 'noopener,noreferrer');
      if (!newWindow) {
        // Si fue bloqueado, continuar con otros métodos
        fallbackCopyUrl(currentUrl);
      }
    } catch (error) {
      fallbackCopyUrl(currentUrl);
    }
  };

  const fallbackCopyUrl = (url: string) => {
    // Intentar copiar al clipboard
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => {
        alert(`✅ Enlace copiado!\n\n📋 Pégalo en tu navegador (Chrome, Safari, etc.) para continuar.\n\nPresiona los 3 puntos ⋮ arriba y selecciona "Abrir en navegador" o "Abrir en Chrome/Safari"`);
      }).catch(() => {
        showManualInstructions(url);
      });
    } else {
      showManualInstructions(url);
    }
  };

  const showManualInstructions = (url: string) => {
    const instructions = browserName === 'TikTok' 
      ? `🎵 Para abrir en tu navegador desde TikTok:\n\n1. Presiona los 3 puntos (⋮) arriba a la derecha\n2. Selecciona "Abrir en navegador"\n3. Elige Chrome o Safari\n\n📋 O copia este enlace:\n${url}`
      : browserName === 'Instagram'
      ? `📸 Para abrir en tu navegador desde Instagram:\n\n1. Presiona los 3 puntos (⋮) abajo a la derecha\n2. Selecciona "Abrir en navegador externo"\n\n📋 O copia este enlace:\n${url}`
      : `📱 Para abrir en tu navegador:\n\n1. Presiona los 3 puntos (⋮) del menú\n2. Selecciona "Abrir en navegador"\n\n📋 O copia este enlace:\n${url}`;
    
    alert(instructions);
  };

  // No mostrar si no es in-app browser o si fue dismisseado
  if (!isInAppBrowser || isDismissed) {
    return null;
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] bg-gradient-to-r from-[#E63946] to-[#D62839] text-white shadow-lg animate-slideDown">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <span className="material-symbols-outlined text-[20px] flex-shrink-0 animate-pulse">warning</span>
          <p className="text-xs sm:text-sm font-medium leading-tight">
            <span className="font-bold">Estás en {browserName}.</span> Para usar WhatsApp y mejor experiencia,
            <span className="font-bold"> ábrelo en tu navegador</span>
          </p>
        </div>
        
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={handleOpenInBrowser}
            className="px-3 py-1.5 bg-white hover:bg-gray-100 text-[#E63946] text-xs font-bold rounded transition-colors whitespace-nowrap shadow-md"
            type="button"
          >
            Abrir aquí
          </button>
          <button
            onClick={handleDismiss}
            className="text-white hover:text-gray-200 transition-colors p-1"
            aria-label="Cerrar"
            type="button"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>
      </div>
    </div>
  );
}
