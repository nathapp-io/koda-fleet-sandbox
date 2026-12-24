export function formatBanner(a: number, b: number): string
export function copyResult(
  text: string,
  clipboard: { writeText(text: string): Promise<void> },
): Promise<void>
