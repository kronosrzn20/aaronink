# 🎨 AaronInk - Tattoo Flash Store

Tienda online de tatuajes flash semipermanentes con panel de administración completo.

## 🌐 Web Pública
- **URL:** https://aaronink.vercel.app/
- 7 Catálogos de diseños
- 142 Diseños únicos
- Carrito de compras
- Integración WhatsApp/Yape

## 🔐 Panel Admin (Fase 2)
- Dashboard con estadísticas
- Gestión de catálogos
- Gestión de diseños (CRUD + control de stock)
- Configuración editable (WhatsApp, Yape, precios)
- Base de datos Turso (SQLite distribuido)
- Autenticación NextAuth

## 🚀 Inicio Rápido

### Requisitos
- Node.js 18+
- Cuenta en [Turso](https://app.turso.tech)

### Instalación Local

```bash
# 1. Clonar repositorio
git clone https://github.com/kronosrzn20/aaronink.git
cd aaronink

# 2. Instalar dependencias (ya instaladas)
npm install

# 3. Configurar Turso Database
# Windows (PowerShell):
.\scripts\setup-turso.ps1

# O manualmente en https://app.turso.tech/kronossoft

# 4. Configurar .env.local
# Copia las credenciales de Turso al archivo .env.local

# 5. Crear tablas y migrar datos
turso db shell aaronink-admin < scripts/setup-database.sql
npm run migrate

# 6. Iniciar servidor
npm run dev
```

### Login Admin
- URL: http://localhost:3000/admin/login
- Email: `admin@aaronink.com`
- Password: `AdminAaron2024!`

## 📚 Documentación

- **[INICIO-RAPIDO.md](INICIO-RAPIDO.md)** - Guía paso a paso
- **[IMPLEMENTACION-FASE2.md](IMPLEMENTACION-FASE2.md)** - Documentación técnica completa
- **[futuro.md](futuro.md)** - Roadmap y planes futuros

## 🛠️ Stack Tecnológico

- **Frontend:** Next.js 15, React 19, TailwindCSS
- **Backend:** Next.js API Routes
- **Base de Datos:** Turso (LibSQL)
- **Autenticación:** NextAuth.js
- **Despliegue:** Vercel
- **Almacenamiento:** GitHub + Vercel CDN

## 💰 Costos

**$0 / mes** - 100% gratis usando:
- Turso Free Tier (8GB, 1B reads/mes)
- Vercel Free Tier (100GB bandwidth)
- GitHub (ilimitado)

## 📋 Comandos

```bash
npm run dev      # Desarrollo local
npm run build    # Build producción
npm run start    # Servidor producción
npm run migrate  # Migrar datos a Turso
npm run lint     # Linting
```

## 🎯 Funcionalidades

### Web Pública
- ✅ 7 Catálogos categorizados
- ✅ 142 Diseños con lightbox
- ✅ Carrito de compras
- ✅ Checkout con WhatsApp
- ✅ Responsive mobile/desktop
- ✅ Animaciones smooth

### Panel Admin
- ✅ Dashboard con estadísticas en tiempo real
- ✅ CRUD completo de catálogos
- ✅ CRUD completo de diseños
- ✅ Toggle de stock (ocultar/mostrar diseños)
- ✅ Configuración editable (WhatsApp, Yape)
- ✅ Sidebar responsive
- ✅ Autenticación segura

## 🔒 Seguridad

- Contraseñas hasheadas con bcrypt
- Tokens JWT para sesiones
- Middleware de protección de rutas
- Variables de entorno para credenciales

## 🐛 Troubleshooting

Ver [INICIO-RAPIDO.md](INICIO-RAPIDO.md) sección "Problemas Comunes"

## 📞 Contacto

- WhatsApp: 983753468
- Yape: Samir Coronado

---

**Proyecto:** AaronInk  
**Cliente:** Samir Coronado  
**Fase Actual:** 2 - Panel Admin Completo  
**Estado:** ✅ Desarrollo Completo - En Testing Local


