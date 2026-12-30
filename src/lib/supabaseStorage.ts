import { supabase } from './supabase';

export const CHURCH_MEDIA_BUCKET = 'church-media';

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function sanitizeFilename(name: string): string {
  const dotIdx = name.lastIndexOf('.');
  const rawBase = dotIdx >= 0 ? name.slice(0, dotIdx) : name;
  const rawExt = dotIdx >= 0 ? name.slice(dotIdx + 1) : 'jpg';
  const base = rawBase
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || 'upload';
  const ext = rawExt.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'jpg';
  return `${base}.${ext}`;
}

export async function uploadChurchMedia(
  file: File,
  folder: 'media' | 'portraits'
): Promise<{ url: string; sizeLabel: string }> {
  if (!supabase) {
    throw new Error('Supabase is not configured in this environment.');
  }

  const safeName = sanitizeFilename(file.name);
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeName}`;

  const { error: uploadError } = await supabase.storage
    .from(CHURCH_MEDIA_BUCKET)
    .upload(path, file, {
      upsert: false,
      cacheControl: '3600',
      contentType: file.type || undefined
    });

  if (uploadError) {
    throw new Error(uploadError.message);
  }

  const { data } = supabase.storage.from(CHURCH_MEDIA_BUCKET).getPublicUrl(path);
  return {
    url: data.publicUrl,
    sizeLabel: formatFileSize(file.size)
  };
}
