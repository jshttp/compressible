export function fallback(mime: string): boolean {
  return (
    mime.startsWith("text/") ||
    mime.endsWith("+json") ||
    mime.endsWith("+text") ||
    mime.endsWith("+xml")
  );
}
