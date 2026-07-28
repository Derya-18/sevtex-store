import { createClient } from '@supabase/supabase-js';

const PRODUCT_IMAGES_BUCKET = 'product-images';

// Service-role client — server-side only, never imported into client components.
// Bypasses Storage RLS, so this file must never be imported from anything shipped to the browser.
const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

export async function uploadProductImage(file: File): Promise<string> {
  const ext = file.name.split('.').pop() || 'jpg';
  const path = `${crypto.randomUUID()}.${ext}`;

  const { error } = await supabase.storage
    .from(PRODUCT_IMAGES_BUCKET)
    .upload(path, file, { contentType: file.type, upsert: false });

  if (error) throw new Error(`Încărcarea imaginii a eșuat: ${error.message}`);

  const { data } = supabase.storage.from(PRODUCT_IMAGES_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}
