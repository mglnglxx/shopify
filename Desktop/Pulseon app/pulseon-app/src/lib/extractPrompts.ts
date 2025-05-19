export function extractPrompts(markdown: string): string {
  const start = markdown.indexOf("## mention prompts");
  if (start === -1) throw new Error("Prompt section missing");
  const section = markdown.slice(start).split("\n").slice(1);          // drop heading
  const prompts = section.filter(l => l.trim().startsWith("-"));       // list items
  return prompts.map(p => p.replace(/^-+\s*/, "")).join("\n");
} 