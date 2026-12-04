#!/bin/bash

# Script para configurar Turso Database
# Ejecutar: bash scripts/setup-turso.sh

echo "🔧 CONFIGURACIÓN DE TURSO DATABASE"
echo "=================================="
echo ""

# Verificar si turso CLI está instalado
if ! command -v turso &> /dev/null; then
    echo "❌ Turso CLI no está instalado"
    echo "📦 Instalando Turso CLI..."
    curl -sSfL https://get.tur.so/install.sh | bash
    echo "✅ Turso CLI instalado"
    echo "⚠️  Por favor, reinicia tu terminal y vuelve a ejecutar este script"
    exit 1
fi

echo "✅ Turso CLI encontrado"
echo ""

# Login en Turso
echo "🔐 Iniciando sesión en Turso..."
turso auth login

# Crear base de datos
echo ""
echo "📊 Creando base de datos 'aaronink-admin'..."
turso db create aaronink-admin --location lim

# Obtener URL de la BD
echo ""
echo "🔗 Obteniendo URL de conexión..."
DB_URL=$(turso db show aaronink-admin --url)
echo "   URL: $DB_URL"

# Crear token de autenticación
echo ""
echo "🔑 Creando token de autenticación..."
AUTH_TOKEN=$(turso db tokens create aaronink-admin)

# Generar NEXTAUTH_SECRET
echo ""
echo "🔒 Generando NEXTAUTH_SECRET..."
NEXTAUTH_SECRET=$(openssl rand -base64 32)

echo ""
echo "✅ BASE DE DATOS CREADA EXITOSAMENTE"
echo "====================================="
echo ""
echo "📝 Ahora actualiza tu archivo .env.local con estos valores:"
echo ""
echo "TURSO_DATABASE_URL=\"$DB_URL\""
echo "TURSO_AUTH_TOKEN=\"$AUTH_TOKEN\""
echo "NEXTAUTH_SECRET=\"$NEXTAUTH_SECRET\""
echo ""
echo "====================================="
echo ""
echo "📋 PRÓXIMOS PASOS:"
echo "1. Copia y pega los valores de arriba en tu .env.local"
echo "2. Ejecuta: turso db shell aaronink-admin < scripts/setup-database.sql"
echo "3. Ejecuta: npm run migrate"
echo "4. Ejecuta: npm run dev"
echo "5. Ve a: http://localhost:3000/admin/login"
echo ""
