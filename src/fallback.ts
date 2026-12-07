export function fallback(mime: string): boolean | undefined {
  if (
    mime.startsWith("text/") ||
    mime.endsWith("+json") ||
    mime.endsWith("+text") ||
    mime.endsWith("+xml")
  ) {
    return true;
  }
  if (mime.endsWith("+zip")) return false;
  return undefined;
}
