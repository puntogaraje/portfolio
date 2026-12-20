// Shared helpers for build and asset import.
export const slug = p => p.toLowerCase().replace(/\.[a-z0-9]+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const isVideo = p => /\.(mp4|mov|webm)$/i.test(p);
