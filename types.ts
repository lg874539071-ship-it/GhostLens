
export type MimeType = 'image/jpeg' | 'image/png' | 'image/webp' | 'image/gif' | 'image/heic' | 'image/heif';

export interface ImageFile {
  base64: string;
  mimeType: MimeType;
}
