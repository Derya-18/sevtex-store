import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../app/generated/prisma/client';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const COLOR_HEX: Record<string, string> = {
  White: '#FAF8F4', Cream: '#E8DFD0', Sand: '#C9B99A', Tan: '#8B6F47',
  Brown: '#5C4A32', Charcoal: '#2C2420', Rust: '#B85C38', Sage: '#7A8C6E',
  Slate: '#6080A0', Black: '#1A1A1A',
};

// Carried over verbatim from the PRODS array in the legacy productList.html —
// this seed is what turns that hardcoded array into real database rows.
const LEGACY_PRODUCTS = [
  { id: 1, name: 'Linen Overshirt', cat: 'Menswear', price: 199, bg: 'bg-1', badge: 'New', colors: ['Sand', 'White', 'Sage'], sizes: ['S', 'M', 'L', 'XL'], desc: 'Breathable linen in a relaxed silhouette.' },
  { id: 2, name: 'Relaxed Midi Dress', cat: 'Womenswear', price: 249, oldPrice: 349, bg: 'bg-2', badge: 'Sale', colors: ['Cream', 'Rust'], sizes: ['XS', 'S', 'M', 'L'], desc: 'Flowing midi with subtle drape. Day to evening.' },
  { id: 3, name: 'Canvas Everyday Sneaker', cat: 'Footwear', price: 289, bg: 'bg-3', badge: '', colors: ['White', 'Black', 'Sage'], sizes: ['EU38', 'EU39', 'EU40', 'EU41', 'EU42'], desc: 'Classic canvas, cushioned sole for all-day wear.' },
  { id: 4, name: 'Wide Leg Trousers', cat: 'Menswear', price: 319, bg: 'bg-4', badge: 'New', colors: ['Tan', 'Cream'], sizes: ['S', 'M', 'L', 'XL', 'XXL'], desc: 'Tailored wide leg in soft cotton blend.' },
  { id: 5, name: 'Striped Cotton Tee', cat: 'Menswear', price: 129, bg: 'bg-5', badge: '', colors: ['White', 'Charcoal'], sizes: ['XS', 'S', 'M', 'L', 'XL'], desc: 'Classic Breton stripe in 100% organic cotton.' },
  { id: 6, name: 'Wrap Linen Skirt', cat: 'Womenswear', price: 219, bg: 'bg-6', badge: 'New', colors: ['Sand', 'Rust', 'Sage'], sizes: ['XS', 'S', 'M', 'L'], desc: 'Tie-wrap linen with a natural drape and easy fit.' },
  { id: 7, name: 'Leather Derby Shoe', cat: 'Footwear', price: 459, bg: 'bg-7', badge: '', colors: ['Brown', 'Black'], sizes: ['EU40', 'EU41', 'EU42', 'EU43'], desc: 'Full-grain leather upper, leather sole.' },
  { id: 8, name: 'Oversized Blazer', cat: 'Womenswear', price: 489, bg: 'bg-8', badge: '', colors: ['Charcoal', 'Cream', 'Sand'], sizes: ['XS', 'S', 'M', 'L'], desc: 'Relaxed-fit blazer in a textured fabric.' },
  { id: 9, name: 'Cargo Trousers', cat: 'Menswear', price: 279, bg: 'bg-9', badge: '', colors: ['Tan', 'Charcoal', 'Sage'], sizes: ['S', 'M', 'L', 'XL'], desc: 'Functional cargo pockets, tapered leg.' },
  { id: 10, name: 'Slip-On Mule', cat: 'Footwear', price: 239, bg: 'bg-10', badge: 'New', colors: ['Sand', 'Black', 'Rust'], sizes: ['EU36', 'EU37', 'EU38', 'EU39', 'EU40'], desc: 'Minimalist leather mule with cushioned footbed.' },
  { id: 11, name: 'Broderie Blouse', cat: 'Womenswear', price: 189, bg: 'bg-11', badge: '', colors: ['White', 'Cream'], sizes: ['XS', 'S', 'M', 'L'], desc: 'Delicate broderie on soft cotton voile.' },
  { id: 12, name: 'Crew Neck Knit', cat: 'Menswear', price: 249, bg: 'bg-12', badge: '', colors: ['Charcoal', 'Tan', 'Rust'], sizes: ['S', 'M', 'L', 'XL', 'XXL'], desc: 'Soft merino crew neck, light enough for layering.' },
  { id: 13, name: 'Wide Brim Sun Hat', cat: 'Womenswear', price: 149, bg: 'bg-1', badge: 'New', colors: ['Sand', 'Brown'], sizes: ['S', 'M', 'L'], desc: 'Natural straw. The perfect summer companion.' },
  { id: 14, name: 'Suede Chelsea Boot', cat: 'Footwear', price: 529, bg: 'bg-2', badge: '', colors: ['Tan', 'Brown', 'Black'], sizes: ['EU37', 'EU38', 'EU39', 'EU40', 'EU41'], desc: 'Supple suede chelsea with elastic gore.' },
  { id: 15, name: 'Linen Shorts', cat: 'Menswear', price: 169, bg: 'bg-3', badge: '', colors: ['Sand', 'Sage', 'White'], sizes: ['S', 'M', 'L', 'XL'], desc: 'Relaxed linen shorts with drawstring waist.' },
  { id: 16, name: 'Maxi Slip Dress', cat: 'Womenswear', price: 299, bg: 'bg-4', badge: '', colors: ['Cream', 'Rust', 'Black'], sizes: ['XS', 'S', 'M', 'L', 'XL'], desc: 'Satin-touch slip dress with adjustable straps.' },
  { id: 17, name: 'Oxford Button-Down', cat: 'Menswear', price: 219, bg: 'bg-5', badge: '', colors: ['White', 'Sand', 'Slate'], sizes: ['S', 'M', 'L', 'XL', 'XXL'], desc: 'Classic Oxford weave, relaxed fit.' },
  { id: 18, name: 'Ribbed Tank Top', cat: 'Womenswear', price: 99, bg: 'bg-6', badge: 'Limited', colors: ['White', 'Cream', 'Black'], sizes: ['XS', 'S', 'M', 'L'], desc: 'Fine-rib knit tank, the perfect layering piece.' },
  { id: 19, name: 'Canvas Tote', cat: 'Womenswear', price: 119, bg: 'bg-7', badge: '', colors: ['Sand', 'Charcoal'], sizes: ['S', 'M'], desc: 'Durable waxed canvas with leather handles.' },
  { id: 20, name: 'Slip-On Loafer', cat: 'Footwear', price: 349, bg: 'bg-8', badge: '', colors: ['Brown', 'Black', 'Sand'], sizes: ['EU38', 'EU39', 'EU40', 'EU41', 'EU42'], desc: 'Penny loafer in polished leather.' },
  { id: 21, name: 'Draped Cardigan', cat: 'Womenswear', price: 269, bg: 'bg-9', badge: 'New', colors: ['Cream', 'Tan', 'Sage'], sizes: ['XS', 'S', 'M', 'L'], desc: 'Open-front draped cardigan in soft modal.' },
  { id: 22, name: 'Denim Jacket', cat: 'Menswear', price: 359, bg: 'bg-10', badge: '', colors: ['Charcoal', 'Slate'], sizes: ['S', 'M', 'L', 'XL'], desc: 'Stonewashed denim trucker. A true classic.' },
  { id: 23, name: 'Leather Sneaker', cat: 'Footwear', price: 399, bg: 'bg-11', badge: '', colors: ['White', 'Black'], sizes: ['EU38', 'EU39', 'EU40', 'EU41', 'EU42', 'EU43'], desc: 'Clean leather, vulcanised sole.' },
  { id: 24, name: 'Pleated Midi Skirt', cat: 'Womenswear', price: 199, oldPrice: 279, bg: 'bg-12', badge: 'Sale', colors: ['Sand', 'Black', 'Rust'], sizes: ['XS', 'S', 'M', 'L'], desc: 'Pleated crinkle fabric. Floaty and effortless.' },
];

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

async function main() {
  console.log('Seeding categories...');
  const categories = ['Menswear', 'Womenswear', 'Footwear'];
  const categoryByName = new Map<string, string>();
  for (const name of categories) {
    const cat = await prisma.category.upsert({
      where: { slug: slugify(name) },
      update: {},
      create: { name, slug: slugify(name) },
    });
    categoryByName.set(name, cat.id);
  }

  console.log(`Seeding ${LEGACY_PRODUCTS.length} products...`);
  for (const p of LEGACY_PRODUCTS) {
    const slug = slugify(p.name);
    const product = await prisma.product.upsert({
      where: { slug },
      update: {},
      create: {
        legacyId: p.id,
        slug,
        name: p.name,
        description: p.desc,
        categoryId: categoryByName.get(p.cat)!,
        basePrice: p.price,
        compareAtPrice: p.oldPrice ?? null,
        badge: p.badge || null,
        bg: p.bg,
        images: { create: [{ bg: p.bg, sortOrder: 0 }] },
      },
    });

    for (const size of p.sizes) {
      for (const color of p.colors) {
        const sku = `SVX-${p.id}-${size}-${color}`.toUpperCase();
        const variant = await prisma.productVariant.upsert({
          where: { productId_size_color: { productId: product.id, size, color } },
          update: {},
          create: {
            productId: product.id,
            size,
            color,
            colorHex: COLOR_HEX[color] ?? '#CCCCCC',
            sku,
            inventory: { create: { quantityOnHand: 20, lowStockThreshold: 3 } },
          },
        });
        void variant;
      }
    }
  }

  console.log('Seeding promo codes...');
  await prisma.promoCode.upsert({
    where: { code: 'SEVTEX10' },
    update: {},
    create: { code: 'SEVTEX10', percentOff: 10, active: true },
  });

  console.log('Done.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
