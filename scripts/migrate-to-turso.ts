// scripts/migrate-to-turso.ts
// Migrar datos actuales de catalog-data.ts a Turso

import { turso, execute } from '../lib/turso';
import bcrypt from 'bcryptjs';

// Importar datos actuales
const CATALOGS_DATA = [
  {
    slug: 'cat-espalda-pecho',
    title: 'Espalda y Pecho',
    subtitle: 'Gran Formato',
    description: 'Composiciones completas de alto impacto: dragones orientales, ángeles caídos, cráneos geométricos y motivos biomecánicos de cobertura total.',
    cover_image_path: 'https://cdn.tatspark.com/images/Black-And-Grey-Japanese-dragon-tattoo-design-for-men-on-back-15ea69efc0_thumbnail.webp',
    badge_label: '6 Diseños',
    order_index: 0,
    design_count: 6,
    design_prefix: 'espalda'
  },
  {
    slug: 'cat-brazo-completo',
    title: 'Brazo Completo',
    subtitle: 'Sleeve Collection',
    description: 'Mangas continuas ensamblables: estilo nórdico vikingo, maorí polinesio, relojes barrocos con rosas y armaduras samurái fluidas.',
    cover_image_path: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgQRZajBA1mg22sYvPHsrS92PFMDhslKwQ2JuJPgFfnoAqH4fpvY-8Hcl0&s=10',
    badge_label: '12 Diseños',
    order_index: 1,
    design_count: 16,
    design_prefix: 'brazo'
  },
  {
    slug: 'cat-cuello',
    title: 'Cuello',
    subtitle: 'Throat & Nape',
    description: 'Piezas simétricas para garganta, nuca y laterales: mariposas dark, alas extendidas, espinas de alambre y lettering gótico.',
    cover_image_path: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG0p60T0J4lLG_YRHO9vkGYT_i1hgxXBxFccPG2SpiCg&s',
    badge_label: '5 Diseños',
    order_index: 2,
    design_count: 12,
    design_prefix: 'cuello'
  },
  {
    slug: 'cat-mujeres',
    title: 'Para Mujeres',
    subtitle: 'Fine Line & Flora',
    description: 'Colección dedicada a la sutileza: ramas de olivo, constelaciones zodiacales, aves en vuelo libre y flores silvestres.',
    cover_image_path: 'https://eslamoda.com/wp-content/uploads/sites/2/2025/11/IMG_0263-600x800.jpg',
    badge_label: '35 Diseños',
    order_index: 3,
    design_count: 35,
    design_prefix: 'mujeres'
  },
  {
    slug: 'cat-antebrazo',
    title: 'Antebrazo',
    subtitle: 'Forearm Specimen',
    description: 'La zona más versátil: mandalas envolventes, brújulas náuticas, ojos realistas, leones con coronas y flechas geométricas.',
    cover_image_path: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPVxmHZcLQZ58SZGQQ2DM5mjgetueDTs_7wlQZ07aFncb0aqWexiZxTA1c&s=10',
    badge_label: '35 Diseños',
    order_index: 4,
    design_count: 41,
    design_prefix: 'antebrazo'
  },
  {
    slug: 'cat-abdomen',
    title: 'Abdomen',
    subtitle: 'Ribs & Torso',
    description: 'Diseños adaptados a la curvatura abdominal y costillas: lemas curvados, murciélagos, serpientes entrelazadas y filigranas simétricas.',
    cover_image_path: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuXgtl1GMl2BkrJ97blwyINcTCkdOms2KG9ayc0-knV1OhxEbE3e4r6YGr&s=10',
    badge_label: '17 Diseños',
    order_index: 5,
    design_count: 17,
    design_prefix: 'abdomen'
  },
  {
    slug: 'cat-mano',
    title: 'Mano y Dedos',
    subtitle: 'Hand & Knuckles',
    description: 'Simbolismo denso para nudillos y dorso: telarañas, runas nórdicas, espadas pequeñas en dedos y sellos esotéricos con durabilidad optimizada.',
    cover_image_path: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFr6fYYo7TAjgJ0ghKUWB2nwy0MPT2uEU5Wom60VW7TU9tBHi7q2HRiJWP&s=10',
    badge_label: '5 Diseños',
    order_index: 6,
    design_count: 15,
    design_prefix: 'mano'
  }
];

// Diseños que están sin stock (ocultos)
const OUT_OF_STOCK = [
  'brazo-05', 'brazo-06', 'brazo-11', 'brazo-13',
  'cuello-03', 'cuello-04', 'cuello-05', 'cuello-06', 'cuello-08', 'cuello-10', 'cuello-12',
  'antebrazo-01', 'antebrazo-09', 'antebrazo-19', 'antebrazo-21', 'antebrazo-28', 'antebrazo-37',
  'mano-02', 'mano-03', 'mano-04', 'mano-05', 'mano-06', 'mano-07', 'mano-08', 'mano-09', 'mano-10', 'mano-13'
];

async function migrate() {
  console.log('🚀 Iniciando migración a Turso...\n');

  try {
    // 1. Crear usuario admin
    console.log('👤 Creando usuario admin...');
    const adminPassword = process.env.ADMIN_PASSWORD || 'cambiar123';
    const hashedPassword = await bcrypt.hash(adminPassword, 10);
    
    await execute(
      `INSERT OR IGNORE INTO admin_users (email, password_hash, name, role) 
       VALUES (?, ?, ?, ?)`,
      [
        process.env.ADMIN_EMAIL || 'admin@aaronink.com',
        hashedPassword,
        process.env.ADMIN_NAME || 'Aaron',
        'admin'
      ]
    );
    console.log('✅ Usuario admin creado\n');

    // 2. Migrar catálogos
    console.log('📂 Migrando catálogos...');
    for (const catalog of CATALOGS_DATA) {
      const categoryId = await execute(
        `INSERT INTO categories (slug, title, subtitle, description, cover_image_path, badge_label, order_index, is_visible)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          catalog.slug,
          catalog.title,
          catalog.subtitle,
          catalog.description,
          catalog.cover_image_path,
          catalog.badge_label,
          catalog.order_index,
          1 // visible
        ]
      );

      console.log(`  ✅ ${catalog.title} (ID: ${categoryId})`);

      // 3. Migrar diseños de este catálogo
      console.log(`  📸 Migrando ${catalog.design_count} diseños...`);
      for (let i = 1; i <= catalog.design_count; i++) {
        const designNumber = i.toString().padStart(2, '0');
        const designCode = `${catalog.design_prefix}-${designNumber}`;
        const inStock = !OUT_OF_STOCK.includes(designCode) ? 1 : 0;
        
        await execute(
          `INSERT INTO designs (code, title, image_path, category_id, in_stock, order_index)
           VALUES (?, ?, ?, ?, ?, ?)`,
          [
            designCode,
            `Diseño ${catalog.title} ${designNumber}`,
            `/designs/${catalog.design_prefix}/${designCode}.png`,
            categoryId,
            inStock,
            i - 1
          ]
        );
      }
      console.log(`  ✅ ${catalog.design_count} diseños migrados\n`);
    }

    console.log('\n🎉 ¡Migración completada exitosamente!\n');
    console.log('📊 Resumen:');
    console.log(`  - ${CATALOGS_DATA.length} catálogos migrados`);
    console.log(`  - ${CATALOGS_DATA.reduce((sum, c) => sum + c.design_count, 0)} diseños migrados`);
    console.log(`  - ${OUT_OF_STOCK.length} diseños sin stock`);
    console.log(`  - 1 usuario admin creado`);
    console.log('\n✅ Base de datos lista para usar!');

  } catch (error) {
    console.error('❌ Error durante la migración:', error);
    throw error;
  }
}

// Ejecutar migración
if (require.main === module) {
  migrate()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}

export { migrate };
