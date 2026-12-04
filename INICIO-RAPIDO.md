# 🚀 INICIO RÁPIDO - Panel Admin AaronInk

## ✅ Paso 1: Dependencias Instaladas
Ya están instaladas todas las dependencias necesarias.

## 🗄️ Paso 2: Configurar Turso Database

### Opción A: Automático (Recomendado)
```powershell
# En PowerShell (Windows):
.\scripts\setup-turso.ps1
```

Esto hará:
1. Instalar Turso CLI si no lo tienes
2. Login en tu cuenta (app.turso.tech/kronossoft)
3. Crear base de datos "aaronink-admin"
4. Generar todas las credenciales automáticamente
5. Mostrarte los valores para copiar en .env.local

### Opción B: Manual
1. Ve a https://app.turso.tech/kronossoft
2. Click en "Create Database"
3. Nombre: `aaronink-admin`
4. Location: `Lima` (más cercano)
5. Click "Create"
6. Copia la **Database URL**
7. Ve a "Settings" → "Create Token" → Copia el **Auth Token**
8. Pega ambos valores en `.env.local`

## 🔑 Paso 3: Configurar .env.local

Abre el archivo `.env.local` que ya está creado y completa:

```bash
# Pega aquí tus valores de Turso:
TURSO_DATABASE_URL="libsql://aaronink-admin-kronossoft.turso.io"
TURSO_AUTH_TOKEN="tu_token_aqui"

# Genera un secreto aleatorio:
# En PowerShell: 
# [Convert]::ToBase64String((1..32 | ForEach-Object {Get-Random -Minimum 0 -Maximum 256}))
NEXTAUTH_SECRET="genera_un_secreto_aleatorio_aqui"

# Estos ya están configurados:
NEXTAUTH_URL="http://localhost:3000"
ADMIN_EMAIL="admin@aaronink.com"
ADMIN_PASSWORD="AdminAaron2024!"
ADMIN_NAME="Administrador AaronInk"
APP_URL="http://localhost:3000"
```

## 📊 Paso 4: Crear Tablas en Turso

```powershell
# Opción A: Con Turso CLI
turso db shell aaronink-admin < scripts/setup-database.sql

# Opción B: Desde el dashboard de Turso
# 1. Ve a https://app.turso.tech/kronossoft/aaronink-admin
# 2. Click en "SQL Console"
# 3. Copia todo el contenido de scripts/setup-database.sql
# 4. Pégalo y ejecuta
```

## 📦 Paso 5: Migrar los 142 Diseños

```powershell
npm run migrate
```

Esto creará:
- ✅ 7 Catálogos (ROSTRO, CUELLO, BRAZO, etc.)
- ✅ 142 Diseños con todas sus imágenes
- ✅ 27 Diseños sin stock (los que ocultamos)
- ✅ Usuario administrador
- ✅ Configuración inicial (WhatsApp, Yape, etc.)

## 🎯 Paso 6: Iniciar Servidor Local

```powershell
npm run dev
```

## 🔐 Paso 7: Login Admin

1. Abre http://localhost:3000/admin/login
2. Email: `admin@aaronink.com`
3. Password: `AdminAaron2024!`
4. ¡Ya estás dentro del panel admin! 🎉

## 🧪 Paso 8: Probar Todo

### Dashboard
- Ve a http://localhost:3000/admin
- Deberías ver estadísticas:
  - 115 diseños con stock
  - 27 diseños sin stock
  - 7 catálogos

### Catálogos
- Ve a http://localhost:3000/admin/catalogs
- Verás los 7 catálogos con sus datos

### Diseños
- Ve a http://localhost:3000/admin/designs
- Verás los 142 diseños
- Haz click en "Con Stock" / "Sin Stock" para cambiar
- Debe actualizar instantáneamente

### Configuración
- Ve a http://localhost:3000/admin/settings
- Cambia el teléfono WhatsApp
- Debe guardar automáticamente

### Web Pública
- Ve a http://localhost:3000
- Debe verse igual que antes
- Solo se muestran diseños con stock (115)
- Los 27 sin stock están ocultos

## ✅ Lista de Verificación

- [ ] Base de datos Turso creada
- [ ] .env.local configurado
- [ ] Tablas SQL creadas
- [ ] Migración ejecutada
- [ ] Servidor local corriendo
- [ ] Login admin funciona
- [ ] Dashboard muestra estadísticas correctas
- [ ] Puedo ver catálogos
- [ ] Puedo ver diseños
- [ ] Toggle de stock funciona
- [ ] Configuración se guarda
- [ ] Web pública funciona correctamente

## 🐛 Problemas Comunes

### Error: "TURSO_DATABASE_URL is not defined"
- Revisa que .env.local tenga las variables correctas
- Reinicia el servidor (Ctrl+C y `npm run dev` de nuevo)

### Error: "Failed to fetch"
- El servidor está corriendo? (`npm run dev`)
- La base de datos Turso está creada?
- El SQL schema fue ejecutado?

### No puedo hacer login
- Revisaste que el archivo .env.local tenga `ADMIN_EMAIL` y `ADMIN_PASSWORD`?
- Ejecutaste `npm run migrate`?
- Revisa la consola del navegador (F12) para ver errores

### Los diseños no aparecen
- Ejecutaste `npm run migrate`?
- Revisa la consola del servidor para ver errores
- Verifica que la conexión a Turso funcione

## 🚫 RECORDATORIO IMPORTANTE

**NO HACER PUSH TODAVÍA**

Primero prueba TODO al 100% en local:
- ✅ Login funciona
- ✅ Todas las páginas cargan
- ✅ Puedes cambiar stock de diseños
- ✅ Configuración se guarda
- ✅ Web pública funciona
- ✅ No hay errores en consola

**Cuando todo esté perfecto, me avisas para hacer push.**

## 💰 Costo Actual

**$0 / mes** 🎉

Turso Free Tier incluye:
- 8 GB de almacenamiento
- 1 billón de lecturas/mes
- 25 millones de escrituras/mes

Suficiente para años de uso.

---

¿Necesitas ayuda? Revisa `IMPLEMENTACION-FASE2.md` para más detalles.
