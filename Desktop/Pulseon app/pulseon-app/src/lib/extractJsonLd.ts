export function extractJsonLd(markdown: string): string {
  const match = markdown.match(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/);
  if (!match) throw new Error("JSON-LD block not found");
  return JSON.stringify(JSON.parse(match[1].trim()), null, 2); // pretty
} 