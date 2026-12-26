/**
 * Resolves a file inside `public/` relative to Vite's configured `base`,
 * ensuring subpath deployments (e.g., GitHub Pages `/My-Website-Portfolio/`)
 * load images and icons reliably without root-relative `/public/...` breakage.
 */
export function getPublicAssetUrl(filename) {
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${encodeURI(filename)}`;
}
