# 🚀 IMPLEMENTACIÓN FASE 2 - PANEL DE ADMINISTRADOR
## Instrucciones Completas - NO HACER PUSH

---

## ⚠️ IMPORTANTE: TESTING LOCAL

**REGLAS:**
1. ✅ Todo se desarrolla en LOCAL primero
2. ✅ Testing completo antes de push
3. ❌ NO hacer push hasta confirmar que todo funciona
4. ✅ Crear rama separada (opcional): `git checkout -b fase-2-admin`

---

## 📦 PASO 1: INSTALAR DEPENDENCIAS

Ejecuta estos comandos en tu terminal (dentro de `/aaronink`):

```bash
# Turso (Base de datos)
npm install @libsql/client

# NextAuth (Autenticación)
npm install next-auth @auth/core

# Bcrypt (Hash de contraseñas)
npm install bcryptjs
npm install -D @types/bcryptjs

# Sharp (Optimización de imágenes)
npm install sharp

# Zod (Validaciones)
npm install zod

# React Hook Form (Formularios)
npm install react-hook-form @hookform/resolvers

# Shadcn/ui components (si no están)
npx shadcn@latest init
npx shadcn@latest add button
npx shadcn@latest add input
npx shadcn@latest add label
npx shadcn@latest add card
npx shadcn@latest add table
npx shadcn@latest add dialog
npx shadcn@latest add select
npx shadcn@latest add textarea
npx shadcn@latest add badge
npx shadcn@latest add tabs
```

---

## 🔐 PASO 2: CONFIGURAR TURSO

### 2.1 Crear base de datos en Turso

Ve a https://app.turso.tech/ y:

1. Crea una nueva base de datos: `aaronink-admin`
2. Copia la **Database URL**
3. Genera un **Auth Token**

### 2.2 Variables de Entorno

Crea/actualiza `.env.local`:

```env
# Turso Database
TURSO_DATABASE_URL=libsql://aaronink-admin-[tu-org].turso.io
TURSO_AUTH_TOKEN=eyJhbGc...

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=genera-un-secret-aleatorio-muy-largo-aqui

# Admin Default User (para primera vez)
ADMIN_EMAIL=admin@aaronink.com
ADMIN_PASSWORD=cambiar123
ADMIN_NAME=Aaron Arocutipa
```

Para generar `NEXTAUTH_SECRET`:
```bash
openssl rand -base64 32
```

---

## 🗄️ PASO 3: CREAR ESTRUCTURA DE BASE DE DATOS

Voy a crear el archivo SQL para las tablas...



## 📁 ARCHIVOS CREADOS HASTA AHORA

✅ `/scripts/setup-database.sql` - Schema SQL para Turso
✅ `/lib/turso.ts` - Cliente y helpers de Turso
✅ `/types/database.ts` - Tipos TypeScript
✅ `/scripts/migrate-to-turso.ts` - Script de migración

---

## 🔧 PASO 3: EJECUTAR SETUP

### 3.1 Crear tablas en Turso

Ve a Turso CLI o dashboard y ejecuta el contenido de `/scripts/setup-database.sql`

O si tienes Turso CLI instalado:
```bash
turso db shell aaronink-admin < scripts/setup-database.sql
```

### 3.2 Migrar datos actuales

```bash
# Asegúrate de tener las variables de entorno configuradas
npm run tsx scripts/migrate-to-turso.ts
```

Esto migrará:
- 7 catálogos
- 142 diseños
- Configuración inicial
- Usuario admin

---

## 📝 PRÓXIMOS ARCHIVOS A CREAR

### Auth (NextAuth.js):
- `/app/api/auth/[...nextauth]/route.ts`
- `/lib/auth.ts`
- `/middleware.ts`

### Layout Admin:
- `/components/admin/Sidebar.tsx`
- `/components/admin/AdminLayout.tsx`
- `/app/admin/layout.tsx`

### Páginas Admin:
- `/app/admin/page.tsx` (Dashboard)
- `/app/admin/catalogs/page.tsx`
- `/app/admin/designs/page.tsx`
- `/app/admin/orders/page.tsx`
- `/app/admin/settings/page.tsx`

### API Routes:
- `/app/api/admin/catalogs/route.ts`
- `/app/api/admin/designs/route.ts`
- `/app/api/admin/orders/route.ts`
- `/app/api/admin/settings/route.ts`
- `/app/api/upload/route.ts` (subida de imágenes)

### Adaptar Web Pública:
- Modificar `/app/page.tsx` para leer de Turso
- Modificar `/components/screens/HomeScreen.tsx`
- Modificar `/components/screens/CatalogScreen.tsx`

---

## ⚠️ IMPORTANTE ANTES DE CONTINUAR

1. **Instala las dependencias** (Paso 1)
2. **Configura Turso** (Paso 2)
3. **Ejecuta el setup de base de datos** (Paso 3.1)
4. **Ejecuta la migración** (Paso 3.2)

Una vez completados estos pasos, dime y continúo con los siguientes archivos.

---

## 🎯 PROGRESO

- [x] Dependencias listadas
- [x] Schema SQL creado
- [x] Cliente Turso creado
- [x] Tipos TypeScript creados
- [x] Script de migración creado
- [ ] Auth configurado
- [ ] Layout admin creado
- [ ] Dashboard creado
- [ ] CRUD Catálogos
- [ ] CRUD Diseños
- [ ] Gestión Órdenes
- [ ] Configuración
- [ ] Web pública adaptada

---

**CUANDO ESTÉS LISTO, DIME Y CONTINÚO CON LOS SIGUIENTES ARCHIVOS** 🚀

