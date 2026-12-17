// Tiny formatting helpers for the entry's console output.

export function tag(label: string): string {
  return `[${label}]`;
}

export function formatLength(count: number): string {
  const unit = count === 1 ? "character" : "characters";
  return `${count} ${unit}`;
}

export function indent(text: string): string {
  return `  ${text}`;
}