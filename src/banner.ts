import { add } from './math'

export function formatBanner(a: number, b: number): string {
  return `${a} + ${b} = ${add(a, b)}`
}

export function copyResult(
  text: string,
  clipboard: { writeText(text: string): Promise<void> },
): Promise<void> {
  return clipboard.writeText(text)
}
