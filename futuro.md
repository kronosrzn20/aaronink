# 🎛️ PANEL DE ADMINISTRADOR - AARONINK
## Sistema Completo de Gestión CMS

---

## 📋 FUNCIONALIDADES COMPLETAS

### **1. GESTIÓN DE CATÁLOGOS (Categorías)**

El administrador podrá:
- ✅ **Crear** nuevos catálogos
- ✅ **Editar** catálogos existentes (nombre, descripción, imagen, orden)
- ✅ **Eliminar** catálogos
- ✅ **Reordenar** catálogos (drag & drop)
- ✅ **Ocultar/Mostrar** catálogos completos

**Campos editables por catálogo:**
```
- Título (ej: "Brazo Completo")
- Subtítulo (ej: "Sleeve Collection")
- Descripción completa
- Imagen de portada (subir nueva o cambiar)
- Precio por lámina (OPCIONAL - puede activar/desactivar)
- Badge personalizado (ej: "12 Diseños")
- Orden de aparición (1, 2, 3...)
- Estado: Visible/Oculto
```

---

### **2. GESTIÓN DE DISEÑOS**

El administrador podrá:
- ✅ **Agregar** nuevos diseños (con subida de imagen)
- ✅ **Editar** diseños existentes (título, imagen, catálogo)
- ✅ **Eliminar** diseños
- ✅ **Cambiar de catálogo** (mover diseño a otro catálogo)
- ✅ **Marcar stock** (Con Stock / Sin Stock)
- ✅ **Reordenar** diseños dentro del catálogo

**Campos editables por diseño:**
```
- Código/ID (auto-generado)
- Título
- Catálogo al que pertenece (dropdown)
- Imagen (subir nueva, preview, eliminar)
- Estado de Stock:
  • Con Stock → Visible en web
  • Sin Stock → Oculto automáticamente
- Notas internas (opcional)
- Fecha de creación
```

**Vista de gestión con filtros:**
```
- Filtrar por catálogo
- Filtrar por stock (Con/Sin)
- Buscar por ID o título
- Vista de tabla o cuadrícula
- Acciones rápidas: Ocultar/Mostrar, Editar, Eliminar
```

---

### **3. GESTIÓN DE PRECIOS (OPCIONAL)**

**El administrador puede elegir:**

**Opción A: Mostrar precios en la web**
```
Configuración Global:
[✅] Mostrar precios en catálogos

Entonces puede configurar:
- Precio por catálogo (ej: S/ 45.00)
- Precio por diseño individual (si quiere variar)
- Formato de moneda (S/, $, etc.)
```

**Opción B: Ocultar precios completamente**
```
Configuración Global:
[ ] Mostrar precios en catálogos

→ Los precios NO aparecen en la web
→ Solo se muestran los diseños
→ El cliente consulta precio por WhatsApp
```

**Ventaja:** Aaron puede cambiar esta configuración cuando quiera (empezar sin precios, luego agregarlos).

---

### **4. GESTIÓN DE ÓRDENES (Pedidos de Clientes)**

El administrador podrá:
- ✅ **Ver todas las órdenes** recibidas desde la web
- ✅ **Ver detalles completos** (cliente, teléfono, diseños con fotos)
- ✅ **Cambiar estado** (Pendiente → En Proceso → Completado → Cancelado)
- ✅ **Filtrar** por fecha, estado, cliente
- ✅ **Buscar** por nombre o teléfono
- ✅ **Exportar** a Excel o PDF
- ✅ **Contactar cliente** (botón directo a WhatsApp)
- ✅ **Ver estadísticas** (órdenes por día/semana/mes)

**Información de cada orden:**
```
- Número de orden (#ORD-0045)
- Fecha y hora
- Nombre del cliente
- Teléfono
- Modalidad de entrega (Tren/Shalom)
- Agencia (si es Shalom)
- Diseños seleccionados (con fotos)
- Notas del cliente
- Estado actual
- Historial de cambios
```

---

### **5. GESTIÓN DE CONFIGURACIÓN GENERAL**

El administrador podrá editar:

**📱 Contacto:**
```
- Número de WhatsApp
- Nombre del negocio
- Email (opcional)
```

**💳 Pagos:**
```
- Número de Yape/Plin
- Nombre del titular
- Configuración de reservas:
  • Tren: Monto (ej: S/ 5)
  • Shalom: Porcentaje (ej: 50%)
```

**🚚 Entregas:**
```
- Horarios de Estación del Tren
- Días disponibles
- Texto de descripción de cada modalidad
```

**🎨 Textos del Sitio:**
```
- Título principal del hero
- Subtítulo
- Descripciones de secciones
- Mensajes de WhatsApp (plantillas)
- Texto del footer
```

**⚙️ Configuración de Precios:**
```
[ ] Mostrar precios en la web
    ↳ Si está activado:
      - Formato de moneda: [S/ ▼]
      - Decimales: [2 ▼]
      - Posición: [Antes del número ▼]
```

**🖼️ Imágenes Generales:**
```
- Logo del negocio
- Imagen de fondo del hero
- Favicon
```

---

### **6. DASHBOARD (Estadísticas)**

Vista principal con:

**📊 Métricas Principales:**
```
┌────────────┬────────────┬────────────┬────────────┐
│ Órdenes    │ Diseños    │ Catálogos  │ Sin Stock  │
│ 127        │ 142        │ 7          │ 27         │
│ Este mes   │ Totales    │ Activos    │ Ocultos    │
└────────────┴────────────┴────────────┴────────────┘
```

**📈 Gráficos:**
- Órdenes por día (últimos 30 días)
- Catálogos más visitados
- Diseños más pedidos
- Modalidades de entrega (Tren vs Shalom)

**⚠️ Alertas:**
- Diseños con bajo stock que se están pidiendo mucho
- Órdenes pendientes de respuesta
- Recordatorios de seguimiento

---

## 🔐 SEGURIDAD Y ACCESO

**Sistema de Login (Simplificado):**
```
- Usuario y contraseña
- Autenticación segura (NextAuth.js)
- Sesiones con expiración
- Opción "Recordarme"
```

**Recuperación de contraseña:**
- Por ahora: Cambio manual desde base de datos (tú lo haces si Aaron olvida su contraseña)
- Futuro (opcional): Sistema automático de recuperación por email

**Roles (Futuro - opcional):**
```
- Admin (control total)
- Editor (solo editar diseños)
- Visor (solo ver órdenes)
```

---

## 📱 100% RESPONSIVE

El panel funcionará perfectamente en:
- 💻 **Desktop** (experiencia completa con sidebar fijo)
- 📱 **Móvil** (gestión desde celular con drawer hamburger)
- 📊 **Tablet** (vista intermedia adaptable)

### **Diseño del Panel Admin:**

**Layout con Sidebar Lateral (Desktop):**
```
┌────────────┬───────────────────────────────────────────┐
│            │                                           │
│  SIDEBAR   │        CONTENIDO PRINCIPAL                │
│  (Fijo)    │        (Scroll vertical)                  │
│  200-250px │                                           │
│            │  ┌─────────────────────────────────┐     │
│ [Logo]     │  │ 📊 Dashboard / 🎨 Diseños      │     │
│ AARONINK   │  └─────────────────────────────────┘     │
│  Admin     │                                           │
│            │  Cards, tablas, formularios...            │
│ 📊 Inicio  │                                           │
│ 📂 Catálog │                                           │
│ 🎨 Diseños │                                           │
│ 📦 Órdenes │                                           │
│ ⚙️ Config  │                                           │
│            │                                           │
│ ESTADÍSTIC │                                           │
│ 45 Órdenes │                                           │
│ 142 Diseño │                                           │
│            │                                           │
│ [Usuario]  │                                           │
│ [Logout]   │                                           │
└────────────┴───────────────────────────────────────────┘
```

**Layout Responsive (Mobile):**
```
┌─────────────────────────────────────────┐
│ [☰] AARONINK ADMIN      [🔔] [Avatar]  │
├─────────────────────────────────────────┤
│                                         │
│         CONTENIDO PRINCIPAL             │
│         (Full width)                    │
│                                         │
│  Sidebar → Drawer desde izquierda      │
│  con overlay oscuro                     │
│                                         │
└─────────────────────────────────────────┘
```

**Colores del Sidebar:**
```typescript
// Sidebar oscuro (consistente con branding)
background: '#0A0A0A'       // Negro profundo
border: '#1F1F1F'           // Borde sutil
textInactive: '#A6A29A'     // Gris
textHover: '#F4F1EA'        // Beige claro
textActive: '#E63946'       // Rojo coral (activo)
activeBg: '#E63946/10'      // Fondo sutil rojo
activeIndicator: '#E63946'  // Barra lateral izquierda
```

**Elementos del Sidebar:**
- Logo de AaronInk + texto "Admin"
- Menú de navegación (Inicio, Catálogos, Diseños, Órdenes, Config)
- Indicador visual de página activa (barra roja lateral)
- Sección de estadísticas rápidas
- Info de usuario + botón Logout
- Responsive: Drawer con hamburger en móvil

Aaron podrá gestionar su negocio desde cualquier dispositivo.

---

## 🎨 DISEÑO VISUAL DEL PANEL ADMIN

### **Consistencia con Web Pública:**

El panel de administrador mantiene el **mismo branding** de AaronInk:

**Colores (Paleta compartida):**
```typescript
primary: '#E63946'      // Rojo coral (acentos, botones activos)
dark: '#050505'         // Negro profundo (fondos)
darkCard: '#0C0C0E'     // Negro cards
darkSidebar: '#0A0A0A'  // Negro sidebar
light: '#F4F1EA'        // Beige claro (textos principales)
gray: '#A6A29A'         // Gris medio (textos secundarios)
border: '#1F1F1F'       // Bordes sutiles
```

**Tipografía:**
- Mismas fuentes que la web pública
- Font Display para títulos
- Font Body para contenido

**Componentes:**
- Botones con `border-radius: 2px` (sharp, consistente)
- Cards con mismo estilo que web pública
- Inputs y formularios con estilo consistente

### **Diferencia Principal:**

**Web Pública (Cliente):**
- Diseño orientado a conversión
- Hero visual impactante
- Foco en diseños y productos
- **Datos:** Vienen de Turso (transparente para el usuario)

**Panel Admin (Aaron):**
- Diseño orientado a productividad
- Sidebar de navegación persistente (fijo en desktop, drawer en móvil)
- Tablas, formularios, estadísticas
- Mismo branding pero adaptado para gestión
- **Función:** Gestionar los datos que muestra la web pública

**Resultado:** Aaron reconoce inmediatamente que es parte de AaronInk ✅

---

## 📸 ALMACENAMIENTO DE IMÁGENES (100% GRATIS)

### **Solución: GitHub + Vercel CDN**

**¿Cómo funciona?**

Las imágenes se guardan en el repositorio de GitHub (carpeta `/public/designs/`) y Vercel las sirve automáticamente con su CDN global.

**Ventajas:**
- ✅ **100% GRATIS** (sin límites reales, hasta 100GB)
- ✅ **Ya configurado** (tu repo actual)
- ✅ **Sin servicios externos** (todo en un lugar)
- ✅ **Sin costos mensuales NUNCA**
- ✅ **CDN de Vercel incluido** (carga rápida global)
- ✅ **Respaldo automático** (Git history completo)

**Flujo cuando Aaron sube una imagen:**
```
1. Aaron sube imagen desde panel admin
   ↓
2. Backend optimiza imagen (sharp.js)
   • Convierte a WebP
   • Redimensiona si es muy grande
   • Comprime con calidad 85%
   ↓
3. Se guarda en /public/designs/{catalog}/
   ↓
4. Git commit + push automático
   ↓
5. Vercel detecta cambio y redeploy (30-60 seg)
   ↓
6. ✅ Imagen visible en web con CDN global
```

**Estructura de carpetas:**
```
public/
├── designs/
│   ├── brazo-completo/
│   │   ├── brazo-01.png
│   │   ├── brazo-02.png
│   │   └── ...
│   ├── antebrazo/
│   ├── mano/
│   └── ...
├── catalogs/
│   ├── cover-brazo.jpg
│   └── ...
└── assets/
    ├── logo.png
    └── ...
```

**URLs resultantes:**
```
https://aaronink.vercel.app/designs/brazo-completo/brazo-01.png
https://aaronink.vercel.app/catalogs/cover-brazo.jpg
```

**Consideraciones:**
- ⏱️ Deploy toma 30-60 segundos (no es problema, no es tiempo real)
- 🎨 Optimización automática en backend (sharp.js)
- 💾 GitHub límite: 100GB (suficiente para 100,000+ imágenes)
- 🔄 Historial completo en Git (puedes volver atrás)

**Comparación con alternativas de pago:**

| Característica | GitHub+Vercel | Supabase | Cloudinary |
|----------------|---------------|----------|------------|
| **Costo** | **$0 siempre** | $0 → $25/mes | $0 → $89/mes |
| **Storage** | 100 GB | 1 GB → 100 GB | 25 GB → ∞ |
| **Deploy** | 30-60 seg | Instantáneo | Instantáneo |
| **CDN** | ✅ Vercel Global | ✅ Supabase | ✅ Cloudinary |

**Ahorro anual:** $300-1,000 USD 💸

---

## 🗄️ BASE DE DATOS (Turso - SQLite Distribuido)

**Estructura de tablas:**

```sql
-- Catálogos
CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(100) UNIQUE,
  title VARCHAR(200),
  subtitle VARCHAR(200),
  description TEXT,
  cover_image_url TEXT,
  price DECIMAL(10,2) NULL,  -- NULL = sin precio
  badge_label VARCHAR(50),
  order_index INTEGER,
  is_visible BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Diseños
CREATE TABLE designs (
  id SERIAL PRIMARY KEY,
  code VARCHAR(50) UNIQUE,
  title VARCHAR(200),
  image_url TEXT,
  category_id INTEGER REFERENCES categories(id),
  in_stock BOOLEAN DEFAULT true,
  order_index INTEGER,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Órdenes
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  order_number VARCHAR(50) UNIQUE,
  client_name VARCHAR(200),
  client_phone VARCHAR(20),
  delivery_mode VARCHAR(50),
  delivery_agency VARCHAR(200),
  client_notes TEXT,
  designs_data JSON,  -- Array de IDs de diseños
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Configuración
CREATE TABLE settings (
  key VARCHAR(100) PRIMARY KEY,
  value TEXT,
  type VARCHAR(50),  -- text, number, boolean, json
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Usuarios admin
CREATE TABLE admin_users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(200) UNIQUE,
  password_hash TEXT,
  name VARCHAR(200),
  role VARCHAR(50) DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 🎨 TECNOLOGÍAS

**Frontend:**
- Next.js 14+ (App Router)
- TypeScript
- TailwindCSS
- shadcn/ui (componentes modernos)
- React Hook Form (formularios)
- Zod (validaciones)

**Backend:**
- Next.js API Routes
- Supabase (PostgreSQL)
- NextAuth.js (autenticación)

**Almacenamiento:**
- **Imágenes:** GitHub + Vercel CDN (100% gratis, 100GB)
- **Base de datos:** Turso (SQLite distribuido, 8GB gratis)

**Deployment:**
- Vercel (frontend + API)
- Turso Cloud (base de datos edge)

---

## 💰 ESTIMACIÓN DE COSTOS

### **Desarrollo (Pago Único):**

**Fase 2 - Panel de Administrador Completo:**
- Migración de datos a Supabase: 2-3 días
- Sistema de autenticación: 2 días
- CRUD de Catálogos: 3 días
- CRUD de Diseños (con subida de imágenes): 4 días
- Gestión de Órdenes: 2 días
- Configuración General: 2 días
- Dashboard con estadísticas: 2 días
- Testing y ajustes: 2-3 días

**Total:** 3-4 semanas de desarrollo

**Precio sugerido:** 
- **S/ 800 - 1,000** (~$220-280 USD)
- **S/ 1,200 - 1,500** si incluye más features (estadísticas avanzadas, reportes, etc.)

### **Costos Mensuales (Servicios):**

**Turso (Base de datos):**
- Plan Gratuito: $0/mes (8GB DB, 1 billón reads/mes, 25M writes/mes)
- Plan Starter: $29/mes (50GB DB, cuando crezca mucho)
  → Recomendado solo cuando tenga muchas órdenes (años después)

**GitHub (Repositorio + Imágenes):**
- Plan Gratuito: $0/mes (100GB de storage)

**Vercel (Hosting):**
- Plan Gratuito: $0/mes (100 deployments/día, suficiente)
- Plan Pro: $20/mes (solo si necesita más)

**TOTAL MENSUAL ESTIMADO:**
- **Inicio:** $0/mes (todo en planes gratuitos) ✅
- **Creciendo:** $0/mes (sigue siendo gratis)
- **Negocio establecido:** $0-29/mes (solo si llega a límites de Turso)

---

## 📅 TIMELINE DE DESARROLLO

**Si Aaron aprueba la Fase 2:**

```
Semana 1:
  ✓ Setup de Supabase
  ✓ Migración de datos existentes
  ✓ Sistema de autenticación
  ✓ Dashboard principal

Semana 2:
  ✓ CRUD de Catálogos completo
  ✓ CRUD de Diseños completo
  ✓ Sistema de subida de imágenes

Semana 3:
  ✓ Gestión de Órdenes
  ✓ Configuración General
  ✓ Sistema de precios opcional

Semana 4:
  ✓ Estadísticas y reportes
  ✓ Testing completo
  ✓ Capacitación a Aaron
  ✓ Deploy a producción
```

---

## 🎯 ESTRATEGIA DE VENTA PARA AARON

### **Fase 1 (ACTUAL) - ✅ YA COMPLETADO:**
- Web funcional con 7 catálogos y 142 diseños
- Sistema de carrito
- Envío automático por WhatsApp
- Responsive móvil
- **Precio:** S/ 100

### **Fase 2 (PROPUESTA) - 💰 UPSELL:**

**El problema actual de Aaron:**
"Cada vez que un diseño se agote, tienes que pedirme que lo oculte editando código. Y cada vez que quieras agregar diseños nuevos, también necesitas un desarrollador."

**La solución:**
"Con el panel de administrador, tú mismo desde tu celular podrás:
- Ocultar/mostrar diseños sin stock en 5 segundos
- Subir diseños nuevos cuando quieras (solo tomar foto y subir)
- Ver todas las órdenes organizadas
- Cambiar precios, textos, todo sin ayuda
- Ver estadísticas de qué diseños se piden más"

**Inversión:**
- **S/ 800-1,000** (pago único)
- **S/ 0/mes** los primeros meses (planes gratuitos)
- **~S/ 100/mes** cuando crezca el negocio (servicios en la nube)

**Retorno de inversión:**
- Independencia total (no pagar desarrollador cada cambio)
- Ahorras tiempo (gestión en minutos, no días)
- Más ventas (poder reaccionar rápido al stock)
- Profesionalismo (panel como grandes negocios)

---

## 📄 ENTREGABLES

**Al finalizar Fase 2, Aaron recibirá:**

✅ Panel de administrador completo y funcional
✅ Capacitación personalizada (1-2 horas)
✅ Manual de usuario (PDF con capturas)
✅ Video tutorial de las funciones principales
✅ 1 mes de soporte gratuito (dudas y ajustes menores)
✅ Código fuente completo
✅ Acceso total a base de datos

---

## � PRÓXIMOS PASOS

**Para presentar a Aaron el sábado:**

1. ✅ Mostrar la web actual funcionando (Fase 1)
2. ✅ Explicar el problema actual (editar código cada vez)
3. ✅ Mostrar mockups/capturas del panel admin (Fase 2)
4. ✅ Demostrar el beneficio (hacer cambio en 5 seg vs esperar días)
5. ✅ Dar precio y timeline
6. ✅ Responder dudas

**Materiales a preparar:**
- Presentación visual (PDF o slides)
- Demo rápida en video del panel
- Comparativa "Con panel vs Sin panel"
- Propuesta formal por escrito

---

## ❓ PREGUNTAS FRECUENTES

**¿Puedo agregar más funciones después?**
Sí, el sistema es modular. Puedes agregar:
- Sistema de cupones/descuentos
- Programa de afiliados
- Integración con redes sociales
- Newsletter
- etc.

**¿Qué pasa si mi negocio crece mucho?**
La arquitectura está preparada para escalar. Solo necesitas:
- Upgrade de plan en Supabase ($25/mes → miles de órdenes)
- Más storage si subes muchas imágenes

**¿Puedo tener múltiples administradores?**
Sí, se puede agregar sistema de roles (admin, editor, visor).

**¿Qué pasa si olvido mi contraseña?**
Por simplicidad en la Fase 2, yo te la reseteo desde la base de datos (5 minutos). En el futuro se puede agregar recuperación automática por email si lo necesitas.

**¿Puedo cambiar mi contraseña yo mismo?**
Sí, dentro del panel habrá una sección para cambiar tu contraseña actual.

**¿Los datos están seguros?**
Sí:
- Base de datos con backups automáticos diarios
- Encriptación de contraseñas
- SSL/HTTPS en toda la web
- Permisos de acceso controlados

**¿Funciona offline?**
No, necesita internet. Pero es muy rápido (carga en segundos).

---

## 📞 CONTACTO PARA DESARROLLO

**Nelson (Desarrollador)**
- Tiempo estimado: 3-4 semanas
- Inversión: S/ 800-1,000
- Incluye: Todo lo descrito + soporte 1 mes

---

## 📊 RESUMEN EJECUTIVO - STACK TECNOLÓGICO

### **Frontend & Backend:**
- Next.js 14+ (App Router)
- TypeScript
- TailwindCSS
- shadcn/ui (componentes modernos)
- NextAuth.js (autenticación)

### **Base de Datos:**
- **Turso** (SQLite distribuido edge)
- 8 GB gratis
- 1 billón reads/mes
- 25 millones writes/mes
- Latencia <10ms

### **Almacenamiento de Imágenes:**
- **GitHub + Vercel CDN**
- 100 GB gratis
- Deploy automático
- Optimización con sharp.js
- CDN global

### **Hosting:**
- **Vercel**
- 100% gratis (plan Hobby)
- Despliegues automáticos
- Edge functions

### **💰 COSTO TOTAL:**

**Desarrollo (Pago único):**
- Fase 2 - Panel Admin: **S/ 800-1,000**

**Operación (Mensual):**
- Mes 1-12: **$0/mes** (todo gratis)
- Año 2+: **$0/mes** (sigue gratis)
- Solo si crece mucho: **$29/mes** (Turso Starter)

### **🎨 DISEÑO:**

**Web Pública:**
- Transparente para clientes
- Mismo diseño actual
- Datos desde Turso

**Panel Admin:**
- Sidebar lateral fijo (desktop)
- Drawer hamburger (móvil)
- Mismo branding AaronInk
- Colores: #E63946, #0A0A0A, #F4F1EA

### **⚡ CARACTERÍSTICAS:**

✅ CRUD completo catálogos y diseños
✅ Gestión de stock (ocultar/mostrar)
✅ Subida de imágenes optimizada
✅ Dashboard con estadísticas
✅ Gestión de órdenes de clientes
✅ Configuración general editable
✅ Login seguro (sin recuperación por email en Fase 2)
✅ 100% responsive (desktop, tablet, móvil)
✅ Precios opcionales (activar/desactivar)

### **📅 TIMELINE:**

- Semana 1: Setup Turso + migración + auth
- Semana 2: CRUD catálogos + diseños + imágenes
- Semana 3: Órdenes + configuración + precios
- Semana 4: Dashboard + testing + capacitación

**Total:** 3-4 semanas

---

**Última actualización:** 13/11/2024
