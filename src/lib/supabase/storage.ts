import { decode } from 'base64-arraybuffer';

import { supabase } from './client';

type UploadImageOptions = {
  bucket: 'avatars' | 'event-images';
  ownerId: string;
  uri: string;
  extension?: string;
};

export async function uploadImage({ bucket, ownerId, uri, extension = 'jpg' }: UploadImageOptions) {
  const response = await fetch(uri);
  const blob = await response.blob();
  const reader = new FileReader();
  const base64 = await new Promise<string>((resolve, reject) => {
    reader.onerror = reject;
    reader.onload = () => resolve(String(reader.result).split(',')[1] ?? '');
    reader.readAsDataURL(blob);
  });
  const path = `${ownerId}/${Date.now()}.${extension}`;
  const { error } = await supabase.storage
    .from(bucket)
    .upload(path, decode(base64), { contentType: `image/${extension}`, upsert: true });
  if (error) throw error;
  return supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl;
}
