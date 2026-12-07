const COMPRESSIBLE_TYPE_REGEXP = /^text\/|\+(?:json|text|xml)$/;
const ZIP_TYPE_REGEXP = /\+zip$/;

export function fallback(mime: string): boolean | undefined {
  if (COMPRESSIBLE_TYPE_REGEXP.test(mime)) return true;
  if (ZIP_TYPE_REGEXP.test(mime)) return false;
  return undefined;
}
