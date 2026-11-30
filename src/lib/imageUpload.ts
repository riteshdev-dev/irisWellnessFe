export const PNG_MAX_BYTES = 5 * 1024 * 1024;

export function validatePngImage(file: File, label: string): string | null {
  const name = file.name.toLowerCase();
  const pngName = name.endsWith(".png");
  const pngType = file.type === "image/png" || file.type === "";
  if (!pngName && file.type !== "image/png") {
    return `${label} must be a PNG file.`;
  }
  if (!pngType && file.type && file.type !== "image/png") {
    return `${label} must be a PNG file.`;
  }
  if (file.size > PNG_MAX_BYTES) {
    return "The selected file exceeds 5 MB.";
  }
  return null;
}

export function mediaCacheKey(file: string | null | undefined, updatedAt?: string | null): string | null {
  if (!file) return null;
  const path = file.split("?")[0];
  return updatedAt ? `${path}?v=${encodeURIComponent(updatedAt)}` : path;
}
