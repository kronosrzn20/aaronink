# Script PowerShell para configurar Turso Database en Windows
# Ejecutar: .\scripts\setup-turso.ps1

Write-Host "🔧 CONFIGURACIÓN DE TURSO DATABASE" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Verificar si turso CLI está instalado
$tursoInstalled = Get-Command turso -ErrorAction SilentlyContinue

if (-not $tursoInstalled) {
    Write-Host "❌ Turso CLI no está instalado" -ForegroundColor Red
    Write-Host "📦 Instalando Turso CLI..." -ForegroundColor Yellow
    
    # Descargar e instalar Turso para Windows
    irm https://get.tur.so/install.ps1 | iex
    
    Write-Host "✅ Turso CLI instalado" -ForegroundColor Green
    Write-Host "⚠️  Por favor, reinicia PowerShell y vuelve a ejecutar este script" -ForegroundColor Yellow
    exit
}

Write-Host "✅ Turso CLI encontrado" -ForegroundColor Green
Write-Host ""

# Login en Turso
Write-Host "🔐 Iniciando sesión en Turso..." -ForegroundColor Cyan
turso auth login

# Crear base de datos
Write-Host ""
Write-Host "📊 Creando base de datos 'aaronink-admin'..." -ForegroundColor Cyan
turso db create aaronink-admin --location lim

# Obtener URL de la BD
Write-Host ""
Write-Host "🔗 Obteniendo URL de conexión..." -ForegroundColor Cyan
$DB_URL = turso db show aaronink-admin --url
Write-Host "   URL: $DB_URL" -ForegroundColor Gray

# Crear token de autenticación
Write-Host ""
Write-Host "🔑 Creando token de autenticación..." -ForegroundColor Cyan
$AUTH_TOKEN = turso db tokens create aaronink-admin

# Generar NEXTAUTH_SECRET (alternativa en PowerShell)
Write-Host ""
Write-Host "🔒 Generando NEXTAUTH_SECRET..." -ForegroundColor Cyan
$bytes = New-Object byte[] 32
[Security.Cryptography.RNGCryptoServiceProvider]::Create().GetBytes($bytes)
$NEXTAUTH_SECRET = [Convert]::ToBase64String($bytes)

Write-Host ""
Write-Host "✅ BASE DE DATOS CREADA EXITOSAMENTE" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host ""
Write-Host "📝 Ahora actualiza tu archivo .env.local con estos valores:" -ForegroundColor Yellow
Write-Host ""
Write-Host "TURSO_DATABASE_URL=`"$DB_URL`"" -ForegroundColor White
Write-Host "TURSO_AUTH_TOKEN=`"$AUTH_TOKEN`"" -ForegroundColor White
Write-Host "NEXTAUTH_SECRET=`"$NEXTAUTH_SECRET`"" -ForegroundColor White
Write-Host ""
Write-Host "=====================================" -ForegroundColor Green
Write-Host ""
Write-Host "📋 PRÓXIMOS PASOS:" -ForegroundColor Cyan
Write-Host "1. Copia y pega los valores de arriba en tu .env.local" -ForegroundColor White
Write-Host "2. Ejecuta: turso db shell aaronink-admin < scripts/setup-database.sql" -ForegroundColor White
Write-Host "3. Ejecuta: npm run migrate" -ForegroundColor White
Write-Host "4. Ejecuta: npm run dev" -ForegroundColor White
Write-Host "5. Ve a: http://localhost:3000/admin/login" -ForegroundColor White
Write-Host ""

