export function parsePrice(text: string): number {
  const match = text.replace(/,/g, "").match(/\d+(?:\.\d+)?/);
  if (!match) {
    throw new Error(`No price found in "${text}"`);
  }
  return Number(match[0]);
}