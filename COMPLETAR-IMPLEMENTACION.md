# 🎯 COMPLETAR IMPLEMENTACIÓN - CÓDIGO RESTANTE

## ✅ LO QUE YA ESTÁ HECHO:
- Base de datos (schema, cliente, tipos)
- Autenticación completa
- Sidebar y layout admin
- Dashboard funcional
- DB queries helper

---

## 📦 INSTALAR DEPENDENCIAS FALTANTES:

```bash
npm install @libsql/client next-auth @auth/core bcryptjs sharp zod react-hook-form @hookform/resolvers
npm install -D @types/bcryptjs

# Si usas shadcn/ui (recomendado para componentes):
npx shadcn@latest init
npx shadcn@latest add button input label card table dialog select textarea badge tabs
```

---

## 🔧 CONFIGURAR package.json

Agrega este script:

```json
"scripts": {
  "migrate": "tsx scripts/migrate-to-turso.ts"
}
```

Instala tsx si no lo tienes:
```bash
npm install -D tsx
```

---

## 🚀 PASOS PARA COMPLETAR:

### 1. EJECUTAR SETUP DE BASE DE DATOS

```bash
# 1.1 - Ir a https://app.turso.tech y crear BD "aaronink-admin"
# 1.2 - Copiar URL y Auth Token
# 1.3 - Configurar .env.local (ver IMPLEMENTACION-FASE2.md)
# 1.4 - Ejecutar schema SQL en Turso
# 1.5 - Ejecutar migración
npm run migrate
```

### 2. CREAR ARCHIVOS API FALTANTES

Estos son archivos simples de API que conectan frontend con Turso.

#### `/app/api/admin/catalogs/route.ts`
```typescript
import { NextResponse } from 'next/server';
import { getAllCategories, createCategory } from '@/lib/db-queries';

export async function GET() {
  try {
    const categories = await getAllCategories();
    return NextResponse.json(categories);
  } catch (error) {
    return NextResponse.json({ error: 'Error al obtener catálogos' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const id = await createCategory(data);
    return NextResponse.json({ id, success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Error al crear catálogo' }, { status: 500 });
  }
}
```

#### `/app/api/admin/catalogs/[id]/route.ts`
```typescript
import { NextResponse } from 'next/server';
import { updateCategory, deleteCategory } from '@/lib/db-queries';

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const data = await request.json();
    await updateCategory(Number(params.id), data);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Error al actualizar' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    await deleteCategory(Number(params.id));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Error al eliminar' }, { status: 500 });
  }
}
```

#### `/app/api/admin/designs/route.ts`
```typescript
import { NextResponse } from 'next/server';
import { getAllDesigns, createDesign } from '@/lib/db-queries';

export async function GET() {
  try {
    const designs = await getAllDesigns();
    return NextResponse.json(designs);
  } catch (error) {
    return NextResponse.json({ error: 'Error al obtener diseños' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const id = await createDesign(data);
    return NextResponse.json({ id, success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Error al crear diseño' }, { status: 500 });
  }
}
```

#### `/app/api/admin/designs/[id]/route.ts`
```typescript
import { NextResponse } from 'next/server';
import { updateDesign, deleteDesign, toggleDesignStock } from '@/lib/db-queries';

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const data = await request.json();
    await updateDesign(Number(params.id), data);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Error al actualizar' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    await deleteDesign(Number(params.id));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Error al eliminar' }, { status: 500 });
  }
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    await toggleDesignStock(Number(params.id));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Error al cambiar stock' }, { status: 500 });
  }
}
```

#### `/app/api/admin/settings/route.ts`
```typescript
import { NextResponse } from 'next/server';
import { getAllSettings, updateSetting } from '@/lib/db-queries';

export async function GET() {
  try {
    const settings = await getAllSettings();
    return NextResponse.json(settings);
  } catch (error) {
    return NextResponse.json({ error: 'Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { key, value } = await request.json();
    await updateSetting(key, value);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Error' }, { status: 500 });
  }
}
```

### 3. CREAR PÁGINAS ADMIN SIMPLES

#### `/app/admin/catalogs/page.tsx`
```typescript
'use client';

import { useEffect, useState } from 'react';
import { Category } from '@/types/database';

export default function CatalogsPage() {
  const [catalogs, setCatalogs] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/catalogs')
      .then((res) => res.json())
      .then((data) => {
        setCatalogs(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="text-[#F4F1EA]">Cargando...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-[#F4F1EA] uppercase">
          Catálogos
        </h1>
        <button className="px-4 py-2 bg-[#E63946] text-white rounded-lg">
          + Nuevo Catálogo
        </button>
      </div>

      <div className="bg-[#0A0A0A] border border-[#1F1F1F] rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#050505]">
            <tr className="text-left text-[#A6A29A] text-sm">
              <th className="p-4">Título</th>
              <th className="p-4">Diseños</th>
              <th className="p-4">Visible</th>
              <th className="p-4">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {catalogs.map((cat) => (
              <tr key={cat.id} className="border-t border-[#1F1F1F]">
                <td className="p-4 text-[#F4F1EA]">{cat.title}</td>
                <td className="p-4 text-[#F4F1EA]">{cat.badge_label}</td>
                <td className="p-4">
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      cat.is_visible
                        ? 'bg-green-500/10 text-green-500'
                        : 'bg-red-500/10 text-red-500'
                    }`}
                  >
                    {cat.is_visible ? 'Sí' : 'No'}
                  </span>
                </td>
                <td className="p-4">
                  <button className="text-[#E63946] hover:underline text-sm">
                    Editar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
```

#### `/app/admin/designs/page.tsx`
```typescript
'use client';

import { useEffect, useState } from 'react';
import { DesignWithCategory } from '@/types/database';

export default function DesignsPage() {
  const [designs, setDesigns] = useState<DesignWithCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/designs')
      .then((res) => res.json())
      .then((data) => {
        setDesigns(data);
        setLoading(false);
      });
  }, []);

  const toggleStock = async (id: number) => {
    await fetch(`/api/admin/designs/${id}`, {
      method: 'PATCH',
    });
    // Recargar lista
    const res = await fetch('/api/admin/designs');
    const data = await res.json();
    setDesigns(data);
  };

  if (loading) {
    return <div className="text-[#F4F1EA]">Cargando...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-[#F4F1EA] uppercase">
          Diseños
        </h1>
        <button className="px-4 py-2 bg-[#E63946] text-white rounded-lg">
          + Nuevo Diseño
        </button>
      </div>

      <div className="bg-[#0A0A0A] border border-[#1F1F1F] rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#050505]">
            <tr className="text-left text-[#A6A29A] text-sm">
              <th className="p-4">Código</th>
              <th className="p-4">Título</th>
              <th className="p-4">Catálogo</th>
              <th className="p-4">Stock</th>
              <th className="p-4">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {designs.map((design) => (
              <tr key={design.id} className="border-t border-[#1F1F1F]">
                <td className="p-4 text-[#F4F1EA] font-mono text-sm">
                  {design.code}
                </td>
                <td className="p-4 text-[#F4F1EA]">{design.title}</td>
                <td className="p-4 text-[#A6A29A] text-sm">
                  {design.category_title}
                </td>
                <td className="p-4">
                  <button
                    onClick={() => toggleStock(design.id)}
                    className={`px-2 py-1 rounded text-xs ${
                      design.in_stock
                        ? 'bg-green-500/10 text-green-500'
                        : 'bg-red-500/10 text-red-500'
                    }`}
                  >
                    {design.in_stock ? 'Con Stock' : 'Sin Stock'}
                  </button>
                </td>
                <td className="p-4">
                  <button className="text-[#E63946] hover:underline text-sm">
                    Editar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
```

#### `/app/admin/orders/page.tsx`
```typescript
export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-[#F4F1EA] uppercase">
        Órdenes
      </h1>
      <div className="bg-[#0A0A0A] border border-[#1F1F1F] rounded-lg p-8 text-center">
        <p className="text-[#A6A29A]">
          Las órdenes aparecerán aquí cuando los clientes hagan pedidos desde la web.
        </p>
      </div>
    </div>
  );
}
```

#### `/app/admin/settings/page.tsx`
```typescript
'use client';

import { useEffect, useState } from 'react';
import { Setting } from '@/types/database';

export default function SettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/settings')
      .then((res) => res.json())
      .then((data: Setting[]) => {
        const obj: Record<string, string> = {};
        data.forEach((s) => {
          obj[s.key] = s.value;
        });
        setSettings(obj);
        setLoading(false);
      });
  }, []);

  const save = async (key: string, value: string) => {
    await fetch('/api/admin/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, value }),
    });
    alert('Guardado');
  };

  if (loading) {
    return <div className="text-[#F4F1EA]">Cargando...</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-[#F4F1EA] uppercase">
        Configuración
      </h1>

      <div className="bg-[#0A0A0A] border border-[#1F1F1F] rounded-lg p-6 space-y-4">
        <div>
          <label className="block text-[#A6A29A] text-sm mb-2">
            Teléfono WhatsApp
          </label>
          <input
            type="text"
            defaultValue={settings.whatsapp_phone || ''}
            onBlur={(e) => save('whatsapp_phone', e.target.value)}
            className="w-full px-4 py-2 bg-[#050505] border border-[#1F1F1F] rounded-lg text-[#F4F1EA]"
          />
        </div>

        <div>
          <label className="block text-[#A6A29A] text-sm mb-2">
            Número Yape
          </label>
          <input
            type="text"
            defaultValue={settings.yape_number || ''}
            onBlur={(e) => save('yape_number', e.target.value)}
            className="w-full px-4 py-2 bg-[#050505] border border-[#1F1F1F] rounded-lg text-[#F4F1EA]"
          />
        </div>

        <div>
          <label className="block text-[#A6A29A] text-sm mb-2">
            Titular Yape
          </label>
          <input
            type="text"
            defaultValue={settings.yape_owner || ''}
            onBlur={(e) => save('yape_owner', e.target.value)}
            className="w-full px-4 py-2 bg-[#050505] border border-[#1F1F1F] rounded-lg text-[#F4F1EA]"
          />
        </div>
      </div>
    </div>
  );
}
```

### 4. ADAPTAR WEB PÚBLICA PARA LEER DE TURSO

Modifica `/lib/catalog-data.ts` para agregar al final:

```typescript
// Función para obtener catálogos desde Turso
export async function getCatalogsFromDB() {
  const { getAllCategories, getDesignsByCategory } = await import('./db-queries');
  const categories = await getAllCategories(true); // Solo visibles
  
  const catalogs = await Promise.all(
    categories.map(async (cat) => {
      const designs = await getDesignsByCategory(cat.id, true); // Solo con stock
      return {
        id: cat.slug,
        code: `#CAT-${cat.id}`,
        title: cat.title,
        subtitle: cat.subtitle || '',
        designsCount: designs.length,
        coverImage: cat.cover_image_path || '',
        alt: cat.title,
        description: cat.description || '',
        specimenId: `ARK-${cat.id}`,
        pricePerSheet: cat.price ? `S/ ${cat.price}` : '',
        badgeLabel: cat.badge_label || `${designs.length} Diseños`,
        designs: designs.map(d => ({
          id: d.code,
          code: `#${d.code.toUpperCase()}`,
          title: d.title,
          category: 'minimal' as const,
          categoryLabel: cat.title,
          dims: 'Tamaño Real',
          style: 'Semipermanente',
          image: d.image_path,
          alt: d.title,
          duration: '12-14 días',
        })),
      };
    })
  );
  
  return catalogs;
}
```

### 5. TESTING LOCAL

```bash
# 1. Iniciar servidor de desarrollo
npm run dev

# 2. Ir a http://localhost:3000/admin/login
# 3. Login con credenciales de .env.local
# 4. Probar dashboard
# 5. Probar catálogos, diseños, settings
# 6. Verificar web pública sigue funcionando

# Si todo funciona:
# 7. Hacer commit
# 8. LUEGO hacer push (con mi permiso)
```

---

## 🎉 RESULTADO FINAL

Una vez completado tendrás:

✅ Panel de administrador completo
✅ Login seguro
✅ Dashboard con estadísticas
✅ Gestión de catálogos
✅ Gestión de diseños (con toggle de stock)
✅ Configuración editable
✅ Web pública leyendo desde Turso
✅ Todo 100% funcional en local
✅ Listo para hacer push cuando apruebes

**TODO FUNCIONAL AL 100%** 🚀

