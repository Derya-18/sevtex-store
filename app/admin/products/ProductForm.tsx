'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from '../Admin.module.css';

interface ImageEntry {
  url: string | null;
  bg: string | null;
}

interface VariantRow {
  id?: string;
  size: string;
  color: string;
  colorHex: string;
  sku: string;
  quantityOnHand: number;
  lowStockThreshold: number;
}

interface ProductFormValues {
  name: string;
  slug: string;
  description: string;
  categoryId: string;
  basePrice: number;
  compareAtPrice: number | null;
  badge: string;
  mainImage: ImageEntry;
  images: ImageEntry[];
  variants: VariantRow[];
}

const emptyVariant = (): VariantRow => ({ size: '', color: '', colorHex: '#000000', sku: '', quantityOnHand: 20, lowStockThreshold: 3 });

function ImageSlot({
  entry,
  onChange,
  onRemove,
  uploadLabel = 'Încarcă poză',
}: {
  entry: ImageEntry;
  onChange: (entry: ImageEntry) => void;
  onRemove?: () => void;
  uploadLabel?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Încărcarea a eșuat.');
        return;
      }
      onChange({ url: data.url, bg: null });
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className={styles.imageSlot}>
      <div className={styles.previewBox}>
        {entry.url ? (
          <img src={entry.url} alt="" className={styles.previewImg} />
        ) : entry.bg ? (
          <div className={styles[entry.bg]} style={{ width: '100%', height: '100%' }} />
        ) : (
          <div style={{ width: '100%', height: '100%', background: 'var(--sand)' }} />
        )}
      </div>
      <label className={styles.uploadLabel}>
        {uploading ? 'Se încarcă...' : entry.url ? 'Înlocuiește' : uploadLabel}
        <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={handleFile} disabled={uploading} />
      </label>
      {onRemove && <button type="button" className={styles.removeBtn} onClick={onRemove}>×</button>}
      {error && <span style={{ color: 'var(--rust)', fontSize: 12 }}>{error}</span>}
    </div>
  );
}

const TrashIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6" />
  </svg>
);

// Multi-upload gallery grid: pick several files at once, drag tiles to reorder,
// and remove a single photo via its own trash button.
function GalleryGrid({ images, onChange }: { images: ImageEntry[]; onChange: (images: ImageEntry[]) => void }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  async function handleFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (files.length === 0) return;
    setUploading(true);
    setError(null);
    try {
      const uploaded: ImageEntry[] = [];
      for (const file of files) {
        const formData = new FormData();
        formData.append('file', file);
        const res = await fetch('/api/admin/upload', { method: 'POST', body: formData });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error ?? `Încărcarea „${file.name}" a eșuat.`);
          continue;
        }
        uploaded.push({ url: data.url, bg: null });
      }
      if (uploaded.length > 0) onChange([...images, ...uploaded]);
    } finally {
      setUploading(false);
    }
  }

  function removeAt(index: number) {
    onChange(images.filter((_, i) => i !== index));
  }

  function handleDrop(index: number) {
    if (dragIndex !== null && dragIndex !== index) {
      const next = [...images];
      const [moved] = next.splice(dragIndex, 1);
      next.splice(index, 0, moved);
      onChange(next);
    }
    setDragIndex(null);
    setOverIndex(null);
  }

  return (
    <div>
      <div className={styles.galleryGrid}>
        {images.map((img, i) => (
          <div
            key={i}
            className={`${styles.galleryTile} ${dragIndex === i ? styles.dragging : ''} ${overIndex === i && dragIndex !== i ? styles.dragOver : ''}`}
            draggable
            onDragStart={() => setDragIndex(i)}
            onDragOver={(e) => { e.preventDefault(); setOverIndex(i); }}
            onDragLeave={() => setOverIndex((cur) => (cur === i ? null : cur))}
            onDrop={(e) => { e.preventDefault(); handleDrop(i); }}
            onDragEnd={() => { setDragIndex(null); setOverIndex(null); }}
            title="Trage pentru a reordona"
          >
            {img.url ? (
              <img src={img.url} alt="" />
            ) : (
              <div className={styles[img.bg ?? '']} style={{ width: '100%', height: '100%' }} />
            )}
            <button type="button" className={styles.galleryTrash} onClick={() => removeAt(i)} title="Șterge poza">
              <TrashIcon />
            </button>
          </div>
        ))}
        <label className={styles.galleryAddTile}>
          {uploading ? '…' : '+'}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            multiple
            onChange={handleFiles}
            disabled={uploading}
          />
        </label>
      </div>
      {error && <div style={{ color: 'var(--rust)', fontSize: 12, marginTop: 8 }}>{error}</div>}
    </div>
  );
}

export default function ProductForm({
  mode,
  productId,
  categories,
  initial,
}: {
  mode: 'create' | 'edit';
  productId?: string;
  categories: { id: string; name: string }[];
  initial?: ProductFormValues;
}) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<ProductFormValues>(
    initial ?? {
      name: '',
      slug: '',
      description: '',
      categoryId: categories[0]?.id ?? '',
      basePrice: 0,
      compareAtPrice: null,
      badge: '',
      mainImage: { url: null, bg: 'bg-1' },
      images: [],
      variants: [emptyVariant()],
    }
  );

  function updateVariant(index: number, patch: Partial<VariantRow>) {
    setForm((f) => ({
      ...f,
      variants: f.variants.map((v, i) => (i === index ? { ...v, ...patch } : v)),
    }));
  }

  function addVariant() {
    setForm((f) => ({ ...f, variants: [...f.variants, emptyVariant()] }));
  }

  function removeVariant(index: number) {
    setForm((f) => ({ ...f, variants: f.variants.filter((_, i) => i !== index) }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (form.images.some((img) => !img.url && !img.bg)) {
      setError('Încarcă o poză pentru fiecare imagine din galerie sau șterge slotul gol.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: form.name,
        slug: form.slug,
        description: form.description,
        categoryId: form.categoryId,
        basePrice: form.basePrice,
        compareAtPrice: form.compareAtPrice,
        badge: form.badge,
        bg: form.mainImage.bg ?? 'bg-1',
        imageUrl: form.mainImage.url,
        images: form.images,
        variants: form.variants,
      };
      const url = mode === 'create' ? '/api/admin/products' : `/api/admin/products/${productId}`;
      const method = mode === 'create' ? 'POST' : 'PATCH';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'A apărut o eroare.');
        return;
      }
      router.push('/admin/products');
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className={styles.error}>{error}</div>}

      <div className={styles.card} style={{ marginBottom: 24 }}>
        <div className={styles.row2}>
          <div className={styles.field}>
            <label>Nume produs</label>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className={styles.field}>
            <label>Slug (URL)</label>
            <input required value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
          </div>
        </div>

        <div className={styles.field}>
          <label>Descriere</label>
          <textarea required rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </div>

        <div className={styles.row2}>
          <div className={styles.field}>
            <label>Categorie</label>
            <select required value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div className={styles.field}>
            <label>Etichetă (opțional)</label>
            <input placeholder="ex: New, Bestseller" value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value })} />
          </div>
        </div>

        <div className={styles.row2}>
          <div className={styles.field}>
            <label>Preț (lei)</label>
            <input required type="number" min={0} value={form.basePrice} onChange={(e) => setForm({ ...form, basePrice: Number(e.target.value) })} />
          </div>
          <div className={styles.field}>
            <label>Preț înainte de reducere (opțional)</label>
            <input
              type="number"
              min={0}
              value={form.compareAtPrice ?? ''}
              onChange={(e) => setForm({ ...form, compareAtPrice: e.target.value ? Number(e.target.value) : null })}
            />
          </div>
        </div>

        <div className={styles.field}>
          <label>Imagine principală (card produs)</label>
          <ImageSlot entry={form.mainImage} onChange={(entry) => setForm({ ...form, mainImage: entry })} />
        </div>
      </div>

      <div className={styles.card} style={{ marginBottom: 24 }}>
        <label style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--bark)', display: 'block', marginBottom: 12 }}>
          Galerie imagini (pagina produsului)
        </label>
        <GalleryGrid images={form.images} onChange={(images) => setForm({ ...form, images })} />
      </div>

      <div className={styles.card} style={{ marginBottom: 24 }}>
        <label style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--bark)', display: 'block', marginBottom: 12 }}>
          Variante (mărime × culoare) și stoc
        </label>
        <div className={styles.variantRow} style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--tan)' }}>
          <div>Mărime</div><div>Culoare</div><div>Cod culoare</div><div>SKU</div><div>Stoc</div><div></div>
        </div>
        {form.variants.map((v, i) => (
          <div key={v.id ?? i} className={styles.variantRow}>
            <input required placeholder="M" value={v.size} onChange={(e) => updateVariant(i, { size: e.target.value })} />
            <input required placeholder="Bark" value={v.color} onChange={(e) => updateVariant(i, { color: e.target.value })} />
            <input required type="color" value={v.colorHex} onChange={(e) => updateVariant(i, { colorHex: e.target.value })} />
            <input required placeholder="SKU-001" value={v.sku} onChange={(e) => updateVariant(i, { sku: e.target.value })} />
            <input required type="number" min={0} value={v.quantityOnHand} onChange={(e) => updateVariant(i, { quantityOnHand: Number(e.target.value) })} />
            <button type="button" className={styles.removeBtn} onClick={() => removeVariant(i)}>×</button>
          </div>
        ))}
        <button type="button" className={styles.linkBtn} onClick={addVariant}>+ Adaugă variantă</button>
      </div>

      <div style={{ display: 'flex', gap: 12 }}>
        <button type="submit" disabled={saving} className={styles.btn}>
          {saving ? 'Se salvează...' : mode === 'create' ? 'Creează produs' : 'Salvează modificările'}
        </button>
        <button type="button" className={styles.btnOutline} onClick={() => router.push('/admin/products')}>Anulează</button>
      </div>
    </form>
  );
}
